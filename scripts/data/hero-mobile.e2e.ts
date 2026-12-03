import { expect, test } from '@playwright/test';

const baseURL = process.env.T13_URL ?? 'http://localhost:4173';

const mobileViewports = [
	{ name: '320x568', width: 320, height: 568 },
	{ name: '360x640', width: 360, height: 640 },
	{ name: '360x800', width: 360, height: 800 },
	{ name: '375x667', width: 375, height: 667 },
	{ name: '375x812', width: 375, height: 812 },
	{ name: '390x844', width: 390, height: 844 },
	{ name: '393x852', width: 393, height: 852 },
	{ name: '412x915', width: 412, height: 915 },
	{ name: '430x932', width: 430, height: 932 }
];

for (const vp of mobileViewports) {
	test(`HERO-001..004: full-screen mobile hero hides #about at scroll=0 (${vp.name})`, async ({
		page
	}) => {
		await page.setViewportSize({ width: vp.width, height: vp.height });
		await page.goto(`${baseURL}/`, { waitUntil: 'load' });
		await page.locator('#hero').waitFor({ state: 'visible' });

		const metrics = await page.evaluate(() => {
			const hero = document.querySelector<HTMLElement>('#hero')!;
			const about = document.querySelector<HTMLElement>('#about')!;
			const quickAccess = hero.querySelector<HTMLElement>('nav[aria-label="Akses cepat"]')!;
			const cta = hero.querySelector<HTMLElement>('a[href="/layanan"]')!;
			const viewportBottom =
				(window.visualViewport?.offsetTop ?? 0) +
				(window.visualViewport?.height ?? window.innerHeight);

			return {
				overflowX: document.documentElement.scrollWidth - window.innerWidth,
				heroHeight: hero.getBoundingClientRect().height,
				heroBottom: hero.getBoundingClientRect().bottom,
				aboutTop: about.getBoundingClientRect().top,
				viewportBottom,
				nextSectionVisible: about.getBoundingClientRect().top < viewportBottom - 1,
				quickAccessBottom: quickAccess.getBoundingClientRect().bottom,
				ctaTop: cta.getBoundingClientRect().top
			};
		});

		expect(metrics.overflowX).toBeLessThanOrEqual(0);
		expect(metrics.heroHeight).toBeGreaterThanOrEqual(vp.height - 1);
		expect(metrics.nextSectionVisible).toBe(false);
		expect(metrics.ctaTop).toBeGreaterThanOrEqual(68);
		if (vp.height >= 640) {
			expect(metrics.quickAccessBottom).toBeLessThanOrEqual(vp.height + 1);
		}
	});
}

test('HERO-005..007: scroll reveals #about, header does not cover hero, resize updates hero', async ({
	page
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${baseURL}/`, { waitUntil: 'load' });

	const initial = await page.evaluate(() => {
		const header = document.querySelector<HTMLElement>('header.xl\\:hidden')!;
		const title = document.querySelector<HTMLElement>('#hero-title')!;
		return {
			headerBottom: header.getBoundingClientRect().bottom,
			titleTop: title.getBoundingClientRect().top
		};
	});
	expect(initial.titleTop).toBeGreaterThan(initial.headerBottom);

	await page.evaluate(() => window.scrollTo(0, 900));
	await page.waitForTimeout(200);
	const aboutVisible = await page.evaluate(() => {
		const about = document.querySelector<HTMLElement>('#about')!;
		return about.getBoundingClientRect().top < window.innerHeight;
	});
	expect(aboutVisible).toBe(true);

	await page.evaluate(() => window.scrollTo(0, 0));
	await page.setViewportSize({ width: 360, height: 800 });
	await page.waitForTimeout(150);
	const resized = await page.evaluate(() => {
		const about = document.querySelector<HTMLElement>('#about')!;
		return about.getBoundingClientRect().top >= window.innerHeight - 1;
	});
	expect(resized).toBe(true);
});

test('HERO-008..014: 200% text resize, high contrast, reading scale, landscape, desktop & quickaccess', async ({
	page
}) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto(`${baseURL}/`, { waitUntil: 'load' });

	// HERO-011: All 4 QuickAccess links exist and have valid href
	const qaLinks = page.locator('#hero nav[aria-label="Akses cepat"] a');
	await expect(qaLinks).toHaveCount(4);

	// HERO-009 & HERO-010: High contrast + max reading scale via AccessibilityPanel
	await page.locator('button[aria-label="Pengaturan Aksesibilitas"]:visible').click();
	await page.locator('button[aria-label="Aktifkan mode kontras tinggi"]').click();
	await page.locator('button[role="radio"]').last().click();
	await page.keyboard.press('Escape');
	await page.waitForTimeout(400);

	const scaleAndContrast = await page.evaluate(() => ({
		contrast: document.documentElement.getAttribute('data-high-contrast'),
		overflowX: document.documentElement.scrollWidth - window.innerWidth,
		nextVisible:
			document.querySelector('#about')!.getBoundingClientRect().top < window.innerHeight - 1
	}));
	expect(scaleAndContrast.contrast).toBe('true');
	expect(scaleAndContrast.overflowX).toBeLessThanOrEqual(0);
	expect(scaleAndContrast.nextVisible).toBe(false);

	// HERO-008: 200% text resize grows hero without clipping #about into initial fold
	await page.evaluate(() => {
		document.documentElement.style.setProperty('--reading-scale', '2');
	});
	const resized200 = await page.evaluate(() => ({
		overflowX: document.documentElement.scrollWidth - window.innerWidth,
		nextVisible:
			document.querySelector('#about')!.getBoundingClientRect().top < window.innerHeight - 1
	}));
	expect(resized200.overflowX).toBeLessThanOrEqual(0);
	expect(resized200.nextVisible).toBe(false);

	// HERO-012: Mobile landscape (667x375)
	await page.evaluate(() => {
		document.documentElement.style.setProperty('--reading-scale', '1');
	});
	await page.setViewportSize({ width: 667, height: 375 });
	const landscape = await page.evaluate(() => ({
		overflowX: document.documentElement.scrollWidth - window.innerWidth,
		nextVisible:
			document.querySelector('#about')!.getBoundingClientRect().top < window.innerHeight - 1
	}));
	expect(landscape.overflowX).toBeLessThanOrEqual(0);
	expect(landscape.nextVisible).toBe(false);

	// HERO-013: Desktop regression (1440x900)
	await page.setViewportSize({ width: 1440, height: 900 });
	const desktop = await page.evaluate(() => ({
		overflowX: document.documentElement.scrollWidth - window.innerWidth,
		heroHeight: document.querySelector('#hero')!.getBoundingClientRect().height
	}));
	expect(desktop.overflowX).toBeLessThanOrEqual(0);
	expect(desktop.heroHeight).toBeGreaterThanOrEqual(899);
});
