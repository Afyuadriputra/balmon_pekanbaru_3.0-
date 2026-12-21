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

const DEV_DEFAULT_API_BASE_URL = 'http://localhost:8080/api/v1/public';
const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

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

function isProductionEnv(): boolean {
	if (typeof process !== 'undefined' && process.env?.NODE_ENV === 'production') return true;
	if (typeof import.meta !== 'undefined' && import.meta.env?.PROD === true) return true;
	return false;
}

/**
 * Reads unprefixed server-side env keys only (avoids accidental exposure via VITE_/PUBLIC_ bundles).
 * Runtime process.env takes precedence over build-time import.meta.env.
 */
function resolveServerEnvValue(key: string): string | undefined {
	if (typeof process !== 'undefined' && process.env) {
		const runtimeVal = process.env[key];
		if (runtimeVal !== undefined && runtimeVal !== '') return runtimeVal;
	}
	if (typeof import.meta !== 'undefined' && import.meta.env) {
		const metaEnv = import.meta.env as Record<string, string | undefined>;
		const buildVal = metaEnv[key];
		if (buildVal !== undefined && buildVal !== '') return buildVal;
	}
	return undefined;
}

function validateApiBaseUrl(rawUrl: string, requireHttpsInProd: boolean): string {
	const trimmed = rawUrl.trim().replace(/\/+$/, '');
	let parsed: URL;
	try {
		parsed = new URL(trimmed);
	} catch {
		throw new InvalidConfigurationError(`Invalid BALMON_API_BASE_URL format: '${trimmed}'.`);
	}

	if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
		throw new InvalidConfigurationError(
			`BALMON_API_BASE_URL must use http:// or https:// protocol, got '${parsed.protocol}'.`
		);
	}
	if (parsed.username || parsed.password || parsed.search || parsed.hash) {
		throw new InvalidConfigurationError(
			'BALMON_API_BASE_URL must not contain credentials, query string, or fragment.'
		);
	}

	const isLoopback = LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase());
	if (requireHttpsInProd && parsed.protocol !== 'https:' && !isLoopback) {
		throw new InvalidConfigurationError(
			'BALMON_API_BASE_URL must use https:// for non-local hosts in production.'
		);
	}

	return parsed.toString().replace(/\/+$/, '');
}

/**
 * Parses and validates data source configuration.
 * Throws InvalidConfigurationError if any domain has an invalid source value,
 * or if 'api' is enabled without a valid BALMON_API_BASE_URL.
 */
export function getDataSourceConfig(options?: DataSourceConfigOptions): DataSourceConfig {
	const resolvedSources = {} as Record<DomainKey, ProviderSource>;
	let anyApiEnabled = false;

	for (const domain of DOMAIN_KEYS) {
		const envVar = DOMAIN_ENV_VAR_MAP[domain];
		const rawVal = options?.sources?.[domain] ?? resolveServerEnvValue(envVar) ?? 'static';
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

	const inProd = isProductionEnv();
	const rawBaseUrl =
		options?.apiBaseUrl ??
		resolveServerEnvValue('BALMON_API_BASE_URL') ??
		(anyApiEnabled && !inProd ? DEV_DEFAULT_API_BASE_URL : '');

	const trimmedBaseUrl = String(rawBaseUrl).trim().replace(/\/+$/, '');

	if (anyApiEnabled && !trimmedBaseUrl) {
		throw new InvalidConfigurationError(
			'BALMON_API_BASE_URL is required when one or more domains are configured with provider mode "api".'
		);
	}

	const validatedBaseUrl = trimmedBaseUrl ? validateApiBaseUrl(trimmedBaseUrl, inProd) : '';

	return new DataSourceConfig(resolvedSources, validatedBaseUrl);
}