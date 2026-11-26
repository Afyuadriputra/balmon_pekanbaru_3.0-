import { assertValidContract } from '$lib/contracts/validator';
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
		let timedOut = false;
		const abort = () => controller.abort();
		const abortError = () =>
			timedOut
				? new TimeoutError(`Request to ${endpoint} timed out after ${timeoutMs}ms`)
				: new NetworkError(`Request to ${endpoint} was aborted`);
		let rejectAbort: (error: Error) => void = () => {};
		const aborted = new Promise<never>((_, reject) => {
			rejectAbort = reject;
		});
		const onAbort = () => rejectAbort(abortError());
		controller.signal.addEventListener('abort', onAbort, { once: true });
		options?.signal?.addEventListener('abort', abort, { once: true });
		const timer =
			timeoutMs > 0
				? setTimeout(() => {
						timedOut = true;
						controller.abort();
					}, timeoutMs)
				: undefined;

		try {
			if (options?.signal?.aborted) throw abortError();
			let response: Response;
			try {
				response = await Promise.race([
					fetchFn(url, {
						method: 'GET',
						headers: { Accept: 'application/json', ...options?.headers },
						signal: controller.signal
					}),
					aborted
				]);
			} catch (error: unknown) {
				if (controller.signal.aborted) throw abortError();
				const message = error instanceof Error ? error.message : 'Unknown network failure';
				throw new NetworkError(`Network error while requesting ${endpoint}: ${message}`, error);
			}
			if (response.status === 404)
				throw new NotFoundError(`Resource at ${endpoint} was not found (404)`);
			if (!response.ok)
				throw new HttpError(
					response.status,
					`Upstream HTTP error from ${endpoint}: ${response.status} ${response.statusText}`
				);

			let rawJson: unknown;
			try {
				rawJson = await Promise.race([response.json(), aborted]);
			} catch (error: unknown) {
				if (controller.signal.aborted) throw abortError();
				throw new InvalidJsonError(
					`Failed to parse JSON response from ${endpoint} (HTTP ${response.status})`,
					error
				);
			}
			if (rawJson && typeof rawJson === 'object' && ('success' in rawJson || 'data' in rawJson)) {
				assertValidContract<ApiResponseEnvelope<T>>(
					rawJson,
					{
						type: 'object',
						required: ['success', 'data'],
						properties: {
							success: { type: 'boolean' },
							data: {},
							meta: {
								type: 'object',
								required: ['timestamp', 'version', 'sourceMode'],
								properties: {
									timestamp: { type: 'string', format: 'date-time' },
									version: { type: 'string' },
									sourceMode: { type: 'string' }
								}
							},
							error: {
								type: 'object',
								required: ['code', 'message'],
								properties: { code: { type: 'string' }, message: { type: 'string' } }
							}
						}
					},
					'API response envelope'
				);
				if (!rawJson.success)
					throw new HttpError(
						response.status,
						rawJson.error?.message ?? 'API returned unsuccessful status',
						rawJson
					);
				return rawJson;
			}
			// Compatibility: Task 12 also accepts bare DTOs; repositories validate their actual schemas.
			return { success: true, data: rawJson as T };
		} finally {
			if (timer) clearTimeout(timer);
			options?.signal?.removeEventListener('abort', abort);
			controller.signal.removeEventListener('abort', onAbort);
		}
	}
}

/**
 * Default singleton instance for convenience (configured via environment)
 */
export const apiClient = new ApiClient();
