import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;

const lighthouseCliPath = fileURLToPath(import.meta.resolve('lighthouse/cli/index.js'));

const ROUTES = [
	{ name: 'beranda', path: '/' },
	{ name: 'profil', path: '/profil' },
	{ name: 'layanan', path: '/layanan' },
	{ name: 'informasi-publik', path: '/informasi-publik' },
	{ name: 'publikasi', path: '/publikasi' },
	{ name: 'edukasi', path: '/edukasi' },
	{ name: 'berita-list', path: '/publikasi/berita' },
	{
		name: 'berita-detail',
		path: '/publikasi/berita/mitigasi-gangguan-gnss-keselamatan-penerbangan'
	},
	{ name: 'kontak', path: '/kontak' }
];

const DEVICES = ['mobile', 'desktop'];

// Parse CLI flags
const args = process.argv.slice(2);
const phase = args.find((a) => a.startsWith('--phase='))?.split('=')[1] || 'baseline';
const runsCount = parseInt(
	args.find((a) => a.startsWith('--runs='))?.split('=')[1] || '3',
	10
);
const filterRoute = args.find((a) => a.startsWith('--route='))?.split('=')[1];

const targetRoutes = filterRoute
	? ROUTES.filter((r) => r.name === filterRoute || r.path === filterRoute)
	: ROUTES;

const outputDir = path.resolve('docs/architecture/reports', phase);
if (!fs.existsSync(outputDir)) {
	fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`====================================================`);
console.log(`LIGHTHOUSE AUDIT RUNNER`);
console.log(`Phase:      ${phase}`);
console.log(`Runs:       ${runsCount} per route/device`);
console.log(`Routes:     ${targetRoutes.map((r) => r.name).join(', ')}`);
console.log(`Devices:    ${DEVICES.join(', ')}`);
console.log(`Output Dir: ${outputDir}`);
console.log(`====================================================\n`);

function runLighthouse(url, device, jsonPath) {
	const cliArgs = [
		url,
		'--chrome-flags=--headless --no-sandbox --disable-gpu',
		'--output=json',
		`--output-path=${jsonPath}`,
		'--only-categories=performance,accessibility,best-practices,seo'
	];

	if (device === 'desktop') {
		cliArgs.push('--preset=desktop');
	}

	execFileSync(process.execPath, [lighthouseCliPath, ...cliArgs], {
		encoding: 'utf-8',
		stdio: 'pipe'
	});
}

function extractMetrics(report) {
	const c = report.categories || {};
	const a = report.audits || {};

	return {
		performance: Math.round((c.performance?.score || 0) * 100),
		accessibility: Math.round((c.accessibility?.score || 0) * 100),
		bestPractices: Math.round((c['best-practices']?.score || 0) * 100),
		seo: Math.round((c.seo?.score || 0) * 100),
		fcp: a['first-contentful-paint']?.numericValue || 0,
		fcpDisplay: a['first-contentful-paint']?.displayValue || 'N/A',
		lcp: a['largest-contentful-paint']?.numericValue || 0,
		lcpDisplay: a['largest-contentful-paint']?.displayValue || 'N/A',
		tbt: a['total-blocking-time']?.numericValue || 0,
		tbtDisplay: a['total-blocking-time']?.displayValue || 'N/A',
		cls: a['cumulative-layout-shift']?.numericValue || 0,
		clsDisplay: a['cumulative-layout-shift']?.displayValue || '0',
		speedIndex: a['speed-index']?.numericValue || 0,
		speedIndexDisplay: a['speed-index']?.displayValue || 'N/A',
		totalByteWeight: a['total-byte-weight']?.numericValue || 0,
		totalByteWeightDisplay: a['total-byte-weight']?.displayValue || 'N/A',
		mainthreadWork: a['mainthread-work-breakdown']?.numericValue || 0,
		mainthreadWorkDisplay: a['mainthread-work-breakdown']?.displayValue || 'N/A',
		unusedJavascript: a['unused-javascript']?.numericValue || 0,
		unusedJavascriptDisplay: a['unused-javascript']?.displayValue || 'N/A',
		unusedCss: a['unused-css-rules']?.numericValue || 0,
		unusedCssDisplay: a['unused-css-rules']?.displayValue || 'N/A'
	};
}

function calculateMedianRun(runs) {
	const sorted = [...runs].sort((a, b) => a.metrics.performance - b.metrics.performance);
	const mid = Math.floor(sorted.length / 2);
	return sorted[mid];
}

const allResults = [];

for (const route of targetRoutes) {
	for (const device of DEVICES) {
		console.log(`Auditing [${route.name}] (${route.path}) on ${device.toUpperCase()}...`);
		const runs = [];

		for (let run = 1; run <= runsCount; run++) {
			process.stdout.write(`  Run ${run}/${runsCount}... `);
			const reportBase = `${route.name}-${device}-run${run}`;
			const jsonPath = path.join(outputDir, `${reportBase}.json`);

			try {
				runLighthouse(`${BASE_URL}${route.path}`, device, jsonPath);
				const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
				const metrics = extractMetrics(data);
				runs.push({ run, jsonPath, metrics });
				console.log(
					`Done! Perf: ${metrics.performance} | LCP: ${metrics.lcpDisplay} | TBT: ${metrics.tbtDisplay} | CLS: ${metrics.clsDisplay}`
				);
			} catch (err) {
				console.error(`FAILED: ${err.message}`);
			}
		}

		if (runs.length > 0) {
			const medianRun = calculateMedianRun(runs);
			allResults.push({
				route: route.name,
				path: route.path,
				device,
				median: medianRun.metrics,
				medianRunIndex: medianRun.run,
				allRuns: runs.map((r) => r.metrics)
			});
			console.log(
				`=> Median for [${route.name} - ${device}]: Perf ${medianRun.metrics.performance}, LCP ${medianRun.metrics.lcpDisplay}, TBT ${medianRun.metrics.tbtDisplay}, CLS ${medianRun.metrics.clsDisplay}\n`
			);
		}
	}
}

// Save summary JSON
const summaryPath = path.join(outputDir, `${phase}-summary.json`);
let mergedResults = allResults;
if (fs.existsSync(summaryPath)) {
	try {
		const existing = JSON.parse(fs.readFileSync(summaryPath, 'utf-8'));
		const map = new Map(existing.map((item) => [`${item.route}-${item.device}`, item]));
		for (const res of allResults) {
			map.set(`${res.route}-${res.device}`, res);
		}
	} catch (err) {
		console.warn('Could not parse existing summary, creating fresh one:', err.message);
	}
}
fs.writeFileSync(summaryPath, JSON.stringify(mergedResults, null, 2), 'utf-8');
console.log(`\nSaved summary to: ${summaryPath}`);

// Generate Markdown table
console.log(`\n### ${phase.toUpperCase()} AUDIT RESULTS SUMMARY TABLE:\n`);
console.log(
	`| Route | Device | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | Speed Index | Main Thread |`
);
console.log(
	`| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |`
);

for (const res of mergedResults) {
	const m = res.median;
	console.log(
		`| \`${res.path}\` | **${res.device}** | **${m.performance}** | ${m.accessibility} | ${m.bestPractices} | ${m.seo} | ${m.fcpDisplay} | ${m.lcpDisplay} | ${m.tbtDisplay} | ${m.clsDisplay} | ${m.speedIndexDisplay} | ${m.mainthreadWorkDisplay} |`
	);
}

