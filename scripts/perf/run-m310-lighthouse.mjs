import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = 'lighthouse-report/perf-m3/m310';
fs.mkdirSync(OUT_DIR, { recursive: true });

const ROUTES = [
	{ key: 'home', path: '/', runs: 5 },
	{ key: 'profil', path: '/profil', runs: 3 },
	{ key: 'layanan', path: '/layanan', runs: 3 },
	{ key: 'pengaduan', path: '/layanan/pengaduan-gangguan', runs: 3 },
	{ key: 'informasi-publik', path: '/informasi-publik', runs: 3 },
	{ key: 'ppid', path: '/informasi-publik/ppid', runs: 3 },
	{ key: 'publikasi', path: '/publikasi', runs: 3 },
	{ key: 'berita', path: '/publikasi/berita', runs: 3 },
	{
		key: 'berita-slug',
		path: '/publikasi/berita/mitigasi-gangguan-gnss-keselamatan-penerbangan',
		runs: 3
	},
	{ key: 'edukasi', path: '/edukasi', runs: 3 },
	{ key: 'kontak', path: '/kontak', runs: 3 }
];

const batchArg = process.argv[2] ?? 'all';
const selected =
	batchArg === '1' ? ROUTES.slice(0, 5) : batchArg === '2' ? ROUTES.slice(5) : ROUTES;

const median = (arr) => {
	const s = [...arr].sort((a, b) => a - b);
	return s[Math.floor(s.length / 2)];
};

for (const route of selected) {
	for (const preset of ['mobile', 'desktop']) {
		const runs = [];
		for (let i = 1; i <= route.runs; i++) {
			const outPath = path.join(OUT_DIR, `${route.key}-${preset}-${i}.json`);
			const presetFlag = preset === 'desktop' ? '--preset=desktop' : '';
			execSync(
				`pnpm exec lighthouse "http://127.0.0.1:4173${route.path}" ${presetFlag} --output=json --output-path="${outPath}" --chrome-flags="--headless=new --no-sandbox --disable-gpu" --only-categories=performance,accessibility,best-practices,seo --quiet`,
				{ stdio: 'pipe' }
			);
			const d = JSON.parse(fs.readFileSync(outPath, 'utf8'));
			const c = d.categories;
			const a = d.audits;
			runs.push({
				perf: Math.round(c.performance.score * 100),
				a11y: Math.round(c.accessibility.score * 100),
				bp: Math.round(c['best-practices'].score * 100),
				seo: Math.round(c.seo.score * 100),
				fcp: Math.round(a['first-contentful-paint'].numericValue),
				lcp: Math.round(a['largest-contentful-paint'].numericValue),
				tbt: Math.round(a['total-blocking-time'].numericValue),
				cls: Number(a['cumulative-layout-shift'].numericValue.toFixed(4)),
				si: Math.round(a['speed-index'].numericValue),
				kb: Math.round(a['total-byte-weight'].numericValue / 1024)
			});
		}
		console.log(
			JSON.stringify({
				route: route.path,
				preset,
				runs: runs.map((r) => r.perf),
				median: {
					perf: median(runs.map((r) => r.perf)),
					a11y: median(runs.map((r) => r.a11y)),
					bp: median(runs.map((r) => r.bp)),
					seo: median(runs.map((r) => r.seo)),
					fcp: median(runs.map((r) => r.fcp)),
					lcp: median(runs.map((r) => r.lcp)),
					tbt: median(runs.map((r) => r.tbt)),
					cls: median(runs.map((r) => r.cls)),
					si: median(runs.map((r) => r.si)),
					kb: median(runs.map((r) => r.kb))
				}
			})
		);
	}
}
