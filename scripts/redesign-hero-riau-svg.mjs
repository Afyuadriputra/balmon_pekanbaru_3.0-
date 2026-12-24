// scripts/redesign-hero-riau-svg.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const RAW_PATH = 'src/lib/assets/hero/riau-map.raw.svg';
const OUT_PATH = 'src/lib/assets/hero/riau-map.svg';

const inputPath = existsSync(RAW_PATH) ? RAW_PATH : OUT_PATH;
const raw = readFileSync(inputPath, 'utf8');

if (raw.includes('data-hero-map="redesigned"')) {
	console.warn('File sudah didesain ulang. Simpan SVG mentah ke riau-map.raw.svg jika ingin memproses ulang.');
	process.exit(0);
}

// Urutan alfabet 12 wilayah sesuai output Paintmaps yang sudah diverifikasi
const REGIONS = [
	{ id: 'bengkalis', name: 'Bengkalis', tier: 'border' },
	{ id: 'dumai', name: 'Dumai', tier: 'border' },
	{ id: 'indragiri-hilir', name: 'Indragiri Hilir', tier: 'area' },
	{ id: 'indragiri-hulu', name: 'Indragiri Hulu', tier: 'area' },
	{ id: 'kampar', name: 'Kampar', tier: 'area' },
	{ id: 'kepulauan-meranti', name: 'Kepulauan Meranti', tier: 'area' },
	{ id: 'kuantan-singingi', name: 'Kuantan Singingi', tier: 'area' },
	{ id: 'pekanbaru', name: 'Pekanbaru', tier: 'hq' },
	{ id: 'pelalawan', name: 'Pelalawan', tier: 'area' },
	{ id: 'rokan-hilir', name: 'Rokan Hilir', tier: 'border' },
	{ id: 'rokan-hulu', name: 'Rokan Hulu', tier: 'area' },
	{ id: 'siak', name: 'Siak', tier: 'area' }
];

const paths = [...raw.matchAll(/<path\b([^>]*)>/g)]
	.map((m) => m[1])
	.filter((attrs) => !attrs.includes('filter:') && /rgba\(\s*244\s*,\s*246\s*,\s*247/i.test(attrs))
	.map((attrs) => attrs.match(/\bd="([^"]+)"/)?.[1]?.trim())
	.filter(Boolean);

if (paths.length !== 12) {
	console.error(`Gagal: ditemukan ${paths.length} poligon utama (ekspektasi 12).`);
	process.exit(1);
}
if (!paths[7].startsWith('M 361.3209')) {
	console.warn('Peringatan: urutan poligon ke-8 tidak cocok dengan prefix Pekanbaru (M 361.3209). Cek hasil visual.');
}

const styleByTier = {
	hq: 'fill="url(#hm-tier-hq)" stroke="#FFFFFF" stroke-width="0.95" stroke-opacity="0.95"',
	border: 'fill="url(#hm-tier-border)" stroke="#58C7F4" stroke-width="0.82" stroke-opacity="0.88"',
	area: 'fill="url(#hm-tier-area)" stroke="#58C7F4" stroke-width="0.65" stroke-opacity="0.46"'
};

// Render urut dari tier bawah -> perbatasan -> Pekanbaru agar garis fokus selalu di lapisan teratas
const order = { area: 0, border: 1, hq: 2 };
const rendered = paths
	.map((d, i) => ({ d, ...REGIONS[i] }))
	.sort((a, b) => order[a.tier] - order[b.tier])
	.map((r) => `\t<path data-region="${r.id}" data-tier="${r.tier}" d="${r.d}" ${styleByTier[r.tier]}/>`)
	.join('\n');

// viewBox dipangkas ketat dengan ruang napas ~20px di tiap sisi (pulau utara Rohil s.d. selatan Inhil utuh)
const output = `<svg xmlns="http://www.w3.org/2000/svg" data-hero-map="redesigned" viewBox="215 12 370 509" width="370" height="509" fill="none">
<defs>
	<linearGradient id="hm-tier-area" x1="0" y1="0" x2="1" y2="1">
		<stop offset="0%" stop-color="#0E5288" stop-opacity="0.68"/>
		<stop offset="100%" stop-color="#07345C" stop-opacity="0.48"/>
	</linearGradient>
	<linearGradient id="hm-tier-border" x1="0" y1="0" x2="1" y2="1">
		<stop offset="0%" stop-color="#01AFEE" stop-opacity="0.5"/>
		<stop offset="100%" stop-color="#0D6AA3" stop-opacity="0.32"/>
	</linearGradient>
	<linearGradient id="hm-tier-hq" x1="0" y1="0" x2="1" y2="1">
		<stop offset="0%" stop-color="#58C7F4" stop-opacity="0.92"/>
		<stop offset="100%" stop-color="#01AFEE" stop-opacity="0.72"/>
	</linearGradient>
</defs>
<g transform="matrix(1.1,0,0,1.1,-40,-26.65)" stroke-linejoin="round" stroke-linecap="round">
${rendered}
</g>
</svg>
`;

writeFileSync(OUT_PATH, output, 'utf8');
console.log(`Selesai: 12 wilayah -> ${OUT_PATH} (${(output.length / 1024).toFixed(1)} KB)`);