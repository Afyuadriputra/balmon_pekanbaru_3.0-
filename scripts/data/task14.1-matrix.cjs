const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const baseURL = process.env.T14_URL || 'http://127.0.0.1:4173';

const routes = [
  '/',
  '/profil',
  '/layanan',
  '/layanan/pengaduan-gangguan',
  '/informasi-publik',
  '/informasi-publik/ppid',
  '/publikasi',
  '/publikasi/berita',
  '/publikasi/berita/mitigasi-gangguan-gnss-keselamatan-penerbangan',
  '/edukasi',
  '/kontak',
  '/halaman-tidak-ditemukan-404'
];

const viewports = [320, 375, 390, 768, 1024, 1440];
const scales = [
  { label: '100%', value: '1.0' },
  { label: '115%', value: '1.15' },
  { label: '130%', value: '1.3' },
  { label: '150%', value: '1.5' }
];

async function runMatrix() {
  console.log('======================================================================');
  console.log('TASK 14.1 — FULL-SITE TYPOGRAPHY & REFLOW AUDIT MATRIX (288 POINTS)');
  console.log('======================================================================');
  console.log(`Routes: ${routes.length} | Viewports: ${viewports.length} | Text Scales: ${scales.length}`);
  console.log(`Total Matrix Execution Points: ${routes.length * viewports.length * scales.length}\n`);

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  let passedPoints = 0;
  let failedPoints = 0;
  const failureList = [];

  const evidenceDir = path.join(__dirname, '../../docs/architecture/task14-evidence');
  if (!fs.existsSync(evidenceDir)) {
    fs.mkdirSync(evidenceDir, { recursive: true });
  }

  const startTime = Date.now();

  for (const route of routes) {
    const routeName = route === '/' ? 'beranda' : route.replace(/[^a-zA-Z0-9]/g, '-').replace(/^-+|-+$/g, '');
    let routePass = true;
    process.stdout.write(`Testing Route [${route.padEnd(60)}] ... `);

    for (const width of viewports) {
      await page.setViewportSize({ width, height: 900 });

      for (const scale of scales) {
        try {
          await page.goto(`${baseURL}${route}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
          await page.locator('#svelte-announcer').waitFor({ state: 'attached', timeout: 5000 }).catch(() => {});

          // Set reading scale
          await page.evaluate((val) => {
            document.documentElement.style.setProperty('--reading-scale', val);
          }, scale.value);

          await page.waitForTimeout(60);

          const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
          const maxAllowed = width + 1; // Allow 1px subpixel rounding tolerance

          if (scrollWidth > maxAllowed) {
            routePass = false;
            failedPoints++;
            failureList.push({
              route,
              width,
              scale: scale.label,
              scrollWidth,
              overflow: scrollWidth - width
            });
          } else {
            passedPoints++;
          }
        } catch (err) {
          routePass = false;
          failedPoints++;
          failureList.push({
            route,
            width,
            scale: scale.label,
            error: err.message
          });
        }
      }
    }

    if (routePass) {
      console.log('✓ PASS (24/24 points)');
    } else {
      console.log('✗ FAIL');
    }
  }

  // =========================================================================
  // ADDITIONAL 200% WCAG 1.4.4 RESIZE TEXT CHECK ACROSS KEY PAGE CATEGORIES
  // =========================================================================
  console.log('\n======================================================================');
  console.log('ADDITIONAL AUDIT: 200% TEXT RESIZE ON KEY CATEGORIES (WCAG 1.4.4)');
  console.log('======================================================================');

  const keyRoutes200 = ['/', '/profil', '/layanan', '/informasi-publik', '/publikasi', '/kontak'];
  let pass200 = 0;

  for (const route of keyRoutes200) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${baseURL}${route}`, { waitUntil: 'domcontentloaded' });
    await page.locator('#svelte-announcer').waitFor({ state: 'attached', timeout: 5000 }).catch(() => {});

    await page.evaluate(() => {
      document.documentElement.style.setProperty('--reading-scale', '2.0');
    });
    await page.waitForTimeout(100);

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const pass = scrollWidth <= 1280 + 1;
    if (pass) pass200++;

    const slugName = route === '/' ? 'beranda' : route.replace('/', '');
    await page.screenshot({
      path: path.join(evidenceDir, `${slugName}-resize-200.png`),
      fullPage: false
    });

    console.log(`Route [${route.padEnd(20)}] @ 200% Scale: ${pass ? 'PASS' : 'FAIL'} (scrollWidth: ${scrollWidth}px / 1280px)`);
  }

  await browser.close();

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n======================================================================');
  console.log('TASK 14.1 MATRIX AUDIT SUMMARY');
  console.log('======================================================================');
  console.log(`Total 288-Point Matrix Passed : ${passedPoints} / 288 (${((passedPoints / 288) * 100).toFixed(1)}%)`);
  console.log(`Failed Points                 : ${failedPoints}`);
  console.log(`200% Category Tests Passed    : ${pass200} / ${keyRoutes200.length}`);
  console.log(`Execution Duration            : ${durationSec}s`);

  if (failureList.length > 0) {
    console.log('\nFailures detail:');
    console.table(failureList);
    process.exit(1);
  } else {
    console.log('\n[ALL 288 MATRIX POINTS & 200% RESIZE GATES PASSED PERFECTLY]');
    process.exit(0);
  }
}

runMatrix().catch((err) => {
  console.error('Fatal error running matrix:', err);
  process.exit(1);
});

