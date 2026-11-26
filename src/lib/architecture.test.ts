import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function walkFiles(dir: string, exts: readonly string[]): string[] {
	const results: string[] = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...walkFiles(fullPath, exts));
		} else if (exts.some((ext) => entry.name.endsWith(ext))) {
			results.push(fullPath);
		}
	}
	return results;
}

describe('Architecture Boundary Rules (M3/M4)', () => {
	it('forbids src/lib/** from importing anything from src/routes/**', () => {
		const libFiles = walkFiles(path.resolve('src/lib'), ['.ts', '.js', '.svelte']).filter(
			(f) => !f.endsWith('.test.ts')
		);
		const violations: string[] = [];

		for (const file of libFiles) {
			const content = fs.readFileSync(file, 'utf8');
			if (/from\s+['"][^'"]*routes\//.test(content)) {
				violations.push(path.relative(process.cwd(), file));
			}
		}

		expect(violations).toEqual([]);
	});

	it('forbids src/routes/** from bypassing RepositoryProvider with direct static*Sync() calls', () => {
		const routeFiles = walkFiles(path.resolve('src/routes'), ['.ts', '.js', '.svelte']).filter(
			(f) => !f.endsWith('.test.ts')
		);
		const violations: string[] = [];

		for (const file of routeFiles) {
			const content = fs.readFileSync(file, 'utf8');
			if (/static\w+Repository\.\w+Sync\s*\(/.test(content)) {
				violations.push(path.relative(process.cwd(), file));
			}
		}

		expect(violations).toEqual([]);
	});
});
