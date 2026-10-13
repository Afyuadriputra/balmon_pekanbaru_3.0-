/**
 * Structured API and Provider Error Taxonomy for Balmon Pekanbaru
 * Adheres to Section 6 and 11 of Task 12 Architecture Rules
 */

export type ApiErrorCode =
	| 'NETWORK_ERROR'
	| 'TIMEOUT'
	| 'HTTP_ERROR'
	| 'INVALID_JSON'
	| 'CONTRACT_VIOLATION'
	| 'NOT_FOUND'
	| 'INVALID_CONFIGURATION';

export class ApiError extends Error {
	readonly code: ApiErrorCode;
	readonly status?: number;
	readonly details?: unknown;

	constructor(message: string, code: ApiErrorCode, status?: number, details?: unknown) {
		super(message);
		this.name = 'ApiError';
		this.code = code;
		this.status = status;
		this.details = details;

		if (Error.captureStackTrace) {
			Error.captureStackTrace(this, this.constructor);
		}
	}
}

export class NetworkError extends ApiError {
	constructor(message: string = 'Network connectivity failure occurred', details?: unknown) {
		super(message, 'NETWORK_ERROR', undefined, details);
		this.name = 'NetworkError';
	}
}

export class TimeoutError extends ApiError {
	constructor(
		message: string = 'Request timed out waiting for upstream server',
		details?: unknown
	) {
		super(message, 'TIMEOUT', 408, details);
		this.name = 'TimeoutError';
	}
}

export class HttpError extends ApiError {
	constructor(status: number, message: string, details?: unknown) {
		super(message, 'HTTP_ERROR', status, details);
		this.name = 'HttpError';
	}
}

export class NotFoundError extends ApiError {
	constructor(message: string = 'Requested resource was not found', details?: unknown) {
		super(message, 'NOT_FOUND', 404, details);
		this.name = 'NotFoundError';
	}
}

export class InvalidJsonError extends ApiError {
	constructor(message: string = 'Failed to parse JSON response from server', details?: unknown) {
		super(message, 'INVALID_JSON', undefined, details);
		this.name = 'InvalidJsonError';
	}
}

export class ContractViolationError extends ApiError {
	readonly validationIssues?: readonly string[];

	constructor(
		message: string = 'Response payload violated domain contract specification',
		validationIssues?: readonly string[]
	) {
		super(message, 'CONTRACT_VIOLATION', 502, validationIssues);
		this.name = 'ContractViolationError';
		this.validationIssues = validationIssues;
	}
}

export class InvalidConfigurationError extends ApiError {
	constructor(message: string) {
		super(message, 'INVALID_CONFIGURATION', undefined, undefined);
		this.name = 'InvalidConfigurationError';
	}
}
