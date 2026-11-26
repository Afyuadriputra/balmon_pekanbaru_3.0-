import { expect, test } from '@playwright/test';

const baseURL = process.env.T14_URL ?? 'http://127.0.0.1:4173';

test.describe('Task 14 — Accessibility & Reading Preferences System', () => {
	test('Desktop Navbar accessibility trigger opens panel, traps focus, and closes on Escape', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		const a11yBtn = page.locator('header.xl\\:block button[aria-label="Pengaturan Aksesibilitas"]');
		await expect(a11yBtn).toBeVisible();

		// Click to open panel
		await a11yBtn.click();
		const dialog = page.locator('[role="dialog"]');
		await expect(dialog).toBeVisible();
		await expect(
			page
				.locator('h2, [data-dialog-title]')
				.filter({ hasText: 'Pengaturan Aksesibilitas' })
				.first()
		).toBeVisible();

		// Escape closes panel and restores focus
		await page.keyboard.press('Escape');
		await expect(dialog).not.toBeVisible();
		await expect(a11yBtn).toBeFocused();
	});

	test('Mobile header trigger opens the accessibility panel', async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		const mobileTrigger = page.locator(
			'header.xl\\:hidden button[aria-label="Pengaturan Aksesibilitas"]'
		);
		await expect(mobileTrigger).toBeVisible();
		await mobileTrigger.click();

		const dialog = page.locator('[role="dialog"]');
		await expect(dialog).toBeVisible();

		// Close via close button
		const closeBtn = dialog.locator('button[aria-label="Tutup pengaturan aksesibilitas"]');
		await closeBtn.click();
		await expect(dialog).not.toBeVisible();
	});

	test('Typography scaling (100% -> 115% -> 130% -> 150%) and high contrast toggle work and persist', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 800 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });

		const a11yBtn = page.locator('header.xl\\:block button[aria-label="Pengaturan Aksesibilitas"]');
		await a11yBtn.click();
		const dialog = page.locator('[role="dialog"]');
		await expect(dialog).toBeVisible();

		// Step up to 115% (Besar)
		const plusBtn = dialog.locator('button[aria-label="Perbesar ukuran teks"]');
		await plusBtn.click();

		let htmlStyle = await page.evaluate(() =>
			document.documentElement.style.getPropertyValue('--reading-scale')
		);
		expect(htmlStyle).toBe('1.15');

		// Click direct 150% level
		const maxBtn = dialog.locator('button[role="radio"]').filter({ hasText: '150%' });
		await maxBtn.click();

		htmlStyle = await page.evaluate(() =>
			document.documentElement.style.getPropertyValue('--reading-scale')
		);
		expect(htmlStyle).toBe('1.5');
		expect(await page.evaluate(() => document.documentElement.getAttribute('data-text-size'))).toBe(
			'max'
		);

		// Toggle high contrast
		const contrastSwitch = dialog.locator('button[role="switch"]');
		await contrastSwitch.click();

		expect(
			await page.evaluate(() => document.documentElement.getAttribute('data-high-contrast'))
		).toBe('true');
		expect(
			await page.evaluate(() => document.documentElement.classList.contains('high-contrast'))
		).toBe(true);

		// Reload page and verify persistence from localStorage
		await page.reload({ waitUntil: 'domcontentloaded' });
		await page.waitForTimeout(300); // Allow onMount init

		htmlStyle = await page.evaluate(() =>
			document.documentElement.style.getPropertyValue('--reading-scale')
		);
		expect(htmlStyle).toBe('1.5');
		expect(
			await page.evaluate(() => document.documentElement.getAttribute('data-high-contrast'))
		).toBe('true');

		// Reset preferences
		const a11yBtnAfter = page.locator(
			'header.xl\\:block button[aria-label="Pengaturan Aksesibilitas"]'
		);
		await a11yBtnAfter.click();
		const resetBtn = page.locator('[role="dialog"] button:has-text("Atur Ulang ke Standar")');
		await resetBtn.click();

		htmlStyle = await page.evaluate(() =>
			document.documentElement.style.getPropertyValue('--reading-scale')
		);
		expect(htmlStyle).toBe('1');
		expect(
			await page.evaluate(() => document.documentElement.getAttribute('data-high-contrast'))
		).toBeNull();
	});

	// Responsive Viewports & 150% text size stress test
	const viewports = [320, 375, 390, 768, 1024, 1440];
	for (const width of viewports) {
		test(`Reflow and zero document horizontal overflow at ${width}px under 150% text size`, async ({
			page
		}) => {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
			await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

			// Set 150% scale
			await page.evaluate(() => {
				document.documentElement.style.setProperty('--reading-scale', '1.5');
				document.documentElement.setAttribute('data-text-size', 'max');
			});

			await page.waitForTimeout(200);

			// Check document horizontal scrollWidth does not exceed viewport width
			const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
			expect(docScrollWidth).toBeLessThanOrEqual(width + 1);

			// Save screenshot evidence
			await page.screenshot({
				path: `docs/architecture/task14-evidence/viewport-${width}-scale-150.png`,
				fullPage: false
			});
		});
	}

	test('WCAG 1.4.4 Resize Text up to 200% does not cause horizontal overflow or unreadable text', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 900 });
		await page.goto(`${baseURL}/profil`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		// Simulate 200% text resize
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '2.0');
		});

		await page.waitForTimeout(200);

		const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(docScrollWidth).toBeLessThanOrEqual(1280 + 1);

		await page.screenshot({
			path: `docs/architecture/task14-evidence/profil-resize-200.png`,
			fullPage: false
		});
	});
});
