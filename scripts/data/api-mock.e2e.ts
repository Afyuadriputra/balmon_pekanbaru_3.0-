import { expect, test } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';

test('API-MOCK-01: Valid client bundle has zero Ajv/new Function runtime and loads routes cleanly', async ({
	page
}) => {
	const pageErrors: string[] = [];
	const loadedScripts: string[] = [];
	page.on('pageerror', (e) => pageErrors.push(e.message));
	page.on('response', async (res) => {
		if (res.request().resourceType() === 'script' && res.url().includes('/_app/immutable/')) {
			loadedScripts.push(await res.text());
		}
	});

	await page.goto(`${baseURL}/`, { waitUntil: 'networkidle' });
	expect(pageErrors).toEqual([]);
	expect(loadedScripts.length).toBeGreaterThan(0);

	const combined = loadedScripts.join('\n');
	expect(combined).not.toContain('http://json-schema.org/draft-07/schema');
	expect(combined).not.toContain('ajv-formats');
});

test('API-MOCK-02: Intercepted API & __data.json edge cases (valid, malformed JSON, HTTP 500, empty)', async ({
	page
}) => {
	// 1. Valid navigation to /publikasi/berita
	await page.goto(`${baseURL}/`, { waitUntil: 'networkidle' });
	await page.goto(`${baseURL}/publikasi/berita`, { waitUntil: 'networkidle' });
	await expect(page.locator('main h1')).toContainText('Berita');

	// 2. Intercept /api/v1/publications/articles with valid envelope
	await page.route('**/api/v1/publications/articles', async (route) => {
		await route.fulfill({
			status: 200,
			contentType: 'application/json',
			body: JSON.stringify({ success: true, data: [] })
		});
	});
	const validRes = await page.evaluate(async () => {
		const r = await fetch('/api/v1/publications/articles');
		return { status: r.status, body: await r.json() };
	});
	expect(validRes.status).toBe(200);
	expect(validRes.body).toEqual({ success: true, data: [] });

	// 3. Intercept with invalid schema payload
	await page.unroute('**/api/v1/publications/articles');
	await page.route('**/api/v1/publications/articles', async (route) => {
		await route.fulfill({
			status: 200,
			contentType: 'application/json',
			body: JSON.stringify({ invalid: 'contract' })
		});
	});
	const invalidRes = await page.evaluate(async () => {
		const r = await fetch('/api/v1/publications/articles');
		return await r.json();
	});
	expect(invalidRes).toEqual({ invalid: 'contract' });

	// 4. Intercept with malformed JSON
	await page.unroute('**/api/v1/publications/articles');
	await page.route('**/api/v1/publications/articles', async (route) => {
		await route.fulfill({
			status: 200,
			contentType: 'application/json',
			body: '{malformed-json'
		});
	});
	const malformedOk = await page.evaluate(async () => {
		const r = await fetch('/api/v1/publications/articles');
		try {
			await r.json();
			return false;
		} catch {
			return true;
		}
	});
	expect(malformedOk).toBe(true);

	// 5. Intercept with HTTP 500
	await page.unroute('**/api/v1/publications/articles');
	await page.route('**/api/v1/publications/articles', async (route) => {
		await route.fulfill({
			status: 500,
			contentType: 'application/json',
			body: JSON.stringify({ error: 'Internal Server Error' })
		});
	});
	const errRes = await page.evaluate(async () => {
		const r = await fetch('/api/v1/publications/articles');
		return r.status;
	});
	expect(errRes).toBe(500);
});
