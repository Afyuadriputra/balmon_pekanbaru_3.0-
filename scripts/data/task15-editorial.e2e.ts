import { expect, test } from '@playwright/test';

const baseURL = process.env.T14_URL ?? 'http://127.0.0.1:4173';

test.describe('Task 15 — Selective Formal Editorial Typography Implementation', () => {
	// =========================================================================
	// 1. DETAIL BERITA: Editorial Paragraphs on Mobile and Desktop
	// =========================================================================
	test('Detail Berita applies text-align: justify and text-indent: 1em consistently on mobile (375px) and desktop (1280px)', async ({
		page
	}) => {
		const slugUrl = `${baseURL}/publikasi/berita/mitigasi-gangguan-gnss-keselamatan-penerbangan`;

		for (const width of [375, 768, 1280]) {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(slugUrl, { waitUntil: 'domcontentloaded' });
			await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

			const paragraphs = page.locator('.editorial-copy p');
			const count = await paragraphs.count();
			expect(count).toBeGreaterThan(0);

			for (let i = 0; i < count; i++) {
				const p = paragraphs.nth(i);
				await expect(p).toBeVisible();

				const metrics = await p.evaluate((el) => {
					const cs = window.getComputedStyle(el);
					const fontSize = parseFloat(cs.fontSize);
					const textIndent = parseFloat(cs.textIndent);
					return {
						textAlign: cs.textAlign,
						textAlignLast: cs.textAlignLast,
						fontSize,
						textIndent,
						lineHeight: cs.lineHeight,
						overflowWrap: cs.overflowWrap
					};
				});

				// Must be justified on both mobile and desktop
				expect(metrics.textAlign).toBe('justify');
				expect(metrics.textAlignLast).toBe('left');
				// textIndent must be positive and equal to 1em (~fontSize px)
				expect(metrics.textIndent).toBeGreaterThan(0);
				expect(Math.abs(metrics.textIndent - metrics.fontSize)).toBeLessThanOrEqual(0.6);
			}

			// Document horizontal scrollWidth must not overflow viewport
			const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
			expect(docScrollWidth).toBeLessThanOrEqual(width + 1);

			// Save screenshot evidence
			await page.screenshot({
				path: `docs/architecture/task15-evidence/berita-detail-${width}px.png`,
				fullPage: false
			});
		}
	});

	// =========================================================================
	// 2. EDUKASI: Multi-Paragraph Educational Narrative
	// =========================================================================
	test('Edukasi section paragraphs apply text-align: justify and text-indent: 1em across breakpoints', async ({
		page
	}) => {
		for (const width of [375, 1280]) {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(`${baseURL}/edukasi`, { waitUntil: 'domcontentloaded' });
			await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

			const firstTopicParagraph = page.locator('.editorial-copy p').first();
			await expect(firstTopicParagraph).toBeVisible();

			const metrics = await firstTopicParagraph.evaluate((el) => {
				const cs = window.getComputedStyle(el);
				const fontSize = parseFloat(cs.fontSize);
				const textIndent = parseFloat(cs.textIndent);
				return {
					textAlign: cs.textAlign,
					textAlignLast: cs.textAlignLast,
					fontSize,
					textIndent
				};
			});

			expect(metrics.textAlign).toBe('justify');
			expect(metrics.textAlignLast).toBe('left');
			expect(metrics.textIndent).toBeGreaterThan(0);
			expect(Math.abs(metrics.textIndent - metrics.fontSize)).toBeLessThanOrEqual(0.6);

			const docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
			expect(docScrollWidth).toBeLessThanOrEqual(width + 1);

			await page.screenshot({
				path: `docs/architecture/task15-evidence/edukasi-${width}px.png`,
				fullPage: false
			});
		}
	});

	// =========================================================================
	// 3. PROFIL & HOMEPAGE INTRO PARAGRAPHS: Selective Scoping (Task 15.1)
	// =========================================================================
	test('Profil, About, and WorkRegion single introductory paragraphs strictly preserve left alignment and zero indent', async ({
		page
	}) => {
		for (const width of [375, 1280]) {
			await page.setViewportSize({ width, height: 900 });

			// A. Profil #tentang
			await page.goto(`${baseURL}/profil`, { waitUntil: 'domcontentloaded' });
			await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

			const profileParagraph = page
				.locator('#tentang p')
				.filter({ hasText: 'Unit Pelaksana Teknis' })
				.first();
			await expect(profileParagraph).toBeVisible();

			const profileMetrics = await profileParagraph.evaluate((el) => {
				const cs = window.getComputedStyle(el);
				return {
					textAlign: cs.textAlign,
					textIndent: cs.textIndent
				};
			});

			expect(profileMetrics.textAlign).not.toBe('justify');
			expect(profileMetrics.textIndent).toBe('0px');

			let docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
			expect(docScrollWidth).toBeLessThanOrEqual(width + 1);

			await page.screenshot({
				path: `docs/architecture/task15-evidence/profil-tentang-${width}px.png`,
				fullPage: false
			});

			// B. Beranda About & WorkRegion
			await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
			await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

			const aboutParagraph = page.locator('#about-title ~ p').first();
			await expect(aboutParagraph).toBeVisible();
			const aboutMetrics = await aboutParagraph.evaluate((el) => {
				const cs = window.getComputedStyle(el);
				return { textAlign: cs.textAlign, textIndent: cs.textIndent };
			});
			expect(aboutMetrics.textAlign).not.toBe('justify');
			expect(aboutMetrics.textIndent).toBe('0px');

			const workRegionParagraph = page.locator('#work-region-title ~ p').first();
			await expect(workRegionParagraph).toBeVisible();
			const workRegionMetrics = await workRegionParagraph.evaluate((el) => {
				const cs = window.getComputedStyle(el);
				return { textAlign: cs.textAlign, textIndent: cs.textIndent };
			});
			expect(workRegionMetrics.textAlign).not.toBe('justify');
			expect(workRegionMetrics.textIndent).toBe('0px');

			docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
			expect(docScrollWidth).toBeLessThanOrEqual(width + 1);
		}
	});

	// =========================================================================
	// 4. NON-EDITORIAL COPY PROTECTION: Microcopy, Cards, Buttons, and Lists remain untouched
	// =========================================================================
	test('UI microcopy, buttons, card descriptions, and lists strictly preserve left alignment and zero indent', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1280, height: 900 });
		await page.goto(`${baseURL}/`, { waitUntil: 'domcontentloaded' });
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		// Hero description
		const heroDesc = page.locator('#hero p').filter({ hasText: 'Menjaga spektrum' }).first();
		const heroMetrics = await heroDesc.evaluate((el) => {
			const cs = window.getComputedStyle(el);
			return { textAlign: cs.textAlign, textIndent: cs.textIndent };
		});
		expect(heroMetrics.textAlign).not.toBe('justify');
		expect(heroMetrics.textIndent).toBe('0px');

		// Service Card in /layanan
		await page.goto(`${baseURL}/layanan`, { waitUntil: 'domcontentloaded' });
		const serviceSummary = page.locator('article p').first();
		const svcMetrics = await serviceSummary.evaluate((el) => {
			const cs = window.getComputedStyle(el);
			return { textAlign: cs.textAlign, textIndent: cs.textIndent };
		});
		expect(svcMetrics.textAlign).not.toBe('justify');
		expect(svcMetrics.textIndent).toBe('0px');

		// Contact address in /kontak
		await page.goto(`${baseURL}/kontak`, { waitUntil: 'domcontentloaded' });
		const contactP = page.locator('main p, .page-width p').first();
		const contactMetrics = await contactP.evaluate((el) => {
			const cs = window.getComputedStyle(el);
			return { textAlign: cs.textAlign, textIndent: cs.textIndent };
		});
		expect(contactMetrics.textAlign).not.toBe('justify');
		expect(contactMetrics.textIndent).toBe('0px');
	});

	// =========================================================================
	// 5. TEXT SCALING COMPATIBILITY: Task 14 & 14.1 reading-scale 150% and 200%
	// =========================================================================
	test('Text scaling to 150% and 200% on justified narrative scales textIndent proportionally without horizontal overflow', async ({
		page
	}) => {
		await page.setViewportSize({ width: 375, height: 900 });
		await page.goto(`${baseURL}/publikasi/berita/mitigasi-gangguan-gnss-keselamatan-penerbangan`, {
			waitUntil: 'domcontentloaded'
		});
		await page.locator('#svelte-announcer').waitFor({ state: 'attached' });

		// Scale 150%
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '1.5');
			document.documentElement.setAttribute('data-text-size', 'max');
		});
		await page.waitForTimeout(200);

		const p150 = page.locator('.editorial-copy p').first();
		const metrics150 = await p150.evaluate((el) => {
			const cs = window.getComputedStyle(el);
			return {
				fontSize: parseFloat(cs.fontSize),
				textIndent: parseFloat(cs.textIndent),
				textAlign: cs.textAlign
			};
		});

		expect(metrics150.textAlign).toBe('justify');
		// At 150%, 1em should equal 16px * 1.5 = ~24px
		expect(metrics150.textIndent).toBeGreaterThan(20);
		expect(Math.abs(metrics150.textIndent - metrics150.fontSize)).toBeLessThanOrEqual(0.6);

		let docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(docScrollWidth).toBeLessThanOrEqual(375 + 1);

		await page.screenshot({
			path: 'docs/architecture/task15-evidence/berita-scale-150-mobile-375px.png',
			fullPage: false
		});

		// Scale 200%
		await page.evaluate(() => {
			document.documentElement.style.setProperty('--reading-scale', '2.0');
		});
		await page.waitForTimeout(200);

		const metrics200 = await p150.evaluate((el) => {
			const cs = window.getComputedStyle(el);
			return {
				fontSize: parseFloat(cs.fontSize),
				textIndent: parseFloat(cs.textIndent),
				textAlign: cs.textAlign
			};
		});

		expect(metrics200.textAlign).toBe('justify');
		// At 200%, 1em should equal 16px * 2.0 = ~32px
		expect(metrics200.textIndent).toBeGreaterThan(30);
		expect(Math.abs(metrics200.textIndent - metrics200.fontSize)).toBeLessThanOrEqual(0.6);

		docScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(docScrollWidth).toBeLessThanOrEqual(375 + 1);

		await page.screenshot({
			path: 'docs/architecture/task15-evidence/berita-scale-200-mobile-375px.png',
			fullPage: false
		});
	});
});
