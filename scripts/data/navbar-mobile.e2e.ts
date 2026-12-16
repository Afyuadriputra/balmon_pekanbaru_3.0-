import { expect, test, type Page } from '@playwright/test';

const baseURL = process.env.T13_URL ?? 'http://127.0.0.1:4173';

const mobileViewports = [
	{ id: 'NAV-001', name: '320x568', width: 320, height: 568 },
	{ id: 'NAV-002-A', name: '360x640', width: 360, height: 640 },
	{ id: 'NAV-002-B', name: '360x800', width: 360, height: 800 },
	{ id: 'NAV-003-A', name: '375x667', width: 375, height: 667 },
	{ id: 'NAV-003-B', name: '375x812', width: 375, height: 812 },
	{ id: 'NAV-004-A', name: '390x844', width: 390, height: 844 },
	{ id: 'NAV-004-B', name: '393x852', width: 393, height: 852 },
	{ id: 'NAV-005-A', name: '412x915', width: 412, height: 915 },
	{ id: 'NAV-005-B', name: '430x932', width: 430, height: 932 },
	{ id: 'NAV-BP-479', name: '479x932', width: 479, height: 932 },
	{ id: 'NAV-BP-480', name: '480x960', width: 480, height: 960 },
	{ id: 'NAV-BP-481', name: '481x960', width: 481, height: 960 },
	{ id: 'NAV-TAB-768', name: '768x1024', width: 768, height: 1024 }
];

async function measureMobileHeader(page: Page) {
	return page.evaluate(() => {
		const hdr = document.querySelector<HTMLElement>('header.xl\\:hidden')!;
		const brand = hdr.querySelector<HTMLElement>('a[href="/"]')!;
		const logo = brand.querySelector<HTMLImageElement>('img')!;
		const allSpans = [...brand.querySelectorAll<HTMLElement>('span')];
		const komdigi = allSpans.find((el) => el.textContent?.trim() === 'KOMDIGI')!;
		const mainName = allSpans.find(
			(el) =>
				el.textContent?.trim() === 'Balmon Pekanbaru' && getComputedStyle(el).display !== 'none'
		)!;
		const kelas =
			allSpans.find(
				(el) =>
					el.textContent?.trim() === 'Spektrum Radio & Infrastruktur Digital' &&
					getComputedStyle(el).display !== 'none'
			) ?? mainName;
		const actions = hdr.querySelector<HTMLElement>('div.flex.shrink-0')!;
		const pengaduan = hdr.querySelector<HTMLElement>('a[href="/layanan/pengaduan-gangguan"]')!;
		const a11y = hdr.querySelector<HTMLElement>('button[aria-label="Pengaturan Aksesibilitas"]')!;
		const menu = hdr.querySelector<HTMLElement>('button[aria-label="Buka navigasi"]')!;

		const hdrR = hdr.getBoundingClientRect();
		const brandR = brand.getBoundingClientRect();
		const logoR = logo.getBoundingClientRect();
		const komR = komdigi.getBoundingClientRect();
		const mainR = mainName.getBoundingClientRect();
		const kelR = kelas.getBoundingClientRect();
		const actR = actions.getBoundingClientRect();
		const pengR = pengaduan.getBoundingClientRect();
		const a11yR = a11y.getBoundingClientRect();
		const menuR = menu.getBoundingClientRect();

		const pengVisible = getComputedStyle(pengaduan).display !== 'none' && pengR.width > 0;

		return {
			overflowX: document.documentElement.scrollWidth - window.innerWidth,
			hdrTop: hdrR.top,
			hdrBottom: hdrR.bottom,
			hdrHeight: hdrR.height,
			brandTop: brandR.top,
			brandBottom: brandR.bottom,
			brandRight: brandR.right,
			actionsLeft: actR.left,
			actionsRight: actR.right,
			viewportWidth: window.innerWidth,
			logoWidth: logoR.width,
			logoHeight: logoR.height,
			komTop: komR.top,
			komBottom: komR.bottom,
			mainTop: mainR.top,
			mainBottom: mainR.bottom,
			kelTop: kelR.top,
			kelBottom: kelR.bottom,
			a11yWidth: a11yR.width,
			a11yHeight: a11yR.height,
			menuWidth: menuR.width,
			menuHeight: menuR.height,
			pengVisible,
			pengRight: pengR.right
		};
	});
}

for (const vp of mobileViewports) {
	test(`${vp.id}: mobile navbar geometry & zero clipping (${vp.name})`, async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', (e) => errors.push(e.message));
		page.on('console', (m) => {
			if (m.type() === 'error') errors.push(m.text());
		});

		await page.setViewportSize({ width: vp.width, height: vp.height });
		await page.goto(`${baseURL}/`, { waitUntil: 'load' });
		await page.locator('header.xl\\:hidden').waitFor({ state: 'visible' });

		const m = await measureMobileHeader(page);

		expect(m.overflowX).toBeLessThanOrEqual(0);
		expect(m.hdrHeight).toBeGreaterThanOrEqual(72);
		expect(m.brandTop).toBeGreaterThanOrEqual(m.hdrTop - 0.5);
		expect(m.brandBottom).toBeLessThanOrEqual(m.hdrBottom + 0.5);
		expect(m.komTop).toBeGreaterThanOrEqual(m.hdrTop - 0.5);
		expect(m.kelBottom).toBeLessThanOrEqual(m.hdrBottom + 0.5);
		expect(m.brandRight).toBeLessThanOrEqual(m.actionsLeft + 0.5);
		expect(m.actionsRight).toBeLessThanOrEqual(m.viewportWidth + 0.5);
		expect(Math.abs(m.logoWidth - m.logoHeight)).toBeLessThanOrEqual(1);
		expect(m.a11yWidth).toBeGreaterThanOrEqual(44);
		expect(m.a11yHeight).toBeGreaterThanOrEqual(44);
		expect(m.menuWidth).toBeGreaterThanOrEqual(44);
		expect(m.menuHeight).toBeGreaterThanOrEqual(44);

		if (vp.width < 480) {
			expect(m.pengVisible).toBe(false);
		} else {
			expect(m.pengVisible).toBe(true);
		}

		expect(errors).toEqual([]);

		if (['320x568', '360x640', '390x844', '430x932', '480x960'].includes(vp.name)) {
			await page.screenshot({ path: `test-results/nav-m10-after/${vp.name}-hero.png` });
		}
	});
}

test('NAV-013..019, NAV-024: Pengaduan discoverability, Sticky mode, Drawer open/Escape/focus restore & repeated toggle', async ({
	page
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${baseURL}/`, { waitUntil: 'load' });

	// NAV-013: Hero QuickAccess Pengaduan link visible on small mobile
	const quickPengaduan = page.locator(
		'#hero nav[aria-label="Akses cepat"] a[href="/layanan/pengaduan-gangguan"]'
	);
	await expect(quickPengaduan).toBeVisible();

	// NAV-025: #about hidden at scroll=0
	const aboutHidden = await page.evaluate(() => {
		const about = document.querySelector<HTMLElement>('#about')!;
		return about.getBoundingClientRect().top >= window.innerHeight - 1;
	});
	expect(aboutHidden).toBe(true);

	// NAV-015: Transparent while still in Hero scroll area, then light surface after Hero
	await page.evaluate(() => window.scrollTo(0, 200));
	await page.waitForTimeout(150);
	const midHeroBg = await page.evaluate(() => {
		const hdr = document.querySelector<HTMLElement>('header.xl\\:hidden')!;
		return getComputedStyle(hdr).backgroundColor;
	});
	expect(midHeroBg).toBe('rgba(0, 0, 0, 0)');

	await page.evaluate(() => window.scrollTo(0, 950));
	await page.waitForTimeout(250);
	const stickyBg = await page.evaluate(() => {
		const hdr = document.querySelector<HTMLElement>('header.xl\\:hidden')!;
		return {
			top: hdr.getBoundingClientRect().top,
			bg: getComputedStyle(hdr).backgroundColor
		};
	});
	expect(stickyBg.top).toBe(0);
	expect(stickyBg.bg).toMatch(/255|0\.999/);

	// NAV-017..019, NAV-024: Drawer open, Escape, focus restoration, repeated open/close
	const menuBtn = page.locator('header.xl\\:hidden button[aria-label="Buka navigasi"]');
	for (let i = 0; i < 2; i++) {
		await menuBtn.focus();
		await menuBtn.click();
		const dialog = page.locator('[role="dialog"]');
		await expect(dialog).toBeVisible();
		await expect(dialog.locator('a[href="/layanan/pengaduan-gangguan"]').first()).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
		await expect(menuBtn).toBeFocused();
	}
});

test('NAV-016, NAV-020..023, NAV-026: Internal routes, Reading Scale max, 200% text, High Contrast & Landscape', async ({
	page
}) => {
	const errors: string[] = [];
	page.on('pageerror', (e) => errors.push(e.message));

	// Internal page mode on /layanan
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${baseURL}/layanan`, { waitUntil: 'load' });
	const internalCheck = await page.evaluate(() => {
		const hdr = document.querySelector<HTMLElement>('header.xl\\:hidden')!;
		const h1 = document.querySelector<HTMLElement>('main h1')!;
		return {
			hdrBottom: hdr.getBoundingClientRect().bottom,
			h1Top: h1.getBoundingClientRect().top,
			overflowX: document.documentElement.scrollWidth - window.innerWidth
		};
	});
	expect(internalCheck.h1Top).toBeGreaterThanOrEqual(internalCheck.hdrBottom - 1);
	expect(internalCheck.overflowX).toBeLessThanOrEqual(0);
	await page.screenshot({ path: 'test-results/nav-m10-after/390x844-internal.png' });

	// NAV-020 & NAV-022: Reading Scale 140% + High Contrast Mode
	await page.evaluate(() => {
		document.documentElement.style.setProperty('--reading-scale', '1.4');
		document.documentElement.setAttribute('data-high-contrast', 'true');
	});
	const scaled = await measureMobileHeader(page);
	expect(scaled.overflowX).toBeLessThanOrEqual(0);
	expect(scaled.komTop).toBeGreaterThanOrEqual(scaled.hdrTop - 0.5);
	expect(scaled.kelBottom).toBeLessThanOrEqual(scaled.hdrBottom + 0.5);
	expect(scaled.brandRight).toBeLessThanOrEqual(scaled.actionsLeft + 0.5);

	// NAV-021: 200% text resize simulation
	await page.evaluate(() => {
		document.documentElement.removeAttribute('data-high-contrast');
		document.documentElement.style.setProperty('--reading-scale', '2');
	});
	const text200 = await measureMobileHeader(page);
	expect(text200.overflowX).toBeLessThanOrEqual(0);
	expect(text200.komTop).toBeGreaterThanOrEqual(text200.hdrTop - 0.5);
	expect(text200.kelBottom).toBeLessThanOrEqual(text200.hdrBottom + 0.5);

	// NAV-023: Mobile landscape 667x375
	await page.evaluate(() => document.documentElement.style.setProperty('--reading-scale', '1'));
	await page.setViewportSize({ width: 667, height: 375 });
	const landscape = await measureMobileHeader(page);
	expect(landscape.overflowX).toBeLessThanOrEqual(0);
	expect(landscape.brandRight).toBeLessThanOrEqual(landscape.actionsLeft + 0.5);

	expect(errors).toEqual([]);
});

test('NAV-027: Desktop navigation regression check (1440x900)', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto(`${baseURL}/`, { waitUntil: 'load' });
	const desktopHdr = page.locator('header.xl\\:block');
	await expect(desktopHdr).toBeVisible();
	const overflowX = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth
	);
	expect(overflowX).toBeLessThanOrEqual(0);
});
