/**
 * Shared API & Data Contracts for Balmon Pekanbaru
 * Contract-First, Backend-Agnostic standard types
 */

export type VerificationStatus =
	| 'verified'
	| 'source_listed'
	| 'pending_review'
	| 'conflict'
	| 'unverified';

export type PublicationStatus = 'published' | 'draft' | 'archived';

export interface SourceReferenceDTO {
	readonly documentName: string;
	readonly publisher: string;
	readonly url: string;
	readonly year: number;
}

export interface PeriodDTO {
	readonly year: number;
	readonly quarter?: 1 | 2 | 3 | 4;
	readonly label?: string;
}

export interface MetricDTO {
	readonly id: string;
	readonly label: string;
	readonly value: string | number;
	readonly unit?: string;
	readonly caption?: string;
	readonly highlight?: boolean;
	readonly icon?: string;
	readonly verificationStatus?: VerificationStatus;
}

export interface MediaReferenceDTO {
	readonly type: 'local' | 'url' | 'youtube';
	readonly assetKey?: string;
	readonly url?: string;
	readonly alt: string;
	readonly width?: number;
	readonly height?: number;
}

export interface ApiResponseMeta {
	readonly timestamp: string;
	readonly version: string;
	readonly sourceMode: 'static_snapshot' | 'live_database';
}

export interface ApiError {
	readonly code: string;
	readonly message: string;
	readonly details?: unknown;
}

export interface PaginationMeta {
	readonly total: number;
	readonly page: number;
	readonly limit: number;
	readonly totalPages: number;
}

export interface ApiResponse<T> {
	readonly success: boolean;
	readonly data?: T;
	readonly error?: ApiError;
	readonly meta: ApiResponseMeta;
}
