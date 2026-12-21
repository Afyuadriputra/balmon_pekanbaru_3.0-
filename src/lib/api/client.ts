/**
 * Extended HTTP Client for Balmon Pekanbaru Public API
 * Provides structured errors, timeout/abort, bounded JSON reading,
 * safe URL validation, and OpenAPI response envelope handling.
 */

import { assertValidContract } from '$lib/contracts/validator';
import {
	NetworkError,
	TimeoutError,
	HttpError,
	NotFoundError,
	InvalidJsonError,
	InvalidConfigurationError
} from './errors';

export * from './errors';

export type FetchFn = typeof globalThis.fetch;

export interface ApiClientOptions {
	readonly baseUrl?: string;
	readonly defaultTimeoutMs?: number;
	readonly defaultMaxResponseBytes?: number;
	readonly fetch?: FetchFn;
}

export interface RequestOptions {
	readonly fetch?: FetchFn;
	readonly timeoutMs?: number;
	readonly maxResponseBytes?: number;
	readonly params?: Record<string, string | number | boolean | undefined | null>;
	readonly headers?: Record<string, string>;
	readonly signal?: AbortSignal;
}

export interface ApiResponseEnvelope<T> {
	readonly success: boolean;
	readonly data: T;
	readonly meta?: {
		readonly timestamp: string;
		readonly version: string;
		readonly sourceMode: string;
	};
	readonly error?: {
		readonly code: string;
		readonly message: string;
	};
}

const DEFAULT_TIMEOUT_MS = 8000;
const DEFAULT_MAX_RESPONSE_BYTES = 5 * 1024 * 1024; // 5 MiB

const ENVELOPE_META_SCHEMA = {
	type: 'object',
	required: ['timestamp', 'version', 'sourceMode'],
	properties: {
		timestamp: { type: 'string', format: 'date-time' },
		version: { type: 'string' },
		sourceMode: { type: 'string' }
	}
} as const;

const ENVELOPE_ERROR_SCHEMA = {
	type: 'object',
	required: ['code', 'message'],
	properties: {
		code: { type: 'string' },
		message: { type: 'string' }
	}
} as const;

const ENVELOPE_SCHEMA = {
	anyOf: [
		{
			type: 'object',
			required: ['success', 'data'],
			properties: {
				success: { const: true },
				data: {},
				meta: ENVELOPE_META_SCHEMA,
				error: ENVELOPE_ERROR_SCHEMA
			}
		},
		{
			type: 'object',
			required: ['success'],
			properties: {
				success: { const: false },
				data: {},
				meta: ENVELOPE_META_SCHEMA,
				error: ENVELOPE_ERROR_SCHEMA
			}
		}
	]
} as const;

function hasControlChar(value: string): boolean {
	for (let i = 0; i < value.length; i += 1) {
		const code = value.charCodeAt(i);
		if (code <= 0x1f || code === 0x7f) return true;
	}
	return false;
}

function sanitizeMessage(raw: unknown, fallback: string, maxLength = 200): string {
	if (typeof raw !== 'string') return fallback;
	let cleaned = '';
	for (let i = 0; i < raw.length; i += 1) {
		const code = raw.charCodeAt(i);
		cleaned += code <= 0x1f || code === 0x7f ? ' ' : raw[i];
	}
	const collapsed = cleaned.replace(/\s+/g, ' ').trim();
	if (!collapsed) return fallback;
	return collapsed.length > maxLength ? `${collapsed.slice(0, maxLength - 3)}...` : collapsed;
}

function normalizeBaseUrl(raw?: string): string {
	if (!raw) return '';
	const trimmed = raw.trim().replace(/\/+$/, '');
	if (!trimmed) return '';
	if (hasControlChar(trimmed) || trimmed.includes('\\')) {
		throw new InvalidConfigurationError('Invalid API base URL.');
	}
	if (trimmed.startsWith('/')) {
		if (trimmed.startsWith('//')) {
			throw new InvalidConfigurationError('Protocol-relative API base URL is not allowed.');
		}
		return trimmed;
	}
	let parsed: URL;
	try {
		parsed = new URL(trimmed);
	} catch {
		throw new InvalidConfigurationError('Invalid API base URL format.');
	}
	if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
		throw new InvalidConfigurationError('API base URL must use http or https protocol.');
	}
	if (parsed.username || parsed.password || parsed.search || parsed.hash) {
		throw new InvalidConfigurationError(
			'API base URL must not contain credentials, query string, or fragment.'
		);
	}
	return parsed.toString().replace(/\/+$/, '');
}

async function readBoundedJson(
	response: Response,
	maxBytes: number,
	endpointLabel: string,
	signal: AbortSignal
): Promise<unknown> {
	const contentLength = response.headers?.get?.('content-length');
	if (contentLength) {
		const parsedLength = Number.parseInt(contentLength, 10);
		if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
			throw new InvalidJsonError(
				`Response payload from ${endpointLabel} exceeded ${maxBytes} bytes`
			);
		}
	}

	let rawText: string;
	if (response.body && typeof response.body.getReader === 'function') {
		const reader = response.body.getReader();
		const onAbortCancel = () => {
			void reader.cancel().catch(() => {});
		};
		signal.addEventListener('abort', onAbortCancel, { once: true });

		const decoder = new TextDecoder();
		const chunks: string[] = [];
		let totalBytes = 0;

		try {
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;
				totalBytes += value.byteLength;
				if (totalBytes > maxBytes) {
					await reader.cancel().catch(() => {});
					throw new InvalidJsonError(
						`Response payload from ${endpointLabel} exceeded ${maxBytes} bytes`
					);
				}
				chunks.push(decoder.decode(value, { stream: true }));
			}
			chunks.push(decoder.decode());
		} finally {
			signal.removeEventListener('abort', onAbortCancel);
			reader.releaseLock();
		}
		rawText = chunks.join('');
	} else if (typeof response.text === 'function') {
		rawText = await response.text();
		if (new TextEncoder().encode(rawText).byteLength > maxBytes) {
			throw new InvalidJsonError(
				`Response payload from ${endpointLabel} exceeded ${maxBytes} bytes`
			);
		}
	} else {
		// Fallback untuk mock Response sederhana di unit test yang hanya menyediakan .json().
		return response.json();
	}

	return JSON.parse(rawText) as unknown;
}

export class ApiClient {
	readonly baseUrl: string;
	readonly defaultTimeoutMs: number;
	readonly defaultMaxResponseBytes: number;
	private readonly clientFetch?: FetchFn;

	constructor(options?: ApiClientOptions) {
		this.baseUrl = normalizeBaseUrl(options?.baseUrl);
		this.defaultTimeoutMs =
			options?.defaultTimeoutMs !== undefined &&
			Number.isFinite(options.defaultTimeoutMs) &&
			options.defaultTimeoutMs > 0
				? options.defaultTimeoutMs
				: DEFAULT_TIMEOUT_MS;
		this.defaultMaxResponseBytes =
			options?.defaultMaxResponseBytes !== undefined &&
			Number.isFinite(options.defaultMaxResponseBytes) &&
			options.defaultMaxResponseBytes > 0
				? options.defaultMaxResponseBytes
				: DEFAULT_MAX_RESPONSE_BYTES;
		this.clientFetch = options?.fetch;
	}

	private resolveFetch(options?: RequestOptions): FetchFn {
		if (options?.fetch) return options.fetch;
		if (this.clientFetch) return this.clientFetch;
		if (typeof globalThis !== 'undefined' && globalThis.fetch) return globalThis.fetch;
		throw new NetworkError('No fetch implementation available in current environment');
	}

	private buildUrl(endpoint: string, params?: RequestOptions['params']): {
		url: string;
		endpointLabel: string;
	} {
		const trimmed = endpoint.trim();
		if (!trimmed || hasControlChar(trimmed) || trimmed.includes('\\')) {
			throw new InvalidConfigurationError('Invalid API endpoint path.');
		}
		if (trimmed.startsWith('//') || /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) {
			throw new InvalidConfigurationError(
				'API endpoint must be a relative path, not an absolute or protocol-relative URL.'
			);
		}

		const cleanEndpoint = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
		const hashIdx = cleanEndpoint.indexOf('#');
		const pathAndQuery = hashIdx >= 0 ? cleanEndpoint.slice(0, hashIdx) : cleanEndpoint;
		const fragment = hashIdx >= 0 ? cleanEndpoint.slice(hashIdx) : '';
		const endpointLabel = pathAndQuery.split('?')[0] || '/';
		const base = this.baseUrl ? `${this.baseUrl}${pathAndQuery}` : pathAndQuery;

		if (!params) {
			return { url: `${base}${fragment}`, endpointLabel };
		}

		const queryEntries = Object.entries(params)
			.filter(([, v]) => v !== undefined && v !== null && v !== '')
			.map(([k, v]) => [k, String(v)]);

		if (queryEntries.length === 0) {
			return { url: `${base}${fragment}`, endpointLabel };
		}

		const searchParams = new URLSearchParams(queryEntries);
		const separator = base.includes('?') ? '&' : '?';
		return { url: `${base}${separator}${searchParams.toString()}${fragment}`, endpointLabel };
	}

	/**
	 * Executes a GET request and unboxes the standard OpenAPI { success, data, meta } payload.
	 * Returns the typed `data` payload directly.
	 */
	async get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
		const envelope = await this.getEnvelope<T>(endpoint, options);
		return envelope.data;
	}

	/**
	 * Executes a GET request and returns the full API response envelope.
	 */
	async getEnvelope<T>(
		endpoint: string,
		options?: RequestOptions
	): Promise<ApiResponseEnvelope<T>> {
		const fetchFn = this.resolveFetch(options);
		const { url, endpointLabel } = this.buildUrl(endpoint, options?.params);

		const timeoutMs =
			options?.timeoutMs !== undefined &&
			Number.isFinite(options.timeoutMs) &&
			options.timeoutMs > 0
				? options.timeoutMs
				: this.defaultTimeoutMs;
		const maxResponseBytes =
			options?.maxResponseBytes !== undefined &&
			Number.isFinite(options.maxResponseBytes) &&
			options.maxResponseBytes > 0
				? options.maxResponseBytes
				: this.defaultMaxResponseBytes;

		const controller = new AbortController();
		let timedOut = false;
		const abort = () => controller.abort();
		const abortError = () =>
			timedOut
				? new TimeoutError(`Request to ${endpointLabel} timed out after ${timeoutMs}ms`)
				: new NetworkError(`Request to ${endpointLabel} was aborted`);

		let rejectAbort: (error: Error) => void = () => {};
		const aborted = new Promise<never>((_, reject) => {
			rejectAbort = reject;
		});
		const onAbort = () => rejectAbort(abortError());
		controller.signal.addEventListener('abort', onAbort, { once: true });
		options?.signal?.addEventListener('abort', abort, { once: true });

		const timer = setTimeout(() => {
			timedOut = true;
			controller.abort();
		}, timeoutMs);

		try {
			if (options?.signal?.aborted) throw abortError();

			let response: Response;
			try {
				response = await Promise.race([
					fetchFn(url, {
						method: 'GET',
						redirect: 'error',
						headers: { Accept: 'application/json', ...options?.headers },
						signal: controller.signal
					}),
					aborted
				]);
			} catch (error: unknown) {
				if (controller.signal.aborted) throw abortError();
				throw new NetworkError(`Network error while requesting ${endpointLabel}`, error);
			}

			if (response.status === 404) {
				throw new NotFoundError(`Resource at ${endpointLabel} was not found (404)`);
			}
			if (!response.ok) {
				throw new HttpError(
					response.status,
					`Upstream HTTP error from ${endpointLabel}: ${response.status}`
				);
			}

			let rawJson: unknown;
			try {
				rawJson = await Promise.race([
					readBoundedJson(response, maxResponseBytes, endpointLabel, controller.signal),
					aborted
				]);
			} catch (error: unknown) {
				if (controller.signal.aborted) throw abortError();
				if (error instanceof InvalidJsonError) throw error;
				throw new InvalidJsonError(
					`Failed to parse JSON response from ${endpointLabel} (HTTP ${response.status})`,
					error
				);
			}

			if (
				rawJson !== null &&
				typeof rawJson === 'object' &&
				!Array.isArray(rawJson) &&
				'success' in rawJson &&
				typeof rawJson.success === 'boolean'
			) {
				assertValidContract<ApiResponseEnvelope<T>>(
					rawJson,
					ENVELOPE_SCHEMA,
					'API response envelope'
				);
				if (!rawJson.success) {
					throw new HttpError(
						response.status,
						sanitizeMessage(rawJson.error?.message, 'API returned unsuccessful status')
					);
				}
				return rawJson;
			}

			// Compatibility: bare DTOs are validated against each repository's domain schema.
			return { success: true, data: rawJson as T };
		} finally {
			clearTimeout(timer);
			options?.signal?.removeEventListener('abort', abort);
			controller.signal.removeEventListener('abort', onAbort);
		}
	}
}

/**
 * Default singleton instance for convenience (configured via environment)
 */
export const apiClient = new ApiClient();