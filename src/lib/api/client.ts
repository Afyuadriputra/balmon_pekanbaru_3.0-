/**
 * Extended HTTP Client for Balmon Pekanbaru Public API
 * Provides structured errors, timeout/abort, custom fetch injection, and OpenAPI response handling.
 */

import { NetworkError, TimeoutError, HttpError, NotFoundError, InvalidJsonError } from './errors';

export * from './errors';

export type FetchFn = typeof globalThis.fetch;

export interface ApiClientOptions {
	readonly baseUrl?: string;
	readonly defaultTimeoutMs?: number;
	readonly fetch?: FetchFn;
}

export interface RequestOptions {
	readonly fetch?: FetchFn;
	readonly timeoutMs?: number;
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

export class ApiClient {
	readonly baseUrl: string;
	readonly defaultTimeoutMs: number;
	private readonly clientFetch?: FetchFn;

	constructor(options?: ApiClientOptions) {
		this.baseUrl = (options?.baseUrl ?? '').replace(/\/+$/, '');
		this.defaultTimeoutMs = options?.defaultTimeoutMs ?? 8000;
		this.clientFetch = options?.fetch;
	}

	private resolveFetch(options?: RequestOptions): FetchFn {
		if (options?.fetch) return options.fetch;
		if (this.clientFetch) return this.clientFetch;
		if (typeof globalThis !== 'undefined' && globalThis.fetch) return globalThis.fetch;
		throw new NetworkError('No fetch implementation available in current environment');
	}

	private buildUrl(endpoint: string, params?: RequestOptions['params']): string {
		const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
		const base = this.baseUrl ? `${this.baseUrl}${cleanEndpoint}` : cleanEndpoint;

		if (!params) return base;

		const queryEntries = Object.entries(params)
			.filter(([, v]) => v !== undefined && v !== null && v !== '')
			.map(([k, v]) => [k, String(v)]);

		if (queryEntries.length === 0) return base;

		const searchParams = new URLSearchParams(queryEntries);
		const separator = base.includes('?') ? '&' : '?';
		return `${base}${separator}${searchParams.toString()}`;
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
		const url = this.buildUrl(endpoint, options?.params);
		const timeoutMs = options?.timeoutMs ?? this.defaultTimeoutMs;

		const controller = new AbortController();
		let timeoutId: ReturnType<typeof setTimeout> | undefined;
		let timedOut = false;

		if (timeoutMs > 0) {
			timeoutId = setTimeout(() => {
				timedOut = true;
				controller.abort();
			}, timeoutMs);
		}

		// Chain external abort signal if provided
		if (options?.signal) {
			options.signal.addEventListener('abort', () => controller.abort(), { once: true });
		}

		let response: Response;
		try {
			response = await fetchFn(url, {
				method: 'GET',
				headers: {
					Accept: 'application/json',
					...options?.headers
				},
				signal: controller.signal
			});
		} catch (err: unknown) {
			if (timedOut) {
				throw new TimeoutError(`Request to ${endpoint} timed out after ${timeoutMs}ms`);
			}
			if (err instanceof Error && err.name === 'AbortError') {
				if (timedOut) {
					throw new TimeoutError(`Request to ${endpoint} timed out after ${timeoutMs}ms`);
				}
				throw new NetworkError(`Request to ${endpoint} was aborted`);
			}
			const message = err instanceof Error ? err.message : 'Unknown network failure';
			throw new NetworkError(`Network error while requesting ${endpoint}: ${message}`, err);
		} finally {
			if (timeoutId) {
				clearTimeout(timeoutId);
			}
		}

		if (response.status === 404) {
			throw new NotFoundError(`Resource at ${endpoint} was not found (404)`);
		}

		let rawJson: unknown;
		try {
			rawJson = await response.json();
		} catch (err: unknown) {
			throw new InvalidJsonError(
				`Failed to parse JSON response from ${endpoint} (HTTP ${response.status})`,
				err
			);
		}

		if (!response.ok) {
			const errorPayload = rawJson as { error?: { message?: string; code?: string } } | undefined;
			const message =
				errorPayload?.error?.message ??
				`Upstream HTTP error from ${endpoint}: ${response.status} ${response.statusText}`;
			throw new HttpError(response.status, message, rawJson);
		}

		const envelope = rawJson as ApiResponseEnvelope<T>;

		// If payload is wrapped in { success, data } envelope
		if (envelope && typeof envelope === 'object' && 'success' in envelope && 'data' in envelope) {
			if (envelope.success === false) {
				const errMsg = envelope.error?.message ?? 'API returned unsuccessful status';
				throw new HttpError(response.status, errMsg, envelope);
			}
			return envelope;
		}

		// Fallback for responses that return raw DTO directly
		return {
			success: true,
			data: rawJson as T
		};
	}
}

/**
 * Default singleton instance for convenience (configured via environment)
 */
export const apiClient = new ApiClient();
