import { Ajv2020 } from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const ajv = new Ajv2020({
	allErrors: true,
	strict: true,
	strictRequired: false,
	coerceTypes: false,
	useDefaults: false,
	removeAdditional: false
});
addFormats(ajv);

/** @type {WeakMap<object, import('ajv').ValidateFunction>} */
const compiled = new WeakMap();

/**
 * Shared Draft 2020-12 engine for Node validation and repository boundaries.
 * @param {unknown} data
 * @param {import('ajv').SchemaObject} schema
 * @param {string} [path]
 * @returns {string[]}
 */
export function validateSchema(data, schema, path = 'root') {
	let validate = compiled.get(schema);
	if (!validate) {
		validate = ajv.compile(schema);
		compiled.set(schema, validate);
	}
	if (validate(data)) return [];
	return (validate.errors ?? []).map(
		(error) =>
			`${path}${error.instancePath}: ${error.message} (${error.keyword}; ${JSON.stringify(error.params)})`
	);
}
