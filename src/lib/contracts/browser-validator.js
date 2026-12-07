import { validatorsByHash } from './generated/standalone-validators.js';

/** @type {WeakMap<object, import('ajv').ValidateFunction>} */
const resolved = new WeakMap();

/**
 * Deterministic 64-bit FNV-1a-style hash matching scripts/contracts/generate-validators.js.
 * @param {string} str
 * @returns {string}
 */
function hashString(str) {
	let h1 = 0x811c9dc5;
	let h2 = 0x811c9dc5;
	for (let i = 0; i < str.length; i++) {
		const c = str.charCodeAt(i);
		h1 ^= c;
		h1 = Math.imul(h1, 0x01000193);
		h2 ^= c + (i & 0xff);
		h2 = Math.imul(h2, 0x01000193);
	}
	return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

/**
 * Browser standalone validator — zero runtime Ajv compilation and zero new Function().
 * @param {unknown} data
 * @param {import('ajv').SchemaObject} schema
 * @param {string} [path]
 * @returns {string[]}
 */
export function validateSchema(data, schema, path = 'root') {
	let validate = resolved.get(schema);
	if (!validate) {
		const h = hashString(JSON.stringify(schema));
		validate = /** @type {import('ajv').ValidateFunction | undefined} */ (validatorsByHash.get(h));
		if (!validate) {
			throw new Error(`Missing precompiled standalone validator for ${path} (hash=${h})`);
		}
		resolved.set(schema, validate);
	}
	if (validate(data)) return [];
	return (validate.errors ?? []).map(
		(/** @type {import('ajv').ErrorObject} */ error) =>
			`${path}${error.instancePath}: ${error.message} (${error.keyword}; ${JSON.stringify(error.params)})`
	);
}
