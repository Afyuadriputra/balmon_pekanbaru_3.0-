/**
 * Data Source Configuration Subsystem
 * Governs per-domain provider selection ('static' | 'api')
 * Strict validation and immutable configuration representation
 */

import { InvalidConfigurationError } from '$lib/api/errors';

export const DOMAIN_KEYS = [
	'institution',
	'services',
	'contacts',
	'public_information',
	'publications',
	'coverage',
	'performance',
	'site_content'
] as const;

export type DomainKey = (typeof DOMAIN_KEYS)[number];
export type ProviderSource = 'static' | 'api';

export const DOMAIN_ENV_VAR_MAP: Record<DomainKey, string> = {
	institution: 'BALMON_INSTITUTION_SOURCE',
	services: 'BALMON_SERVICES_SOURCE',
	contacts: 'BALMON_CONTACTS_SOURCE',
	public_information: 'BALMON_PUBLIC_INFORMATION_SOURCE',
	publications: 'BALMON_PUBLICATIONS_SOURCE',
	coverage: 'BALMON_COVERAGE_SOURCE',
	performance: 'BALMON_PERFORMANCE_SOURCE',
	site_content: 'BALMON_SITE_CONTENT_SOURCE'
};

export interface DataSourceConfigOptions {
	readonly sources?: Partial<Record<DomainKey, ProviderSource>>;
	readonly apiBaseUrl?: string;
}

export class DataSourceConfig {
	readonly sources: Readonly<Record<DomainKey, ProviderSource>>;
	readonly apiBaseUrl: string;

	constructor(sources: Record<DomainKey, ProviderSource>, apiBaseUrl: string) {
		this.sources = Object.freeze({ ...sources });
		this.apiBaseUrl = apiBaseUrl;
		Object.freeze(this);
	}

	getSource(domain: DomainKey): ProviderSource {
		return this.sources[domain] ?? 'static';
	}

	isApi(domain: DomainKey): boolean {
		return this.getSource(domain) === 'api';
	}

	isStatic(domain: DomainKey): boolean {
		return this.getSource(domain) === 'static';
	}

	getApiBaseUrl(): string {
		return this.apiBaseUrl;
	}
}

function resolveEnvValue(key: string): string | undefined {
	if (typeof import.meta !== 'undefined' && import.meta.env) {
		const metaEnv = import.meta.env as Record<string, string | undefined>;
		if (metaEnv[key] !== undefined && metaEnv[key] !== '') return metaEnv[key];
		if (metaEnv[`VITE_${key}`] !== undefined && metaEnv[`VITE_${key}`] !== '')
			return metaEnv[`VITE_${key}`];
		if (metaEnv[`PUBLIC_${key}`] !== undefined && metaEnv[`PUBLIC_${key}`] !== '')
			return metaEnv[`PUBLIC_${key}`];
	}
	if (typeof process !== 'undefined' && process.env) {
		if (process.env[key] !== undefined && process.env[key] !== '') return process.env[key];
		if (process.env[`VITE_${key}`] !== undefined && process.env[`VITE_${key}`] !== '')
			return process.env[`VITE_${key}`];
		if (process.env[`PUBLIC_${key}`] !== undefined && process.env[`PUBLIC_${key}`] !== '')
			return process.env[`PUBLIC_${key}`];
	}
	return undefined;
}

/**
 * Parses and validates data source configuration.
 * Throws InvalidConfigurationError if any domain has an invalid source value,
 * or if 'api' is enabled without a valid apiBaseUrl.
 */
export function getDataSourceConfig(options?: DataSourceConfigOptions): DataSourceConfig {
	const resolvedSources = {} as Record<DomainKey, ProviderSource>;
	let anyApiEnabled = false;

	for (const domain of DOMAIN_KEYS) {
		const envVar = DOMAIN_ENV_VAR_MAP[domain];
		const rawVal = options?.sources?.[domain] ?? resolveEnvValue(envVar) ?? 'static';
		const normalized = String(rawVal).trim().toLowerCase();

		if (normalized !== 'static' && normalized !== 'api') {
			throw new InvalidConfigurationError(
				`Invalid provider configuration for domain '${domain}': '${rawVal}'. Must be strictly 'static' or 'api'.`
			);
		}

		resolvedSources[domain] = normalized as ProviderSource;
		if (normalized === 'api') {
			anyApiEnabled = true;
		}
	}

	const rawBaseUrl =
		options?.apiBaseUrl ??
		resolveEnvValue('BALMON_API_BASE_URL') ??
		resolveEnvValue('VITE_API_URL') ??
		'http://localhost:8000/api/v1/public';

	const trimmedBaseUrl = String(rawBaseUrl).trim().replace(/\/+$/, '');

	if (anyApiEnabled && (!trimmedBaseUrl || trimmedBaseUrl === '')) {
		throw new InvalidConfigurationError(
			'BALMON_API_BASE_URL is required when one or more domains are configured with provider mode "api".'
		);
	}

	return new DataSourceConfig(resolvedSources, trimmedBaseUrl);
}
