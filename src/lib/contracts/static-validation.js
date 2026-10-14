import contacts from './schemas/contacts.schema.json' with { type: 'json' };
import institution from './schemas/institution.schema.json' with { type: 'json' };
import services from './schemas/services.schema.json' with { type: 'json' };
import public_information from './schemas/public-information.schema.json' with { type: 'json' };
import publications from './schemas/publications.schema.json' with { type: 'json' };
import coverage from './schemas/coverage.schema.json' with { type: 'json' };
import performance from './schemas/performance.schema.json' with { type: 'json' };
import site_content from './schemas/site-content.schema.json' with { type: 'json' };
import mapping from './static-contracts.json' with { type: 'json' };
import { validateSchema } from './schema-validator.js';
import { validateCollectionIdentity } from './content-integrity.js';

/** @type {Record<string, import('ajv').SchemaObject>} */
export const domainSchemas = {
 'contacts': contacts,
 'institution': institution,
 'services': services,
 'public-information': public_information,
 'publications': publications,
 'coverage': coverage,
 'performance': performance,
 'site-content': site_content
};
/** @type {Record<string, (string | null)[]>} */
export const staticContracts = mapping;

/** @param {string} file @returns {import('ajv').SchemaObject} */
export function getStaticSchema(file) {
 const binding = staticContracts[file];
 if (!binding || !binding[0]) throw new Error(`Unmapped canonical JSON: ${file}`);
 const schema = domainSchemas[binding[0]];
 const selected = binding[1] ? schema.properties?.[binding[1]] : schema;
 if (!selected) throw new Error(`Missing subschema for ${file}`);
 return selected;
}

/** @param {unknown} data @param {string} file @returns {string[]} */
export function validateStaticData(data, file) {
 const issues = validateSchema(data, getStaticSchema(file), file);
 return issues.length ? issues : validateCollectionIdentity(data, file);
}
