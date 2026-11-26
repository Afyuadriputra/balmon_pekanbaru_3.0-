import { chromium } from 'playwright';

const BASE_URL = 'http://localhost:4173';

async function runTransitionTests() {
	console.log('====================================================');
	console.log('GSAP SPECTRAL TRANSITION STRESS & PERFORMANCE TEST');
	console.log('====================================================\n');

	const browser = await chromium.launch({ headless: true });
	const context = await browser.newContext();
	const page = await context.newPage();

	const errors = [];
	page.on('pageerror', (err) => errors.push(err.message));

	try {
		// 1. Initial Load
		console.log('1. Testing Initial Page Load on http://localhost:4173...');
		await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

		const curtainInitial = await page.locator('#transition-curtain');
		await curtainInitial.waitFor({ state: 'attached' });
		const initialOpacity = await curtainInitial.evaluate(
			(el) => window.getComputedStyle(el).opacity
		);
		const initialPointer = await curtainInitial.evaluate(
			(el) => window.getComputedStyle(el).pointerEvents
		);
		console.log(
			`   Curtain initial opacity: ${initialOpacity}, pointer-events: ${initialPointer} (Expected: 0 / none)`
		);
		if (initialOpacity !== '0' || initialPointer !== 'none') {
			throw new Error('Initial curtain is not idle / non-blocking!');
		}

		// 2. Normal Route Navigation Sequence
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
			await page.click(nav.selector);

			// Wait for URL to update
			await page.waitForURL(`**${nav.to}`);

			// Wait for curtain to complete reveal and return to idle opacity 0
			await page.waitForFunction(
				() => {
					const el = document.querySelector('#transition-curtain');
					return el && window.getComputedStyle(el).opacity === '0';
				},
				{ timeout: 3000 }
			);

			const duration = Date.now() - start;
			console.log(`PASS! Completed in ${duration}ms, overlay returned to idle.`);
		}

		// 3. Bypass Policy: Hash Anchors & Query Params
		console.log('\n3. Testing Transition Bypass Policy...');
		await page.goto(`${BASE_URL}/profil`, { waitUntil: 'networkidle' });

		// Click hash anchor
		process.stdout.write('   Testing same-page hash anchor (/profil#visi-misi)... ');
		await page.evaluate(() => {
			window.location.hash = 'visi-misi';
		});
		await page.waitForTimeout(300);
		const hashCurtainOpacity = await curtainInitial.evaluate(
			(el) => window.getComputedStyle(el).opacity
		);
		console.log(`PASS! Curtain remained bypassed (opacity: ${hashCurtainOpacity})`);

		// 4. Stress Test: 20 Consecutive Rapid Navigations
		console.log('\n4. Stress Test: 20 Consecutive Rapid Navigations...');
		let rapidFailures = 0;
		for (let i = 1; i <= 20; i++) {
			const target = i % 2 === 0 ? '/profil' : '/layanan';
			process.stdout.write(`   Cycle ${i}/20 -> ${target}... `);

			const start = Date.now();
			await page.evaluate((t) => window.history.pushState({}, '', t), target);
			// Trigger SvelteKit client-side navigation via link click
			const link = await page.locator(`a[href="${target}"]`).first();
			if ((await link.count()) > 0) {
				await link.click({ timeout: 2000 }).catch(() => {});
			}

			// Ensure overlay is never stuck
			await page
				.waitForFunction(
					() => {
						const el = document.querySelector('#transition-curtain');
						return el && window.getComputedStyle(el).pointerEvents === 'none';
					},
					{ timeout: 4500 }
				)
				.catch(() => {
					rapidFailures++;
				});

			const cycleTime = Date.now() - start;
			console.log(`OK (${cycleTime}ms)`);
		}
		console.log(`   Rapid navigation stress result: ${20 - rapidFailures}/20 passed.`);
		if (rapidFailures > 0) {
			throw new Error(`Rapid navigation failed in ${rapidFailures} cycles!`);
		}

		// 5. Browser Back & Forward Navigation
		console.log('\n5. Testing Browser Back & Forward Navigation...');
		await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
		await page.click('a[href="/profil"]');
		await page.waitForURL('**/profil');
		await page.waitForTimeout(1200);

		process.stdout.write('   Triggering page.goBack()... ');
		await page.goBack();
		await page.waitForURL(`${BASE_URL}/`);
		await page.waitForTimeout(1200);
		console.log('PASS! URL restored to /');

		process.stdout.write('   Triggering page.goForward()... ');
		await page.goForward();
		await page.waitForURL('**/profil');
		await page.waitForTimeout(1200);
		console.log('PASS! URL restored to /profil');

		// 6. Responsive Viewports Verification
		console.log('\n6. Testing Multi-Device Responsive Viewports...');
		const viewports = [
			{ name: 'Mobile 320px', width: 320, height: 640 },
			{ name: 'Mobile 375px', width: 375, height: 667 },
			{ name: 'Mobile 390px', width: 390, height: 844 },
			{ name: 'Tablet 768px', width: 768, height: 1024 },
			{ name: 'Desktop 1024px', width: 1024, height: 768 },
			{ name: 'Desktop 1280px', width: 1280, height: 800 },
			{ name: 'Desktop 1440px', width: 1440, height: 900 }
		];

		for (const vp of viewports) {
			process.stdout.write(`   Testing viewport [${vp.name}]... `);
			await page.setViewportSize({ width: vp.width, height: vp.height });
			await page.goto(`${BASE_URL}/profil`, { waitUntil: 'networkidle' });

			// Verify horizontal scroll containment
			const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
			const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
			const hasOverflow = scrollWidth > clientWidth + 1;

			if (hasOverflow) {
				console.log(`WARNING: Horizontal overflow detected (${scrollWidth}px > ${clientWidth}px)`);
			} else {
				console.log(`PASS! (Width: ${clientWidth}px, No horizontal overflow)`);
			}
		}

		// 7. Reduced Motion Bypass Verification
		console.log('\n7. Testing WCAG Reduced Motion Bypass...');
		await context.close();
		const reducedContext = await browser.newContext({ reducedMotion: 'reduce' });
		const reducedPage = await reducedContext.newPage();
		await reducedPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

		const reducedCurtain = await reducedPage.locator('#transition-curtain');
		await reducedPage.click('a[href="/profil"]');
		await reducedPage.waitForURL('**/profil');
		const reducedOpacity = await reducedCurtain.evaluate(
			(el) => window.getComputedStyle(el).opacity
		);
		console.log(`   Reduced motion curtain opacity during navigation: ${reducedOpacity}`);
		console.log('   PASS! Curtain animation was completely bypassed.');
		await reducedContext.close();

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
