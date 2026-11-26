import { expect, test } from '@playwright/test';

const baseURL = process.env.T13_URL ?? 'http://127.0.0.1:4173';
const longTitle = `https://contoh.go.id/${'JudulResmiTanpaSpasi'.repeat(28)}`;

for (const width of [320, 375, 390, 768, 1024, 1440]) {
	for (const route of ['/publikasi/berita', '/edukasi']) {
		test(`${route} preserves and wraps long headings at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			await page.emulateMedia({ reducedMotion: 'reduce' });
			await page.goto(`${baseURL}${route}`, { waitUntil: 'domcontentloaded' });
			await page.locator('#svelte-announcer').waitFor({ state: 'attached' });
			const heading = page.locator('.internal-page h2').first();
			// Presentation-only stress fixture: never writes canonical JSON or tests API parity.
			await heading.evaluate((element, text) => {
				(element.querySelector('a') ?? element).textContent = text;
			}, longTitle);
			await expect(heading).toHaveText(longTitle);
			const metrics = await heading.evaluate((element) => ({
				scroll: element.scrollWidth,
				width: element.clientWidth,
				right: element.getBoundingClientRect().right,
				viewport: innerWidth
			}));
			expect(metrics.scroll).toBeLessThanOrEqual(metrics.width + 1);
			expect(metrics.right).toBeLessThanOrEqual(metrics.viewport + 1);
			expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
				width
			);
			await page.screenshot({
				path: `docs/architecture/task13-evidence/after-${route.replaceAll('/', '_')}-${width}.png`,
				fullPage: true
			});
			const link = page.locator('.internal-page a').first();
			await link.focus();
			await expect(link).toBeFocused();
			expect(await link.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe(
				'none'
			);
			await page.keyboard.press('Tab');
			expect(await page.evaluate(() => document.activeElement?.tagName)).toMatch(
				/A|BUTTON|SUMMARY|INPUT/
			);
		});
	}
}
