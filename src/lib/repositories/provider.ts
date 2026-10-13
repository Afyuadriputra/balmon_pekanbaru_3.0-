/**
 * Repository Provider Selector & Factory for Balmon Pekanbaru
 * Decouples frontend consumers from data source choices ('static' vs 'api')
 * Supports request-scoped fetch injection and test overrides.
 */

import { getDataSourceConfig, type DataSourceConfig } from '$lib/config/data-source';
import { ApiClient } from '$lib/api/client';
import type {
	ContactsReader,
	ServicesReader,
	PublicInformationReader,
	PublicationsReader,
	InstitutionReader,
	CoverageReader,
	PerformanceReader,
	SiteContentReader
} from './interfaces';

import {
	staticContactsRepository,
	staticServicesRepository,
	staticPublicInformationRepository,
	staticPublicationsRepository,
	staticInstitutionRepository,
	staticCoverageRepository,
	staticPerformanceRepository,
	staticSiteContentRepository
} from './static';

import {
	ApiContactsRepository,
	ApiServicesRepository,
	ApiPublicInformationRepository,
	ApiPublicationsRepository,
	ApiInstitutionRepository,
	ApiCoverageRepository,
	ApiPerformanceRepository,
	ApiSiteContentRepository
} from './api';

export interface RepositoryOptions {
	readonly fetch?: typeof globalThis.fetch;
	readonly config?: DataSourceConfig;
}

function createApiClient(options?: RepositoryOptions, config?: DataSourceConfig): ApiClient {
	const resolvedConfig = config ?? options?.config ?? getDataSourceConfig();
	return new ApiClient({
		baseUrl: resolvedConfig.getApiBaseUrl(),
		fetch: options?.fetch
	});
}

export function getContactsRepository(options?: RepositoryOptions): ContactsReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('contacts')) {
		return new ApiContactsRepository(createApiClient(options, config));
	}
	return staticContactsRepository;
}

export function getServicesRepository(options?: RepositoryOptions): ServicesReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('services')) {
		return new ApiServicesRepository(createApiClient(options, config));
	}
	return staticServicesRepository;
}

export function getPublicInformationRepository(
	options?: RepositoryOptions
): PublicInformationReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('public_information')) {
		return new ApiPublicInformationRepository(createApiClient(options, config));
	}
	return staticPublicInformationRepository;
}

export function getPublicationsRepository(options?: RepositoryOptions): PublicationsReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('publications')) {
		return new ApiPublicationsRepository(createApiClient(options, config));
	}
	return staticPublicationsRepository;
}

export function getInstitutionRepository(options?: RepositoryOptions): InstitutionReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('institution')) {
		return new ApiInstitutionRepository(createApiClient(options, config));
	}
	return staticInstitutionRepository;
}

export function getCoverageRepository(options?: RepositoryOptions): CoverageReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('coverage')) {
		return new ApiCoverageRepository(createApiClient(options, config));
	}
	return staticCoverageRepository;
}

export function getPerformanceRepository(options?: RepositoryOptions): PerformanceReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('performance')) {
		return new ApiPerformanceRepository(createApiClient(options, config));
	}
	return staticPerformanceRepository;
}

export function getSiteContentRepository(options?: RepositoryOptions): SiteContentReader {
	const config = options?.config ?? getDataSourceConfig();
	if (config.isApi('site_content')) {
		return new ApiSiteContentRepository(createApiClient(options, config));
	}
	return staticSiteContentRepository;
}
