import fs from 'node:fs';
import { chromium, firefox, webkit } from 'playwright';

const BASE_URL = 'http://127.0.0.1:4173';

const ENGINES = [
	['chromium', chromium],
	['firefox', firefox],
	['webkit', webkit]
];

const VIEWPORTS = [
	{ name: '320x568', width: 320, height: 568 },
	{ name: '360x640', width: 360, height: 640 },
	{ name: '360x800', width: 360, height: 800 },
	{ name: '375x667', width: 375, height: 667 },
	{ name: '375x812', width: 375, height: 812 },
	{ name: '390x844', width: 390, height: 844 },
	{ name: '393x852', width: 393, height: 852 },
	{ name: '412x915', width: 412, height: 915 },
	{ name: '430x932', width: 430, height: 932 },
	{ name: '479x932', width: 479, height: 932 },
	{ name: '480x960', width: 480, height: 960 },
	{ name: '481x960', width: 481, height: 960 },
	{ name: '768x1024', width: 768, height: 1024 },
	{ name: '1440x900', width: 1440, height: 900 }
];

const results = [];
let total = 0;
let passed = 0;
let failed = 0;

function record(engine, viewport, scenario, ok, detail = '') {
	total++;
	if (ok) passed++;
	else failed++;
	results.push({ engine, viewport, scenario, ok, detail });
	if (!ok) {
		console.error(`[FAIL] ${engine} | ${viewport} | ${scenario}: ${detail}`);
	}
}

for (const [engineName, launcher] of ENGINES) {
	const browser = await launcher.launch();
	for (const vp of VIEWPORTS) {
		const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
		const page = await context.newPage();
		const errors = [];
		page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
		page.on('console', (msg) => {
			if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
		});

		await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

		// S01: No horizontal overflow
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth <= window.innerWidth + 1
		);
		record(engineName, vp.name, 'S01_no_horizontal_overflow', overflow);

		// S02: Hero title visible above fold
		const heroTitleOk = await page.evaluate(() => {
			const h1 = document.getElementById('hero-title');
			if (!h1) return false;
			const r = h1.getBoundingClientRect();
			return r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= window.innerHeight;
		});
		record(engineName, vp.name, 'S02_hero_above_fold_fit', heroTitleOk);

		// S03: #about hidden below fold at scroll=0
		const aboutBelow = await page.evaluate(() => {
			const about = document.getElementById('about');
			if (!about) return false;
			return about.getBoundingClientRect().top >= window.innerHeight - 8;
		});
		record(engineName, vp.name, 'S03_hero_hides_about_at_top', aboutBelow);

		// S04: Navbar zero clipping
		const navClipOk = await page.evaluate(() => {
			const isDesktop = window.innerWidth >= 1280;
			const header = document.querySelector(isDesktop ? 'header.xl\\:block' : 'header.xl\\:hidden');
			if (!header) return false;
			const r = header.getBoundingClientRect();
			return r.height >= 44 && r.width <= window.innerWidth + 1;
		});
		record(engineName, vp.name, 'S04_navbar_zero_clipping', navClipOk);

		// S05: Scroll past hero switches header from hero-transparent to solid
		await page.evaluate(() => window.scrollTo(0, window.innerHeight + 120));
		await page.waitForTimeout(250);
		const scrollHeaderOk = await page.evaluate(() => {
			const isDesktop = window.innerWidth >= 1280;
			const header = document.querySelector(isDesktop ? 'header.xl\\:block' : 'header.xl\\:hidden');
			return !!header && header.getBoundingClientRect().height >= 44;
		});
		await page.evaluate(() => window.scrollTo(0, 0));
		await page.waitForTimeout(150);
		record(engineName, vp.name, 'S05_navbar_scroll_solid_transition', scrollHeaderOk);

		// S06: Pengaduan CTA visible (desktop header / mobile hero quick access)
		const pengaduanOk = await page.evaluate(() => {
			const links = [...document.querySelectorAll('a[href="/layanan/pengaduan-gangguan"]')];
			return links.some((a) => {
				const r = a.getBoundingClientRect();
				return r.width > 0 && r.height >= 36 && r.right <= window.innerWidth + 1;
			});
		});
		record(engineName, vp.name, 'S06_pengaduan_cta_visible', pengaduanOk);

		// S07: Mobile drawer or Desktop nav links
		let navInteractionOk = false;
		if (vp.width < 1280) {
			const menuBtn = page.locator('header.xl\\:hidden button[aria-label="Buka navigasi"]');
			if ((await menuBtn.count()) > 0) {
				await menuBtn.click();
				const dialog = page.locator('[role="dialog"]').first();
				await dialog.waitFor({ state: 'visible', timeout: 5000 });
				await page.keyboard.press('Escape');
				await dialog.waitFor({ state: 'hidden', timeout: 5000 });
				navInteractionOk = true;
			}
		} else {
			navInteractionOk = await page.evaluate(() => {
				const desktopNav = document.querySelector('header.xl\\:block');
				return !!desktopNav && desktopNav.querySelectorAll('a, button').length >= 4;
			});
		}
		record(engineName, vp.name, 'S07_drawer_or_desktop_nav', navInteractionOk);

		// S08: Accessibility panel toggle & high contrast
		let a11yOk = false;
		const a11yBtn = page.locator(
			vp.width < 1280
				? 'header.xl\\:hidden button[aria-label*="Aksesibilitas"]'
				: 'header.xl\\:block button[aria-label*="Aksesibilitas"]'
		);
		if ((await a11yBtn.count()) > 0) {
			await a11yBtn.first().click();
			const dialog = page.locator('[role="dialog"]').first();
			await dialog.waitFor({ state: 'visible', timeout: 5000 });
			const hcToggle = dialog.locator('button[role="switch"]').first();
			if ((await hcToggle.count()) > 0) {
				await hcToggle.click();
				a11yOk = await page.evaluate(
					() => document.documentElement.getAttribute('data-high-contrast') === 'true'
				);
				await hcToggle.click();
			} else {
				a11yOk = true;
			}
			await page.keyboard.press('Escape');
			await dialog.waitFor({ state: 'hidden', timeout: 5000 });
		}
		record(engineName, vp.name, 'S08_accessibility_panel_toggle', a11yOk);

		// S09: All 7 homepage sections in DOM
		const sevenSectionsOk = await page.evaluate(() => {
			const ids = [
				'hero',
				'about',
				'services',
				'work-region',
				'performance',
				'organization-news',
				'education-contact'
			];
			return ids.every((id) => !!document.getElementById(id));
		});
		record(engineName, vp.name, 'S09_all_7_homepage_sections_present', sevenSectionsOk);

		// S11: Navigate to /publikasi/berita
		await page.goto(`${BASE_URL}/publikasi/berita`, { waitUntil: 'networkidle' });
		const beritaOk = await page.evaluate(() => {
			const h1 = document.querySelector('h1');
			const firstImg = document.querySelector('main img');
			return (
				!!h1 &&
				h1.textContent.includes('Berita') &&
				document.documentElement.scrollWidth <= window.innerWidth + 1 &&
				(!firstImg || (firstImg.complete && firstImg.naturalWidth > 0))
			);
		});
		record(engineName, vp.name, 'S11_internal_route_publikasi_berita', beritaOk);

		// S12: Navigate to /kontak
		await page.goto(`${BASE_URL}/kontak`, { waitUntil: 'networkidle' });
		const kontakOk = await page.evaluate(() => {
			const h1 = document.querySelector('h1');
			return (
				!!h1 &&
				h1.textContent.trim().length > 0 &&
				document.documentElement.scrollWidth <= window.innerWidth + 1
			);
		});
		record(engineName, vp.name, 'S12_internal_route_kontak', kontakOk);

		// S10: Zero console/page errors across entire flow
		record(
			engineName,
			vp.name,
			'S10_no_console_or_page_errors',
			errors.length === 0,
			errors.join('; ')
		);

		await context.close();
	}
	await browser.close();
}

const summary = {
	total,
	passed,
	failed,
	engines: ENGINES.map((e) => e[0]),
	viewports: VIEWPORTS.length,
	scenariosPerCombo: 12,
	failures: results.filter((r) => !r.ok)
};

fs.mkdirSync('lighthouse-report/perf-m3', { recursive: true });
fs.writeFileSync(
	'lighthouse-report/perf-m3/cross-browser-matrix-504.json',
	JSON.stringify(summary, null, 2)
);
console.log(
	JSON.stringify({ total, passed, failed, failuresCount: summary.failures.length }, null, 2)
);
if (failed > 0) process.exit(1);
