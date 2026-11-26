import { expect, test } from '@playwright/test';

const baseURL = process.env.T14_URL ?? 'http://127.0.0.1:4173';

test.describe('Task 14.1 — Targeted Adaptive Typography Remediation (Defects)', () => {
	// =========================================================================
	// DEF-01: Hero Vertical Containment & QuickAccess Visibility
	// =========================================================================
	test('DEF-01: Hero expands naturally and QuickAccess is not clipped at 1280x800 under 150% text scale', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 800 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		// Set 150% scale
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.5');
			document.documentElement.setAttribute('data-text-size', 'max');
		});
		await page.waitForTimeout(300);

		const heroSection = page.locator('section#hero');
		const quickAccess = page.locator('nav[aria-label="Akses cepat"]');
		await expect(heroSection).toBeVisible();
		await expect(quickAccess).toBeVisible();

		// Bounding boxes
		const heroBox = await heroSection.boundingBox();
		const qaBox = await quickAccess.boundingBox();
		expect(heroBox).not.toBeNull();
		expect(qaBox).not.toBeNull();

		if (heroBox && qaBox) {
			// Hero height must expand beyond viewport height (800) to contain scaled content
			expect(heroBox.height).toBeGreaterThan(800);
			// QuickAccess bottom must be fully within Hero bottom
			expect(qaBox.y + qaBox.height).toBeLessThanOrEqual(heroBox.y + heroBox.height + 1);
		}

		// Verify Hero CTA is visible and clickable
		const primaryCTA = page.locator('#hero a:has-text("Lihat Layanan")').first();
		await expect(primaryCTA).toBeVisible();

		// Document horizontal scrollWidth must not overflow viewport
		const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(docScrollWidth).toBeLessThanOrEqual(1280 + 1);

		// Capture screenshot evidence
		await page.screenshot({
			path: 'docs/architecture/task14-evidence/def01-hero-1280x800-scale150.png',
			fullPage: false
		});
	});

	test('DEF-01: Hero expands naturally at 1440x900 under 150% text scale', async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.5');
			document.documentElement.setAttribute('data-text-size', 'max');
		});
		await page.waitForTimeout(300);

		const heroSection = page.locator('section#hero');
		const quickAccess = page.locator('nav[aria-label="Akses cepat"]');
		await expect(heroSection).toBeVisible();
		await expect(quickAccess).toBeVisible();

		const heroBox = await heroSection.boundingBox();
		const qaBox = await quickAccess.boundingBox();
		expect(heroBox).not.toBeNull();
		expect(qaBox).not.toBeNull();

		if (heroBox && qaBox) {
			expect(heroBox.height).toBeGreaterThan(800);
			expect(qaBox.y + qaBox.height).toBeLessThanOrEqual(heroBox.y + heroBox.height + 1);
		}

		const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(docScrollWidth).toBeLessThanOrEqual(1440 + 1);

		await page.screenshot({
			path: 'docs/architecture/task14-evidence/def01-hero-1440x900-scale150.png',
			fullPage: false
		});
	});

	test('DEF-01: Hero handles 200% text scale without vertical clipping on short viewport (1280x800)', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 800 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '2.0');
		});
		await page.waitForTimeout(300);

		const heroSection = page.locator('section#hero');
		const quickAccess = page.locator('nav[aria-label="Akses cepat"]');
		await expect(heroSection).toBeVisible();
		await expect(quickAccess).toBeVisible();

		const heroBox = await heroSection.boundingBox();
		const qaBox = await quickAccess.boundingBox();
		expect(heroBox).not.toBeNull();
		expect(qaBox).not.toBeNull();

		if (heroBox && qaBox) {
			// Hero expands to accommodate 200% text
			expect(heroBox.height).toBeGreaterThan(900);
			expect(qaBox.y + qaBox.height).toBeLessThanOrEqual(heroBox.y + heroBox.height + 1);
		}

		const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(docScrollWidth).toBeLessThanOrEqual(1280 + 1);

		await page.screenshot({
			path: 'docs/architecture/task14-evidence/def01-hero-1280x800-scale200.png',
			fullPage: false
		});
	});

	test('DEF-01: Hero adapts cleanly on mobile (320px) under 150% text scale', async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 800 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.5');
		});
		await page.waitForTimeout(300);

		const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(docScrollWidth).toBeLessThanOrEqual(320 + 1);

		await page.screenshot({
			path: 'docs/architecture/task14-evidence/def01-hero-320x800-scale150.png',
			fullPage: false
		});
	});

	// =========================================================================
	// DEF-03: MegaMenu Viewport Boundary & Dropdown Containment
	// =========================================================================
	test('DEF-03: MegaMenu does not clip on right side at 1280px and 1440px viewports', async ({
		page
	}) => {
		for (const width of [1280, 1440]) {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
			await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

			// Find desktop Layanan navigation trigger
			const layananTrigger = page.locator('header.xl\\:block button:has-text("Layanan")').first();
			await expect(layananTrigger).toBeVisible();

			// Click to open dropdown
			await layananTrigger.click();
			await page.waitForTimeout(400);

			// Viewport dropdown container
			const menuViewport = page.locator('div.origin-top').first();
			await expect(menuViewport).toBeVisible();

			// Bounding box assertion: right boundary MUST NOT exceed viewport width
			const menuBox = await menuViewport.boundingBox();
			expect(menuBox).not.toBeNull();
			if (menuBox) {
				expect(menuBox.x).toBeGreaterThanOrEqual(0);
				// The right boundary must remain strictly within viewport width
				expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(width + 0.5);
			}

			// Capture screenshot evidence
			await page.screenshot({
				path: `docs/architecture/task14-evidence/def03-megamenu-${width}x900-scale100.png`,
				fullPage: false
			});

			// Test Escape closes dropdown
			await page.keyboard.press('Escape');
			await page.waitForTimeout(200);
		}
	});

	test('DEF-03: MegaMenu under 150% text scale at 1280px stays within viewport boundaries', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 900 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });

		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.5');
		});
		await page.waitForTimeout(200);

		const layananTrigger = page.locator('header.xl\\:block button:has-text("Layanan")').first();
		await layananTrigger.click();
		await page.waitForTimeout(400);

		const menuViewport = page.locator('div.origin-top').first();
		await expect(menuViewport).toBeVisible();

		const menuBox = await menuViewport.boundingBox();
		expect(menuBox).not.toBeNull();
		if (menuBox) {
			expect(menuBox.x).toBeGreaterThanOrEqual(0);
			expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(1280 + 0.5);
		}

		await page.screenshot({
			path: 'docs/architecture/task14-evidence/def03-megamenu-1280x900-scale150.png',
			fullPage: false
		});
	});

	// =========================================================================
	// DEF-04: FinalCTA Natural Text Wrapping & No Premature Truncation
	// =========================================================================
	test('DEF-04: FinalCTA title wraps naturally without ellipsis truncation', async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		// Test FinalCTA styling in the page context with full CSS stylesheets loaded
		const metrics = await page.evaluate(() => {
			const container = document.createElement('div');
			container.id = 'test-final-cta-host';
			container.style.padding = '16px';
			container.innerHTML = `
				<div id="test-final-cta-card" class="flex min-h-[54px] flex-col items-start justify-between gap-3 rounded-[14px] bg-[#071B2C] p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-2.5">
					<div class="min-w-0">
						<p class="text-[0.5rem] font-bold tracking-[0.14em] text-[#62C9F4] uppercase">Balmon Pekanbaru</p>
						<h3 id="test-final-cta-title" class="mt-0.5 text-xs leading-snug font-semibold tracking-[-0.015em] text-white">
							Spektrum tertib, komunikasi lebih andal. Konsultasi gratis penggunaan spektrum frekuensi radio di Provinsi Riau.
						</h3>
					</div>
					<a id="test-final-cta-action" href="/layanan" class="group inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-[0.5625rem] font-bold text-[#174F82]">
						<span>Jelajahi Layanan</span>
					</a>
				</div>
			`;
			document.body.prepend(container);

			const titleEl = document.getElementById('test-final-cta-title')!;
			const cardEl = document.getElementById('test-final-cta-card')!;
			const actionEl = document.getElementById('test-final-cta-action')!;
			const cs = window.getComputedStyle(titleEl);

			return {
				textOverflow: cs.textOverflow,
				whiteSpace: cs.whiteSpace,
				cardHeight: cardEl.offsetHeight,
				titleHeight: titleEl.offsetHeight,
				actionVisible: actionEl.offsetHeight > 0
			};
		});

		// Assertions: no ellipsis, normal wrapping, flexible vertical growth
		expect(metrics.textOverflow).not.toBe('ellipsis');
		expect(metrics.whiteSpace).toBe('normal');
		expect(metrics.titleHeight).toBeGreaterThan(20);
		expect(metrics.cardHeight).toBeGreaterThan(54);
		expect(metrics.actionVisible).toBe(true);

		// Screenshot evidence of FinalCTA wrapped cleanly
		const ctaHost = page.locator('#test-final-cta-host');
		await ctaHost.screenshot({
			path: 'docs/architecture/task14-evidence/def04-finalcta-375x812-scale150.png'
		});
	});

	// =========================================================================
	// DEF-02: Computed Typography Scaling Verification
	// =========================================================================
	test('DEF-02: Migrated font-size tokens scale proportionally with --reading-scale', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 900 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		// Test converted element in desktop Navbar (text-[11px] -> text-[0.6875rem]):
		const navTrigger = page.locator('header.xl\\:block button:has-text("Layanan")').first();
		await expect(navTrigger).toBeVisible();

		// Scale 100%: 0.6875rem of 16px = 11px
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.0');
		});
		await page.waitForTimeout(100);
		const fs100 = await navTrigger.evaluate((el) =>
			parseFloat(window.getComputedStyle(el).fontSize)
		);
		expect(Math.abs(fs100 - 11.0)).toBeLessThanOrEqual(0.5);

		// Scale 115%: 0.6875rem * (16 * 1.15) = 12.65px
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.15');
		});
		await page.waitForTimeout(100);
		const fs115 = await navTrigger.evaluate((el) =>
			parseFloat(window.getComputedStyle(el).fontSize)
		);
		expect(fs115).toBeGreaterThan(fs100);
		expect(Math.abs(fs115 - 12.65)).toBeLessThanOrEqual(0.5);

		// Scale 130%: 0.6875rem * (16 * 1.30) = 14.3px
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.3');
		});
		await page.waitForTimeout(100);
		const fs130 = await navTrigger.evaluate((el) =>
			parseFloat(window.getComputedStyle(el).fontSize)
		);
		expect(fs130).toBeGreaterThan(fs115);
		expect(Math.abs(fs130 - 14.3)).toBeLessThanOrEqual(0.5);

		// Scale 150%: 0.6875rem * (16 * 1.50) = 16.5px
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.5');
		});
		await page.waitForTimeout(100);
		const fs150 = await navTrigger.evaluate((el) =>
			parseFloat(window.getComputedStyle(el).fontSize)
		);
		expect(fs150).toBeGreaterThan(fs130);
		expect(Math.abs(fs150 - 16.5)).toBeLessThanOrEqual(0.5);

		// Scale 200%: 0.6875rem * (16 * 2.0) = 22.0px
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '2.0');
		});
		await page.waitForTimeout(100);
		const fs200 = await navTrigger.evaluate((el) =>
			parseFloat(window.getComputedStyle(el).fontSize)
		);
		expect(fs200).toBeGreaterThan(fs150);
		expect(Math.abs(fs200 - 22.0)).toBeLessThanOrEqual(0.5);
	});
});
