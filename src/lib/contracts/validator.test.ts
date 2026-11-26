import { describe, expect, it } from 'vitest';
import { validateSchema } from './validator';

describe('Task13 standard schema semantics', () => {
	it.each([1.5, Infinity, NaN, '12', null])('rejects invalid integer %s', (value) => {
		expect(validateSchema(value, { type: 'integer', minimum: 0 })).not.toHaveLength(0);
	});
	it('enforces numbers, date format, and supports nullable required values', () => {
		expect(validateSchema(-1, { type: 'number', minimum: 0 })).not.toHaveLength(0);
		expect(validateSchema('2026-02-30', { type: 'string', format: 'date' })).not.toHaveLength(0);
		expect(
			validateSchema(
				{ note: null },
				{ type: 'object', required: ['note'], properties: { note: { type: ['string', 'null'] } } }
			)
		).toEqual([]);
	});
	it('never coerces or removes data', () => {
		const value = { count: '2', extra: 'preserve' };
		expect(
			validateSchema(value, { type: 'object', properties: { count: { type: 'integer' } } })
		).not.toHaveLength(0);
		expect(value).toEqual({ count: '2', extra: 'preserve' });
	});
});
