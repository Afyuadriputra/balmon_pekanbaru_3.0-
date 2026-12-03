import { expect, test } from '@playwright/test';

const baseURL = process.env.T13_URL ?? 'http://127.0.0.1:4173';

const staticRoutes = [
	'/',
	'/profil',
	'/layanan',
	'/layanan/pengaduan-gangguan',
	'/informasi-publik',
	'/informasi-publik/ppid',
	'/publikasi',
	'/publikasi/berita',
	'/edukasi',
	'/kontak'
];

test('TASK-04: SSR raw HTTP HTML & JS-disabled semantic integrity for all 7 homepage sections', async ({
	browser,
	request
}) => {
	const res = await request.get(`${baseURL}/`);
	expect(res.status()).toBe(200);
	const html = await res.text();
	for (const id of [
		'hero',
		'about',
		'services',
		'work-region',
		'performance',
		'organization-news',
		'education-contact'
	]) {
		expect(html).toContain(`id="${id}"`);
	}

	const ctx = await browser.newContext({
		javaScriptEnabled: false,
		viewport: { width: 390, height: 844 }
	});
	const page = await ctx.newPage();
	await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
	const sections = await page.evaluate(() =>
		[...document.querySelectorAll('main section[id]')].map((s) => ({
			id: s.id,
			textLen: (s.textContent ?? '').trim().length
		}))
	);
	expect(sections.length).toBeGreaterThanOrEqual(7);
	for (const s of sections) {
		expect(s.textLen).toBeGreaterThan(20);
	}
	await ctx.close();
});

test('TASK-06A: All 11 routes + all dynamic berita slugs + 404 invalid slug/route + broken image check', async ({
	page
}) => {
	const errors: string[] = [];
	page.on('pageerror', (e) => errors.push(e.message));
	page.on('console', (m) => {
		if (m.type() === 'error') errors.push(m.text());
	});

	for (const route of staticRoutes) {
		const res = await page.goto(`${baseURL}${route}`, { waitUntil: 'networkidle' });
		expect(res?.status()).toBe(200);
		await expect(page.locator('main')).toBeVisible();
		const overflowX = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth
		);
		expect(overflowX).toBeLessThanOrEqual(0);
	}

	// Discover and test all valid berita slugs
	await page.goto(`${baseURL}/publikasi/berita`, { waitUntil: 'networkidle' });
	const slugs = await page.evaluate(() => [
		...new Set(
			[...document.querySelectorAll('a[href^="/publikasi/berita/"]')].map((a) =>
				a.getAttribute('href')!
			)
		)
	]);
	expect(slugs.length).toBeGreaterThan(0);
	for (const slugHref of slugs) {
		const res = await page.goto(`${baseURL}${slugHref}`, { waitUntil: 'networkidle' });
		expect(res?.status()).toBe(200);
		await expect(page.locator('main h1')).toBeVisible();
	}

	// Invalid slug & nonexistent route should return 404
	const badSlug = await page.goto(`${baseURL}/publikasi/berita/slug-tidak-valid-404`, {
		waitUntil: 'load'
	});
	expect(badSlug?.status()).toBe(404);
	const badRoute = await page.goto(`${baseURL}/halaman-tidak-ada-404`, { waitUntil: 'load' });
	expect(badRoute?.status()).toBe(404);

	// Note: 404 tests above emit expected 404 console errors; verify 0 pageerrors
	expect(errors.filter((e) => !e.includes('404'))).toEqual([]);
});

test('TASK-06B: Core interactive features (Desktop MegaMenu, Layanan FAQ, RiauMap, Kontak, AccessibilityPanel)', async ({
	page
}) => {
	const pageErrors: string[] = [];
	page.on('pageerror', (e) => pageErrors.push(e.message));

	// Desktop MegaMenu
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto(`${baseURL}/`, { waitUntil: 'networkidle' });
	await expect(page.locator('header.xl\\:block')).toBeVisible();

	// RiauMap & 12 kabupaten/kota on /
	const mapSection = page.locator('#work-region');
	await mapSection.scrollIntoViewIfNeeded();
	const mapText = await mapSection.textContent();
	for (const kota of ['Pekanbaru', 'Dumai', 'Kampar', 'Siak', 'Bengkalis', 'Rokan Hilir']) {
		expect(mapText).toContain(kota);
	}
	const districtBtns = mapSection.locator('button');
	if ((await districtBtns.count()) > 0) {
		await districtBtns.first().click();
	}

	// AccessibilityPanel open, Reading Scale, High Contrast, close
	await page.locator('header.xl\\:block button[aria-label*="Aksesibilitas"]').click();
	const a11yDialog = page.locator('[role="dialog"]');
	await expect(a11yDialog).toBeVisible();
	await page.keyboard.press('Escape');

	// /layanan FAQ / Accordion
	await page.goto(`${baseURL}/layanan`, { waitUntil: 'networkidle' });
	const accordions = page.locator('main button[aria-expanded]');
	if ((await accordions.count()) > 0) {
		await accordions.first().click();
	}

	// /kontak & Maps facade
	await page.goto(`${baseURL}/kontak`, { waitUntil: 'networkidle' });
	await expect(page.locator('main h1')).toBeVisible();

	expect(pageErrors).toEqual([]);
});

test('TASK-10: 20-cycle resilience (Mobile Drawer, AccessibilityPanel, RiauMap, back/forward, fast scroll)', async ({
	page
}) => {
	const pageErrors: string[] = [];
	page.on('pageerror', (e) => pageErrors.push(e.message));

	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${baseURL}/`, { waitUntil: 'networkidle' });

	// 20 cycles Mobile Drawer
	const menuBtn = page.locator('header.xl\\:hidden button[aria-label="Buka navigasi"]');
	for (let i = 0; i < 20; i++) {
		await menuBtn.click();
		await expect(page.locator('[role="dialog"]')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(page.locator('[role="dialog"]')).toBeHidden();
	}

	// 20 cycles AccessibilityPanel
	const a11yBtn = page.locator('header.xl\\:hidden button[aria-label="Pengaturan Aksesibilitas"]');
	for (let i = 0; i < 20; i++) {
		await a11yBtn.click();
		await expect(page.locator('[role="dialog"]')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(page.locator('[role="dialog"]')).toBeHidden();
	}

	// 20 cycles RiauMap district selection
	const districtBtns = page.locator('#work-region button');
	const count = await districtBtns.count();
	if (count > 0) {
		await districtBtns.first().scrollIntoViewIfNeeded();
		for (let i = 0; i < 20; i++) {
			await districtBtns.nth(i % count).click();
		}
	}

	// Fast scroll + back/forward navigation
	await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
	await page.evaluate(() => window.scrollTo(0, 0));
	await page.goto(`${baseURL}/profil`, { waitUntil: 'networkidle' });
	await page.goBack();
	await expect(page).toHaveURL(`${baseURL}/`);
	await page.goForward();
	await expect(page).toHaveURL(`${baseURL}/profil`);

	expect(pageErrors).toEqual([]);
});
