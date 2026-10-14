import { ContractViolationError } from '$lib/api/errors';
import { validateSchema } from './schema-validator.js';
import { validateCollectionIdentity } from './content-integrity.js';
import { getStaticSchema } from './static-validation.js';
import type { SchemaObject } from 'ajv';

export type SchemaNode = SchemaObject;
export { validateSchema };

export function assertValidContract<T>(
 data: unknown,
 schema: SchemaNode,
 contextName = 'Contract'
): asserts data is T {
 const issues = validateSchema(data, schema, contextName);
 if (issues.length === 0) issues.push(...validateCollectionIdentity(data, contextName));
 if (issues.length > 0) {
  throw new ContractViolationError(
   `Contract validation failure for ${contextName}: ${issues[0]} (total ${issues.length} issues)`,
   issues
  );
 }
}

export function assertStaticContract<T>(data: unknown, file: string): asserts data is T {
 assertValidContract<T>(data, getStaticSchema(file), file);
}
