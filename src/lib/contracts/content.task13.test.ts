import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { domainSchemas, staticContracts, validateStaticData } from './static-validation.js';
import { validateSchema, assertValidContract } from './validator';
import { validateStaticReferences } from './content-integrity.js';
import { getContentWarnings } from './content-policy.js';
import { articleFixture, textFixtures } from './task13.fixtures';
import { mapNewsArticleToLegacy } from '$lib/mappers/publications.mapper';

const files: Record<string, unknown> = Object.fromEntries(
	Object.keys(staticContracts).map((file) => [
		file,
		JSON.parse(fs.readFileSync(path.join('src/lib/data', file), 'utf8'))
	])
);
const publications = domainSchemas.publications;
const articleSchema = publications.properties.articles.items;

describe('Task13 exact static coverage', () => {
	it('covers every actual JSON and validates all 22, including report records', () => {
		const actual = fs
			.readdirSync('src/lib/data', { recursive: true })
			.filter((file) => typeof file === 'string' && file.endsWith('.json'))
			.map((file) => String(file).replaceAll('\\', '/'))
			.sort();
		expect(actual).toEqual(Object.keys(staticContracts).sort());
		expect(actual).toHaveLength(22);
		for (const file of actual) expect(validateStaticData(files[file], file), file).toEqual([]);
		expect(validateStaticReferences(files)).toEqual([]);
	});
	it.each(Object.keys(staticContracts))('rejects wrong shape for %s', (file) => {
		expect(validateStaticData(12, file)).not.toHaveLength(0);
	});
	it('rejects unknown references in reports and education', () => {
		expect(
			validateStaticReferences({
				...files,
				'performance/reports.json': [{ documentId: 'unknown' }]
			})
		).not.toHaveLength(0);
		expect(
			validateStaticReferences({
				...files,
				'publications/education.json': [{ id: 'test', videoId: 'unknown' }]
			})
		).not.toHaveLength(0);
	});
});

describe('Task13 complete text and collections', () => {
	it.each(textFixtures)('preserves valid text exactly (%s)', (title) => {
		const article = {
			...articleFixture(title),
			content: ['Isi artikel resmi '.repeat(120)]
		};
		expect(validateSchema(article, articleSchema)).toEqual([]);
		expect(mapNewsArticleToLegacy(article).title).toBe(title);
		expect(mapNewsArticleToLegacy(article).content).toEqual(article.content);
	});
	it('warns for editorial excess without failing schema or changing canonical content', () => {
		const article = articleFixture('📻'.repeat(500));
		const before = structuredClone(article);
		expect(getContentWarnings([article], 'publications/articles.json')).toHaveLength(1);
		expect(validateSchema(article, articleSchema)).toEqual([]);
		expect(article).toEqual(before);
	});
	it.each([0, 1, 10, 100, 1000])('allows %i records without changing order or content', (count) => {
		const records = Array.from({ length: count }, (_, i) => articleFixture('Judul', count - i));
		expect(() => assertValidContract(records, publications.properties.articles)).not.toThrow();
		expect(records.map((item) => item.id)).toEqual(
			Array.from({ length: count }, (_, i) => `test-${count - i}`)
		);
	});
	it('rejects duplicates before mapping', () => {
		expect(() =>
			assertValidContract([articleFixture(), articleFixture()], publications.properties.articles)
		).toThrow(/duplicate id/);
	});
	it('rejects required omissions, wrong enum, unsafe URL, invalid dates and missing alt', () => {
		const article = articleFixture();
		const missingTitle = { ...article };
		delete (missingTitle as { title?: unknown }).title;
		expect(validateSchema(missingTitle, articleSchema)).not.toHaveLength(0);
		expect(
			validateSchema({ ...article, publishedAt: '2026-02-30' }, articleSchema)
		).not.toHaveLength(0);
		expect(
			validateSchema(
				{ ...article, source: { ...article.source, url: 'javascript:alert(1)' } },
				articleSchema
			)
		).not.toHaveLength(0);
		expect(
			validateSchema(
				{ ...article, image: { type: 'unknown', url: 'https://example.test/image.jpg', alt: '' } },
				articleSchema
			)
		).not.toHaveLength(0);
		expect(
			validateSchema(
				{ ...article, image: { type: 'url', url: 'https://example.test/image.jpg' } },
				articleSchema
			)
		).not.toHaveLength(0);
	});
	it.each([0, -1, 1.5, null, '100'])('rejects invalid media width %s', (width) => {
		expect(
			validateSchema(
				{
					...articleFixture(),
					image: { type: 'url', url: 'https://example.test/a.png', alt: 'Diagram', width }
				},
				articleSchema
			)
		).not.toHaveLength(0);
	});
	it.each([0, 1, 1000000])('accepts positive portrait/landscape dimension %i', (width) => {
		expect(
			validateSchema(
				{
					...articleFixture(),
					image: {
						type: 'url',
						url: 'https://example.test/a.png',
						alt: 'Diagram',
						width: width || 1,
						height: 100
					}
				},
				articleSchema
			)
		).toEqual([]);
	});
});

describe('Task13 semantic numeric limits', () => {
	const districtSchema = domainSchemas.coverage.properties.districts.items;
	const district = {
		name: 'Test',
		type: 'Kota',
		areaKm2: 1.5,
		population: 0,
		totalIsr: 100,
		monitoredIsr: 0
	};
	it.each([-1, 1.5, null, '100', Infinity])('rejects invalid population %s', (population) => {
		expect(validateSchema({ ...district, population }, districtSchema)).not.toHaveLength(0);
	});
	it('accepts zero and large integers and legitimate decimal areas', () => {
		expect(validateSchema(district, districtSchema)).toEqual([]);
		expect(
			validateSchema({ ...district, population: Number.MAX_SAFE_INTEGER }, districtSchema)
		).toEqual([]);
	});
	it('enforces coordinate and percentage bounds', () => {
		const office = JSON.parse(fs.readFileSync('src/lib/data/contacts/office.json', 'utf8'));
		office.location.latitude = 91;
		expect(validateStaticData(office, 'contacts/office.json')).not.toHaveLength(0);
		office.location.latitude = 0;
		office.location.longitude = -181;
		expect(validateStaticData(office, 'contacts/office.json')).not.toHaveLength(0);
		const reports = files['performance/reports.json'];
		if (!Array.isArray(reports)) throw new Error('reports fixture must be array');
		expect(
			validateStaticData([{ ...reports[0], slaAvailability: 101 }], 'performance/reports.json')
		).not.toHaveLength(0);
	});
});
