import { chromium } from 'playwright';

const BASE_URL = 'http://127.0.0.1:4173';

async function runTransitionTests() {
	console.log('====================================================');
	console.log('GSAP SPECTRAL TRANSITION STRESS & PERFORMANCE TEST');
	console.log('====================================================\n');

	const browser = await chromium.launch({ headless: true });
	const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
	const page = await context.newPage();

	const errors = [];
	page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

	try {
		// 1. Initial Load (Deferred Overlay Verification)
		console.log('1. Testing Initial Page Load (Deferred Overlay)...');
		await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

		const initialCount = await page.locator('#transition-curtain').count();
		console.log(`   Initial #transition-curtain count: ${initialCount} (Expected: 0 - deferred)`);
		if (initialCount !== 0) {
			throw new Error(`Expected deferred #transition-curtain on initial load, got ${initialCount}`);
		}

		// 2. Normal Route Navigation Sequence (mounts overlay on first interaction)
		console.log('\n2. Testing Normal Route Navigation Sequence...');
		const routesToTest = [
			{ from: '/', to: '/profil', selector: 'a[href="/profil"]' },
			{ from: '/profil', to: '/layanan', selector: 'a[href="/layanan"]' },
			{ from: '/layanan', to: '/publikasi', selector: 'a[href="/publikasi"]' },
			{ from: '/publikasi', to: '/publikasi/berita', selector: 'a[href="/publikasi/berita"]' },
			{ from: '/publikasi/berita', to: '/kontak', selector: 'a[href="/kontak"]' },
			{ from: '/kontak', to: '/', selector: 'a[href="/"]' }
		];

		for (const nav of routesToTest) {
			process.stdout.write(`   Navigating ${nav.from} -> ${nav.to}... `);
			const start = Date.now();
			await page.locator(nav.selector).first().click();
			await page.waitForURL(`**${nav.to}`);

			await page.waitForFunction(
				() => {
					const el = document.querySelector('#transition-curtain');
					if (!el) return true;
					const cs = window.getComputedStyle(el);
					return cs.opacity === '0' && cs.pointerEvents === 'none';
				},
				{ timeout: 4000 }
			);

			const duration = Date.now() - start;
			console.log(`PASS (${duration}ms)`);
		}

		// 3. Bypass Policy: Hash Anchors
		console.log('\n3. Testing Transition Bypass Policy (Hash Anchor)...');
		await page.goto(`${BASE_URL}/profil`, { waitUntil: 'networkidle' });
		await page.evaluate(() => {
			window.location.hash = 'visi-misi';
		});
		await page.waitForTimeout(250);
		const hashOk = await page.evaluate(() => {
			const el = document.querySelector('#transition-curtain');
			return !el || window.getComputedStyle(el).opacity === '0';
		});
		if (!hashOk) throw new Error('Curtain activated on hash anchor!');
		console.log('   PASS! Curtain remained bypassed on hash anchor.');

		// 4. Stress Test: 20 Consecutive Rapid Navigations
		console.log('\n4. Stress Test: 20 Consecutive Rapid Navigations...');
		let rapidFailures = 0;
		for (let i = 1; i <= 20; i++) {
			const target = i % 2 === 0 ? '/profil' : '/layanan';
			const start = Date.now();
			const link = page.locator(`a[href="${target}"]`).first();
			if ((await link.count()) > 0) {
				await link.click({ timeout: 3000 }).catch(() => {
					rapidFailures++;
				});
			}

			await page
				.waitForFunction(
					() => {
						const el = document.querySelector('#transition-curtain');
						if (!el) return true;
						const cs = window.getComputedStyle(el);
						return cs.pointerEvents === 'none';
					},
					{ timeout: 4500 }
				)
				.catch(() => {
					rapidFailures++;
				});

			if (i === 1 || i === 10 || i === 20) {
				console.log(`   Cycle ${i}/20 -> ${target} OK (${Date.now() - start}ms)`);
			}
		}
		if (rapidFailures > 0) {
			throw new Error(`Rapid navigation failed in ${rapidFailures} cycles!`);
		}
		console.log('   Rapid navigation stress result: 20/20 passed.');

		// 5. Browser Back & Forward Navigation
		console.log('\n5. Testing Browser Back & Forward Navigation...');
		await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
		await page.locator('a[href="/profil"]').first().click();
		await page.waitForURL('**/profil');
		await page.waitForTimeout(400);

		await page.goBack();
		await page.waitForURL(`${BASE_URL}/`);
		await page.waitForTimeout(400);

		await page.goForward();
		await page.waitForURL('**/profil');
		await page.waitForTimeout(400);
		console.log('   PASS! Back & Forward navigation clean.');

		// 6. Keyboard Navigation Test
		console.log('\n6. Testing First Keyboard Navigation...');
		const kbContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
		const kbPage = await kbContext.newPage();
		await kbPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
		await kbPage.locator('a[href="/profil"]').first().focus();
		await kbPage.keyboard.press('Enter');
		await kbPage.waitForURL('**/profil');
		await kbContext.close();
		console.log('   PASS! Keyboard navigation clean.');

		// 7. Reduced Motion Bypass Verification
		console.log('\n7. Testing WCAG Reduced Motion Bypass...');
		await context.close();
		const reducedContext = await browser.newContext({ reducedMotion: 'reduce' });
		const reducedPage = await reducedContext.newPage();
		await reducedPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
		await reducedPage.locator('a[href="/profil"]').first().click();
		await reducedPage.waitForURL('**/profil');
		const reducedOk = await reducedPage.evaluate(() => {
			const el = document.querySelector('#transition-curtain');
			return !el || window.getComputedStyle(el).opacity === '0';
		});
		if (!reducedOk) throw new Error('Curtain visible during reduced motion!');
		await reducedContext.close();
		console.log('   PASS! Curtain animation bypassed under reduced motion.');

		// 8. Failed Dynamic Import Resilience
		console.log('\n8. Testing Failed Dynamic Import Resilience...');
		const failContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
		const failPage = await failContext.newPage();
		await failPage.route('**/*PageTransitionOverlay*', (route) => route.abort());
		await failPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
		await failPage.locator('a[href="/profil"]').first().click();
		await failPage.waitForURL('**/profil');
		await failContext.close();
		console.log('   PASS! Navigation succeeded even when overlay chunk failed.');

		if (errors.length > 0) {
			throw new Error(`Page errors observed: ${errors.join('; ')}`);
		}

		console.log('\n====================================================');
		console.log('ALL TRANSITION & NAVIGATION TESTS PASSED SUCCESSFULLY!');
		console.log('====================================================');
	} finally {
		await browser.close();
	}
}

runTransitionTests().catch((err) => {
	console.error('\nTEST SUITE FAILED:', err);
	process.exit(1);
});
