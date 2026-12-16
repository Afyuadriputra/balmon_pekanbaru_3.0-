import { expect, test } from '@playwright/test';

const SURVEY_URL = 'https://forms.gle/W1W1y2ZeedUiJ5gN9';

test.describe('M4-R2 Adaptive Feedback Button & Survey Introduction Dialog', () => {
	test('desktop flow: hidden on hero, visible after scroll, opens dialog, Escape restores focus, footer trigger shares single dialog', async ({
		page
	}) => {
		const errors: string[] = [];
		page.on('pageerror', (e) => errors.push(e.message));

		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto('/', { waitUntil: 'networkidle' });

		const floatingTrigger = page.getByRole('button', {
			name: 'Beri masukan — Survei evaluasi website'
		});
		await expect(floatingTrigger).toHaveCount(0);

		// Scroll past hero
		await page.evaluate(() => window.scrollTo(0, 1200));
		await expect(floatingTrigger).toBeVisible();
		const box = await floatingTrigger.boundingBox();
		expect(box).not.toBeNull();
		expect(box!.height).toBeGreaterThanOrEqual(44);

		// Open dialog via floating trigger
		await floatingTrigger.click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await expect(dialog).toHaveCount(1);
		await expect(dialog.getByText('Pendapat Anda Berarti')).toBeVisible();

		const startLink = dialog.getByRole('link', { name: /Mulai Survei/ });
		await expect(startLink).toHaveAttribute('href', SURVEY_URL);
		await expect(startLink).toHaveAttribute('target', '_blank');
		await expect(startLink).toHaveAttribute('rel', 'noopener noreferrer');

		// Escape closes dialog and restores focus to trigger
		await page.keyboard.press('Escape');
		await expect(dialog).toHaveCount(0);
		await expect(floatingTrigger).toBeFocused();

		// Scroll to footer: floating CTA hides, footer trigger opens same dialog
		await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
		await expect(floatingTrigger).toHaveCount(0);

		const footerTrigger = page.locator('footer').getByRole('button', {
			name: 'Survei Evaluasi Website'
		});
		await expect(footerTrigger).toBeVisible();
		await footerTrigger.click();
		await expect(dialog).toBeVisible();

		await dialog.getByRole('button', { name: 'Nanti Saja' }).click();
		await expect(dialog).toHaveCount(0);
		await expect(footerTrigger).toBeFocused();
		expect(errors).toEqual([]);
	});

	test('mobile compact button & responsive bottom sheet without overflow', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto('/kontak', { waitUntil: 'networkidle' });

		const floatingTrigger = page.getByRole('button', {
			name: 'Beri masukan — Survei evaluasi website'
		});
		await expect(floatingTrigger).toBeVisible();
		const box = await floatingTrigger.boundingBox();
		expect(box).not.toBeNull();
		expect(box!.width).toBeGreaterThanOrEqual(44);
		expect(box!.width).toBeLessThanOrEqual(52);
		expect(box!.height).toBeGreaterThanOrEqual(44);
		expect(box!.height).toBeLessThanOrEqual(52);

		await floatingTrigger.click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		const dialogBox = await dialog.boundingBox();
		expect(dialogBox).not.toBeNull();
		// Bottom sheet anchored near bottom of 844px viewport
		expect(dialogBox!.y + dialogBox!.height).toBeGreaterThanOrEqual(820);

		const overflowX = await page.evaluate(
			() => document.documentElement.scrollWidth > window.innerWidth
		);
		expect(overflowX).toBe(false);
	});
});
