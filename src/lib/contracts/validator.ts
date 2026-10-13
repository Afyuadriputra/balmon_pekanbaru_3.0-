/**
 * Runtime Contract Validator for Balmon Pekanbaru
 * Zero-dependency JSON Schema Draft 2020-12 runtime validator.
 * Validates incoming API responses against domain contracts and throws ContractViolationError.
 */

import { ContractViolationError } from '$lib/api/errors';

export interface SchemaNode {
	type?: string | string[];
	required?: readonly string[];
	properties?: Record<string, SchemaNode>;
	items?: SchemaNode;
	enum?: readonly unknown[];
	[key: string]: unknown;
}

/**
 * Validates a value against a schema node, collecting all violation messages.
 */
export function validateSchema(data: unknown, schema: SchemaNode, path = 'root'): string[] {
	const issues: string[] = [];

	if (!schema || typeof schema !== 'object') {
		return issues;
	}

	const expectedType = schema.type;

	if (expectedType === 'object') {
		if (data === null || typeof data !== 'object' || Array.isArray(data)) {
			issues.push(
				`Expected object at ${path}, received ${Array.isArray(data) ? 'array' : typeof data}`
			);
			return issues;
		}

		const obj = data as Record<string, unknown>;

		if (schema.required && Array.isArray(schema.required)) {
			for (const field of schema.required) {
				if (obj[field] === undefined || obj[field] === null) {
					issues.push(`Missing required field '${field}' at ${path}`);
				}
			}
		}

		if (schema.properties && typeof schema.properties === 'object') {
			for (const [propKey, propSchema] of Object.entries(schema.properties)) {
				if (obj[propKey] !== undefined) {
					const childIssues = validateSchema(obj[propKey], propSchema, `${path}.${propKey}`);
					issues.push(...childIssues);
				}
			}
		}
	} else if (expectedType === 'array') {
		if (!Array.isArray(data)) {
			issues.push(`Expected array at ${path}, received ${typeof data}`);
			return issues;
		}

		if (schema.items && typeof schema.items === 'object') {
			for (let i = 0; i < data.length; i++) {
				const itemIssues = validateSchema(data[i], schema.items, `${path}[${i}]`);
				issues.push(...itemIssues);
			}
		}
	} else if (expectedType === 'string') {
		if (typeof data !== 'string') {
			issues.push(`Expected string at ${path}, received ${typeof data}`);
		} else if (schema.enum && Array.isArray(schema.enum) && !schema.enum.includes(data)) {
			issues.push(`Value '${data}' at ${path} is not in enum [${schema.enum.join(', ')}]`);
		}
	} else if (expectedType === 'number' || expectedType === 'integer') {
		if (typeof data !== 'number' || Number.isNaN(data)) {
			issues.push(`Expected number at ${path}, received ${typeof data}`);
		}
	} else if (expectedType === 'boolean') {
		if (typeof data !== 'boolean') {
			issues.push(`Expected boolean at ${path}, received ${typeof data}`);
		}
	}

	return issues;
}

/**
 * Asserts that data satisfies schema, throwing ContractViolationError if any issues are detected.
 */
export function assertValidContract<T>(
	data: unknown,
	schema: SchemaNode,
	contextName = 'Contract'
): asserts data is T {
	const issues = validateSchema(data, schema, contextName);
	if (issues.length > 0) {
		throw new ContractViolationError(
			`Contract validation failure for ${contextName}: ${issues[0]} (total ${issues.length} issue${issues.length > 1 ? 's' : ''})`,
			issues
		);
	}
}
