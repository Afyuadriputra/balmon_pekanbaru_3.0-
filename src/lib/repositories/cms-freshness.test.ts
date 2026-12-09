import { describe, expect, it } from 'vitest';
import { DataSourceConfig } from '$lib/config/data-source';
import { getPublicationsRepository } from './provider';
import { resolvePublicationImageSrc } from '$lib/utils/publication-images';
import { ApiError, NetworkError } from '$lib/api/errors';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const articlesFixture = JSON.parse(
	readFileSync(resolve('src/lib/data/publications/articles.json'), 'utf8')
);

function makeApiConfig(overrides: Record<string, 'static' | 'api'> = {}) {
	return new DataSourceConfig(
		{
			institution: 'static',
			services: 'static',
			contacts: 'static',
			public_information: 'static',
			publications: 'api',
			coverage: 'static',
			performance: 'static',
			site_content: 'static',
			...overrides
		},
		'https://mock-cms.local'
	);
}

describe('PERF-M3.10.6 CMS Data Freshness & API Mock Simulation (CMS-001..CMS-008)', () => {
	it('CMS-001 & CMS-002: renders dataset A then reflects updated dataset B on subsequent fetch without stale cache', async () => {
		let phase: 'A' | 'B' = 'A';
		const mockFetch = async () => {
			const base = structuredClone(articlesFixture[0]);
			base.title = phase === 'A' ? 'Judul Dataset A' : 'Judul Dataset B Diperbarui';
			return new Response(JSON.stringify({ success: true, data: [base] }), {
				status: 200,
				headers: { 'content-type': 'application/json' }
			});
		};

		const repoA = getPublicationsRepository({ fetch: mockFetch, config: makeApiConfig() });
		const resA = await repoA.getArticles();
		expect(resA[0].title).toBe('Judul Dataset A');

		phase = 'B';
		const repoB = getPublicationsRepository({ fetch: mockFetch, config: makeApiConfig() });
		const resB = await repoB.getArticles();
		expect(resB[0].title).toBe('Judul Dataset B Diperbarui');
	});

	it('CMS-003 & CMS-004: resolves newly added CMS slug and returns null for removed/404 slug', async () => {
		const newArticle = structuredClone(articlesFixture[0]);
		newArticle.id = 'news-cms-2027';
		newArticle.slug = 'rilis-cms-baru-2027';
		newArticle.title = 'Rilis CMS Baru 2027';

		const mockFetch = async (input: RequestInfo | URL) => {
			const url = String(input);
			if (url.includes('/rilis-cms-baru-2027')) {
				return new Response(JSON.stringify({ success: true, data: newArticle }), {
					status: 200,
					headers: { 'content-type': 'application/json' }
				});
			}
			if (url.includes('/artikel-dihapus')) {
				return new Response(
					JSON.stringify({
						success: false,
						error: { code: 'NOT_FOUND', message: 'Not found' }
					}),
					{ status: 404, headers: { 'content-type': 'application/json' } }
				);
			}
			return new Response(JSON.stringify({ success: true, data: [newArticle] }), {
				status: 200,
				headers: { 'content-type': 'application/json' }
			});
		};

		const repo = getPublicationsRepository({ fetch: mockFetch, config: makeApiConfig() });
		const found = await repo.getArticleBySlug('rilis-cms-baru-2027');
		expect(found?.title).toBe('Rilis CMS Baru 2027');

		const missing = await repo.getArticleBySlug('artikel-dihapus');
		expect(missing).toBeUndefined();
	});

	it('CMS-005: preserves unknown future CMS image URLs while mapping known static URLs to local WebP', () => {
		const futureUrl = 'https://cms.komdigi.go.id/uploads/2027/kegiatan-baru.jpg';
		expect(resolvePublicationImageSrc(futureUrl)).toBe(futureUrl);
		expect(
			resolvePublicationImageSrc('https://postel.go.id/uploads/pages/20261006080955-GNSS_1.jpg')
		).toBe('/images/publications/news-gnss-2026.webp');
	});

	it('CMS-006 & CMS-007: rejects invalid schema, malformed JSON, HTTP 500, and network failure', async () => {
		const invalidSchemaFetch = async () =>
			new Response(JSON.stringify({ success: true, data: [{ id: 'broken' }] }), {
				status: 200,
				headers: { 'content-type': 'application/json' }
			});
		await expect(
			getPublicationsRepository({
				fetch: invalidSchemaFetch,
				config: makeApiConfig()
			}).getArticles()
		).rejects.toThrow();

		const malformedFetch = async () =>
			new Response('{not-valid-json', {
				status: 200,
				headers: { 'content-type': 'application/json' }
			});
		await expect(
			getPublicationsRepository({ fetch: malformedFetch, config: makeApiConfig() }).getArticles()
		).rejects.toThrow();

		const http500Fetch = async () =>
			new Response(
				JSON.stringify({ success: false, error: { code: 'SERVER_ERROR', message: 'Oops' } }),
				{ status: 500, headers: { 'content-type': 'application/json' } }
			);
		await expect(
			getPublicationsRepository({ fetch: http500Fetch, config: makeApiConfig() }).getArticles()
		).rejects.toBeInstanceOf(ApiError);

		const networkFailFetch = async () => {
			throw new TypeError('Failed to fetch');
		};
		await expect(
			getPublicationsRepository({ fetch: networkFailFetch, config: makeApiConfig() }).getArticles()
		).rejects.toBeInstanceOf(NetworkError);
	});
});
