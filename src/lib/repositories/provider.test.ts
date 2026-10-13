/**
 * Automated Provider Switching & Quality Gate Test Suite
 * Tests Gates T12-01 through T12-21
 */

import { describe, it, expect } from 'vitest';
import {
	getDataSourceConfig,
	DataSourceConfig,
	type ProviderSource
} from '$lib/config/data-source';
import {
	InvalidConfigurationError,
	TimeoutError,
	HttpError,
	ContractViolationError
} from '$lib/api/errors';
import { ApiClient } from '$lib/api/client';
import {
	getContactsRepository,
	getPublicationsRepository,
	getServicesRepository,
	getCoverageRepository,
	getInstitutionRepository,
	getPerformanceRepository,
	getPublicInformationRepository,
	getSiteContentRepository
} from './provider';
import { StaticContactsRepository } from './static/contacts.repository';
import { ApiContactsRepository } from './api/contacts.repository';
import { StaticPublicationsRepository } from './static/publications.repository';
import { ApiPublicationsRepository } from './api/publications.repository';
import { StaticServicesRepository } from './static/services.repository';
import { StaticCoverageRepository } from './static/coverage.repository';
import { mapOfficeContactToLegacy } from '$lib/mappers/contacts.mapper';
import { mapNewsArticleToLegacy } from '$lib/mappers/publications.mapper';
import type { OfficeContactDTO, NewsArticleDTO } from '$lib/contracts';

// Mock Contacts Response following OpenAPI 3.1 contract
const mockContactsPayload: OfficeContactDTO = {
	officeName: 'MOCK UPT BALMON PEKANBARU (API PILOT)',
	parentAgency: 'Kementerian Komunikasi dan Digital Republik Indonesia',
	address: {
		street: 'Jl. Mock Raya No. 99, Pekanbaru',
		city: 'Pekanbaru',
		postalCode: '28000',
		directions: 'Gedung Mock Pusat Pengujian'
	},
	phone: {
		display: '(0761) 999999',
		uri: 'tel:+62761999999'
	},
	whatsapp: {
		display: '0812-9999-9999',
		uri: 'https://api.whatsapp.com/send/?phone=6281299999999'
	},
	email: {
		display: 'mock_upt@postel.go.id',
		uri: 'mailto:mock_upt@postel.go.id'
	},
	serviceHours: {
		days: 'Senin - Jumat',
		time: '08.00 - 16.00 WIB',
		note: 'Layanan Pengujian Mock API'
	},
	location: {
		latitude: 0.500001,
		longitude: 101.400001,
		targetUrl: 'https://maps.google.com/?q=0.500001,101.400001',
		embedUrl: 'https://maps.google.com/embed?q=0.500001,101.400001'
	},
	socials: {
		instagram: {
			label: '@balmon_mock',
			url: 'https://instagram.com/balmon_mock'
		}
	}
};

// Mock News Articles Response
const mockArticlePayload: NewsArticleDTO = {
	id: 'mock-news-001',
	slug: 'mock-api-launch-verified-2026',
	title: 'Verifikasi Pilot REST API Balmon Pekanbaru Berhasil',
	excerpt: 'Pengujian endpoint REST API berhasil disimulasikan sesuai kontrak OpenAPI 3.1.',
	content: ['Paragraf 1 pengujian pilot API.', 'Paragraf 2 verifikasi tanpa fallback diam-diam.'],
	publishedAt: '2026-10-13',
	category: 'Siaran Pers',
	source: {
		label: 'Humas Balmon Pekanbaru',
		publisher: 'Ditjen Digital Komdigi',
		url: 'https://balmonpekanbaru.postel.go.id'
	},
	featured: true,
	published: true
};

describe('Gate T12-01: Repository Interface Audit', () => {
	it('all repository reader getters return Promises', async () => {
		const contactsRepo = getContactsRepository();
		const servicesRepo = getServicesRepository();
		const pubInfoRepo = getPublicInformationRepository();
		const pubRepo = getPublicationsRepository();
		const instRepo = getInstitutionRepository();
		const covRepo = getCoverageRepository();
		const perfRepo = getPerformanceRepository();
		const siteRepo = getSiteContentRepository();

		expect(contactsRepo.getOfficeContact()).toBeInstanceOf(Promise);
		expect(servicesRepo.getCatalog()).toBeInstanceOf(Promise);
		expect(pubInfoRepo.getDocuments()).toBeInstanceOf(Promise);
		expect(pubRepo.getArticles()).toBeInstanceOf(Promise);
		expect(instRepo.getProfile()).toBeInstanceOf(Promise);
		expect(covRepo.getSummary()).toBeInstanceOf(Promise);
		expect(perfRepo.getMetrics()).toBeInstanceOf(Promise);
		expect(siteRepo.getHero()).toBeInstanceOf(Promise);
	});
});

describe('Gate T12-02: Configuration Validation', () => {
	it('defaults all domains to static', () => {
		const config = getDataSourceConfig();
		expect(config.isStatic('contacts')).toBe(true);
		expect(config.isStatic('publications')).toBe(true);
		expect(config.isStatic('services')).toBe(true);
		expect(config.isStatic('institution')).toBe(true);
	});

	it('rejects invalid source values with InvalidConfigurationError', () => {
		expect(() => {
			getDataSourceConfig({
				sources: { contacts: 'graphql' as unknown as ProviderSource }
			});
		}).toThrowError(InvalidConfigurationError);
	});

	it('rejects api mode when apiBaseUrl is empty', () => {
		expect(() => {
			getDataSourceConfig({
				sources: { contacts: 'api' },
				apiBaseUrl: ''
			});
		}).toThrowError(InvalidConfigurationError);
	});
});

describe('Gate T12-03: Default Static Mode Verification', () => {
	it('resolves canonical static JSON data when running default configuration', async () => {
		const contactsRepo = getContactsRepository();
		expect(contactsRepo).toBeInstanceOf(StaticContactsRepository);

		const contact = await contactsRepo.getOfficeContact();
		expect(contact.officeName).toBe('Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru');
		expect(contact.address.city).toBe('Pekanbaru');

		const pubRepo = getPublicationsRepository();
		expect(pubRepo).toBeInstanceOf(StaticPublicationsRepository);

		const articles = await pubRepo.getArticles();
		expect(articles.length).toBeGreaterThan(0);
	});
});

describe('Gate T12-04: Pilot A — Contacts Provider Switching', () => {
	it('switches to ApiContactsRepository when BALMON_CONTACTS_SOURCE=api', async () => {
		const mockFetch: typeof fetch = async (url) => {
			const urlStr = String(url);
			if (urlStr.endsWith('/contacts')) {
				return new Response(
					JSON.stringify({
						success: true,
						data: mockContactsPayload,
						meta: { timestamp: '2026-10-13T12:00:00Z', version: '1.0.0', sourceMode: 'mock' }
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } }
				);
			}
			return new Response('Not Found', { status: 404 });
		};

		const apiConfig = new DataSourceConfig(
			{
				contacts: 'api',
				services: 'static',
				institution: 'static',
				public_information: 'static',
				publications: 'static',
				coverage: 'static',
				performance: 'static',
				site_content: 'static'
			},
			'https://api.balmon.test/v1'
		);

		const repo = getContactsRepository({ fetch: mockFetch, config: apiConfig });
		expect(repo).toBeInstanceOf(ApiContactsRepository);

		const contact = await repo.getOfficeContact();
		expect(contact.officeName).toBe('MOCK UPT BALMON PEKANBARU (API PILOT)');
		expect(contact.phone.display).toBe('(0761) 999999');

		// View-model mapping works with exact legacy shape
		const legacyViewModel = mapOfficeContactToLegacy(contact);
		expect(legacyViewModel.officeName).toBe('MOCK UPT BALMON PEKANBARU (API PILOT)');
		expect(legacyViewModel.phone.label).toBe('(0761) 999999');
	});
});

describe('Gate T12-05: Pilot B — Publications Provider Switching', () => {
	it('switches to ApiPublicationsRepository when BALMON_PUBLICATIONS_SOURCE=api', async () => {
		let requestedUrl = '';
		const mockFetch: typeof fetch = async (url) => {
			requestedUrl = String(url);
			if (requestedUrl.includes('/articles/mock-api-launch-verified-2026')) {
				return new Response(
					JSON.stringify({
						success: true,
						data: mockArticlePayload,
						meta: { timestamp: '2026-10-13T12:00:00Z', version: '1.0.0', sourceMode: 'mock' }
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } }
				);
			}
			if (requestedUrl.includes('/articles')) {
				return new Response(
					JSON.stringify({
						success: true,
						data: [mockArticlePayload],
						meta: { timestamp: '2026-10-13T12:00:00Z', version: '1.0.0', sourceMode: 'mock' }
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } }
				);
			}
			return new Response('Not Found', { status: 404 });
		};

		const apiConfig = new DataSourceConfig(
			{
				contacts: 'static',
				services: 'static',
				institution: 'static',
				public_information: 'static',
				publications: 'api',
				coverage: 'static',
				performance: 'static',
				site_content: 'static'
			},
			'https://api.balmon.test/v1'
		);

		const repo = getPublicationsRepository({ fetch: mockFetch, config: apiConfig });
		expect(repo).toBeInstanceOf(ApiPublicationsRepository);

		const articles = await repo.getArticles();
		expect(articles).toHaveLength(1);
		expect(articles[0].slug).toBe('mock-api-launch-verified-2026');

		const singleArticle = await repo.getArticleBySlug('mock-api-launch-verified-2026');
		expect(singleArticle).toBeDefined();
		expect(singleArticle?.title).toBe('Verifikasi Pilot REST API Balmon Pekanbaru Berhasil');

		// View-model mapping
		const legacyArticle = mapNewsArticleToLegacy(singleArticle!);
		expect(legacyArticle.slug).toBe('mock-api-launch-verified-2026');
	});
});

describe('Gate T12-06: Mixed-Mode Isolation', () => {
	it('keeps static and API domains isolated with zero cross-leakage', async () => {
		let contactsFetchCalled = false;
		let publicationsFetchCalled = false;

		const mockFetch: typeof fetch = async (url) => {
			const u = String(url);
			if (u.includes('/contacts')) {
				contactsFetchCalled = true;
				return new Response(JSON.stringify({ success: true, data: mockContactsPayload }), {
					status: 200,
					headers: { 'Content-Type': 'application/json' }
				});
			}
			if (u.includes('/articles')) {
				publicationsFetchCalled = true;
				return new Response(JSON.stringify({ success: true, data: [mockArticlePayload] }), {
					status: 200,
					headers: { 'Content-Type': 'application/json' }
				});
			}
			return new Response('Not Found', { status: 404 });
		};

		const mixedConfig = new DataSourceConfig(
			{
				contacts: 'api',
				publications: 'api',
				services: 'static',
				coverage: 'static',
				institution: 'static',
				public_information: 'static',
				performance: 'static',
				site_content: 'static'
			},
			'https://api.balmon.test/v1'
		);

		const contactsRepo = getContactsRepository({ fetch: mockFetch, config: mixedConfig });
		const publicationsRepo = getPublicationsRepository({ fetch: mockFetch, config: mixedConfig });
		const servicesRepo = getServicesRepository({ fetch: mockFetch, config: mixedConfig });
		const coverageRepo = getCoverageRepository({ fetch: mockFetch, config: mixedConfig });

		expect(contactsRepo).toBeInstanceOf(ApiContactsRepository);
		expect(publicationsRepo).toBeInstanceOf(ApiPublicationsRepository);
		expect(servicesRepo).toBeInstanceOf(StaticServicesRepository);
		expect(coverageRepo).toBeInstanceOf(StaticCoverageRepository);

		// Execute readers
		const contact = await contactsRepo.getOfficeContact();
		expect(contact.officeName).toBe('MOCK UPT BALMON PEKANBARU (API PILOT)');
		expect(contactsFetchCalled).toBe(true);

		const articles = await publicationsRepo.getArticles();
		expect(articles[0].slug).toBe('mock-api-launch-verified-2026');
		expect(publicationsFetchCalled).toBe(true);

		// Static repositories read local JSON directly without touching fetch
		const catalog = await servicesRepo.getCatalog();
		expect(catalog.length).toBeGreaterThan(0);
		expect(catalog[0].id).toBe('pengukuran');

		const summary = await coverageRepo.getSummary();
		expect(summary.province).toBe('Riau');
	});
});

describe('Gate T12-07: API URL and Query Contract', () => {
	it('formats request URL and query parameters correctly', async () => {
		let capturedUrl = '';
		const mockFetch: typeof fetch = async (url) => {
			capturedUrl = String(url);
			return new Response(JSON.stringify({ success: true, data: [] }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' }
			});
		};

		const client = new ApiClient({ baseUrl: 'https://api.example.com/api/v1', fetch: mockFetch });
		await client.get('/articles', { params: { limit: 5, category: 'edukasi', featured: true } });

		expect(capturedUrl).toContain('https://api.example.com/api/v1/articles');
		expect(capturedUrl).toContain('limit=5');
		expect(capturedUrl).toContain('category=edukasi');
		expect(capturedUrl).toContain('featured=true');
	});
});

describe('Gate T12-08: Runtime Schema Validation & Contract Violation', () => {
	it('rejects API response missing required fields with ContractViolationError', async () => {
		const invalidPayload = {
			// Missing officeName, parentAgency, address, etc.
			officeName: 'Test Incomplete'
		};

		const mockFetch: typeof fetch = async () => {
			return new Response(JSON.stringify({ success: true, data: invalidPayload }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' }
			});
		};

		const client = new ApiClient({ baseUrl: 'https://api.example.com', fetch: mockFetch });
		const repo = new ApiContactsRepository(client);

		await expect(repo.getOfficeContact()).rejects.toThrowError(ContractViolationError);
	});
});

describe('Gate T12-09: HTTP Error Handling (404 and 500)', () => {
	it('returns undefined for slug 404 in ApiPublicationsRepository', async () => {
		const mockFetch: typeof fetch = async () => {
			return new Response(
				JSON.stringify({
					success: false,
					error: { code: 'NOT_FOUND', message: 'Article not found' }
				}),
				{ status: 404, headers: { 'Content-Type': 'application/json' } }
			);
		};

		const client = new ApiClient({ baseUrl: 'https://api.example.com', fetch: mockFetch });
		const repo = new ApiPublicationsRepository(client);

		const result = await repo.getArticleBySlug('nonexistent-slug');
		expect(result).toBeUndefined();
	});

	it('throws HttpError on upstream 500 Internal Server Error', async () => {
		const mockFetch: typeof fetch = async () => {
			return new Response(
				JSON.stringify({
					success: false,
					error: { code: 'INTERNAL_ERROR', message: 'Database connection failed' }
				}),
				{ status: 500, headers: { 'Content-Type': 'application/json' } }
			);
		};

		const client = new ApiClient({ baseUrl: 'https://api.example.com', fetch: mockFetch });
		const repo = new ApiContactsRepository(client);

		await expect(repo.getOfficeContact()).rejects.toThrowError(HttpError);
	});
});

describe('Gate T12-10: Timeout and Abort Handling', () => {
	it('throws TimeoutError when upstream response exceeds timeout', async () => {
		const slowFetch: typeof fetch = async (_url, init) => {
			return new Promise((resolve, reject) => {
				const timer = setTimeout(() => {
					resolve(new Response(JSON.stringify({ success: true, data: mockContactsPayload })));
				}, 200);

				init?.signal?.addEventListener('abort', () => {
					clearTimeout(timer);
					const err = new Error('The operation was aborted');
					err.name = 'AbortError';
					reject(err);
				});
			});
		};

		const client = new ApiClient({
			baseUrl: 'https://api.example.com',
			defaultTimeoutMs: 50,
			fetch: slowFetch
		});

		await expect(client.get('/contacts')).rejects.toThrowError(TimeoutError);
	});
});

describe('Gate T12-21: Rollback to Static', () => {
	it('rolls back to static cleanly when configuration changes', async () => {
		const staticConfig = new DataSourceConfig(
			{
				contacts: 'static',
				publications: 'static',
				services: 'static',
				institution: 'static',
				public_information: 'static',
				coverage: 'static',
				performance: 'static',
				site_content: 'static'
			},
			'https://api.balmon.test/v1'
		);

		const repo = getContactsRepository({ config: staticConfig });
		expect(repo).toBeInstanceOf(StaticContactsRepository);

		const contact = await repo.getOfficeContact();
		expect(contact.officeName).toBe('Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru');
	});
});
