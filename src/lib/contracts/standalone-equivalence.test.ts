import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { validateSchema as runtimeValidate } from './schema-validator.js';
import { validateSchema as standaloneValidate } from './browser-validator.js';
import { getStaticSchema, staticContracts } from './static-validation.js';

describe('PERF-M3.1 Ajv standalone vs runtime validator equivalence', () => {
	const dataRoot = path.resolve('src/lib/data');

	it('accepts all 22 canonical JSON files identically', () => {
		const files = Object.keys(staticContracts);
		expect(files.length).toBe(22);

		for (const file of files) {
			const payload = JSON.parse(fs.readFileSync(path.join(dataRoot, file), 'utf8'));
			const schema = getStaticSchema(file);
			const runtimeErrors = runtimeValidate(payload, schema, file);
			const standaloneErrors = standaloneValidate(payload, schema, file);
			expect(runtimeErrors, `runtime errors for ${file}`).toEqual([]);
			expect(standaloneErrors, `standalone errors for ${file}`).toEqual([]);
		}
	});

	it('rejects invalid payloads, missing required fields, wrong types, and invalid formats identically', () => {
		const cases: Array<{ name: string; file: string; mutate: (d: unknown) => unknown }> = [
			{
				name: 'contacts missing name',
				file: 'contacts/office.json',
				mutate: () => ({ phone: '123' })
			},
			{
				name: 'contacts wrong type',
				file: 'contacts/office.json',
				mutate: () => 'not-an-object'
			},
			{
				name: 'news article invalid slug/array',
				file: 'publications/articles.json',
				mutate: () => [{ id: 123, title: null }]
			},
			{
				name: 'services catalog empty/invalid item',
				file: 'services/catalog.json',
				mutate: () => [{ slug: 999 }]
			},
			{
				name: 'performance stats wrong type',
				file: 'performance/metrics-2025.json',
				mutate: () => ({ year: 'not-a-number' })
			},
			{
				name: 'coverage districts null',
				file: 'coverage/districts.json',
				mutate: () => null
			}
		];

		for (const c of cases) {
			const schema = getStaticSchema(c.file);
			const bad = c.mutate(null);
			const rErr = runtimeValidate(bad, schema, c.name);
			const sErr = standaloneValidate(bad, schema, c.name);
			expect(rErr.length, `runtime should reject ${c.name}`).toBeGreaterThan(0);
			expect(sErr.length, `standalone should reject ${c.name}`).toBeGreaterThan(0);
		}
	});

	it('validates API response envelope identically for valid and invalid envelopes', () => {
		const envelopeSchema = {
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
		};

		const valid = {
			success: true,
			data: { ok: true },
			meta: { timestamp: '2026-12-07T00:00:00Z', version: '1.0', sourceMode: 'api' }
		};
		expect(runtimeValidate(valid, envelopeSchema, 'env')).toEqual([]);
		expect(standaloneValidate(valid, envelopeSchema, 'env')).toEqual([]);

		const invalid = {
			success: 'true',
			data: {},
			meta: { timestamp: 'not-a-date', version: '1.0', sourceMode: 'api' }
		};
		expect(runtimeValidate(invalid, envelopeSchema, 'env').length).toBeGreaterThan(0);
		expect(standaloneValidate(invalid, envelopeSchema, 'env').length).toBeGreaterThan(0);
	});
});
