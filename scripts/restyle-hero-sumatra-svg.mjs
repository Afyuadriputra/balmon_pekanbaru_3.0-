// scripts/restyle-hero-sumatra-svg.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const IN_PATH = 'src/lib/assets/hero/sumatra_riau.svg';
const OUT_PATH = 'src/lib/assets/hero/sumatra-riau-hero.svg';

let svg = readFileSync(IN_PATH, 'utf8');
if (/<image\b/i.test(svg)) {
	console.warn('Peringatan: ditemukan <image> di dalam SVG (cek apakah vektor murni atau raster terbungkus).');
}

const NAMED = {
	black: [0, 0, 0], white: [255, 255, 255], red: [255, 0, 0], crimson: [220, 20, 60],
	darkred: [139, 0, 0], firebrick: [178, 34, 34], maroon: [128, 0, 0],
	gray: [128, 128, 128], grey: [128, 128, 128], darkgray: [169, 169, 169], darkgrey: [169, 169, 169],
	silver: [192, 192, 192], lightgray: [211, 211, 211], lightgrey: [211, 211, 211],
	gainsboro: [220, 220, 220], whitesmoke: [245, 245, 245]
};

function parseRgb(raw) {
	const v = raw.trim().toLowerCase();
	if (v === 'none' || v === 'transparent' || v.startsWith('url(')) return null;
	if (NAMED[v]) return { r: NAMED[v][0], g: NAMED[v][1], b: NAMED[v][2] };
	const h3 = v.match(/^#([0-9a-f]{3})$/);
	if (h3) {
		const [r, g, b] = [...h3[1]].map((c) => parseInt(c + c, 16));
		return { r, g, b };
	}
	const h6 = v.match(/^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/);
	if (h6) return { r: parseInt(h6[1].slice(0, 2), 16), g: parseInt(h6[1].slice(2, 4), 16), b: parseInt(h6[1].slice(4, 6), 16) };
	const rgb = v.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);
	return rgb ? { r: +rgb[1], g: +rgb[2], b: +rgb[3] } : null;
}

function classify({ r, g, b }) {
	const max = Math.max(r, g, b), min = Math.min(r, g, b);
	if (r > 110 && r > g * 1.45 && r > b * 1.45) return 'riau';
	if (max < 35) return 'dark';
	if (min > 235) return 'light';
	if (max - min < 32) return 'sumatra';
	return 'other';
}

const stats = { riau: 0, sumatra: 0, light: 0, dark: 0, other: 0 };
const otherColors = new Set();

function mapColor(raw, prop, { isBgRect = false, isRiauEl = false } = {}) {
	const rgb = parseRgb(raw);
	if (!rgb) return raw;
	const kind = classify(rgb);
	stats[kind] += 1;

	if (isBgRect && prop === 'fill' && (kind === 'dark' || kind === 'light')) return 'none';
	if (kind === 'riau') return prop === 'fill' ? 'url(#hm-riau-fill)' : '#7BE0FF';
	if (kind === 'sumatra') return prop === 'fill' ? '#0C3B66' : '#1E5B88';
	if (kind === 'light') return prop === 'stroke' ? (isRiauEl ? '#8CE2FF' : '#1E5B88') : '#0C3B66';
	if (kind === 'dark') return prop === 'fill' ? '#041B35' : (isRiauEl ? '#063C63' : '#042342');
	otherColors.add(`${prop}:${raw.trim()}`);
	return raw;
}

const rewriteStyle = (css, ctx = {}) =>
	css.replace(/\b(fill|stroke)\s*:\s*([^;}"']+)/gi, (_, prop, val) => `${prop.toLowerCase()}:${mapColor(val, prop.toLowerCase(), ctx)}`);

// 1) Hapus background-color inline pada <svg> & pastikan viewBox ada
svg = svg.replace(/<svg\b([^>]*)>/i, (_, attrs) => `<svg${attrs.replace(/background(?:-color)?\s*:\s*[^;"']+;?/gi, '')}>`);
let vbMatch = svg.match(/viewBox\s*=\s*["']([^"']+)["']/i);
if (!vbMatch) {
	const w = parseFloat(svg.match(/<svg[^>]*\bwidth\s*=\s*["']?([\d.]+)/i)?.[1] ?? '0');
	const h = parseFloat(svg.match(/<svg[^>]*\bheight\s*=\s*["']?([\d.]+)/i)?.[1] ?? '0');
	if (w > 0 && h > 0) {
		svg = svg.replace(/<svg\b/i, `<svg viewBox="0 0 ${w} ${h}"`);
		vbMatch = [`0 0 ${w} ${h}`, `0 0 ${w} ${h}`];
	}
}
const vbParts = vbMatch ? vbMatch[1].trim().split(/[\s,]+/).map(Number) : [];
const vbW = vbParts.length === 4 ? vbParts[2] : 0;

// 2) Restyle blok <style> & atribut/inline style elemen
svg = svg.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (full, body) => full.replace(body, rewriteStyle(body)));
svg = svg.replace(/<(rect|path|polygon|polyline|circle|ellipse|g)\b([^>]*)>/gi, (_, tag, attrs) => {
	const rectW = attrs.match(/\bwidth\s*=\s*["']?([\d.]+)%?["']?/i);
	const isFullRect = /width\s*=\s*["']100%["']/i.test(attrs) || (rectW && vbW > 0 && +rectW[1] >= vbW * 0.8);
	const isBgRect = tag.toLowerCase() === 'rect' && Boolean(isFullRect);

	const fillHint = attrs.match(/\bfill\s*=\s*["']([^"']+)["']/i)?.[1] ?? attrs.match(/\bfill\s*:\s*([^;}"']+)/i)?.[1] ?? '';
	const fillRgb = fillHint ? parseRgb(fillHint) : null;
	const ctx = { isBgRect, isRiauEl: Boolean(fillRgb && classify(fillRgb) === 'riau') };

	let next = attrs.replace(/\b(fill|stroke)\s*=\s*(["'])([^"']+)\2/gi, (__, prop, q, val) => `${prop.toLowerCase()}=${q}${mapColor(val, prop.toLowerCase(), ctx)}${q}`);
	next = next.replace(/\bstyle\s*=\s*(["'])([^"']+)\1/gi, (__, q, css) => `style=${q}${rewriteStyle(css, ctx)}${q}`);
	return `<${tag}${next}>`;
});

// 3) Tambah gradasi cyan untuk Riau
if (!svg.includes('id="hm-riau-fill"')) {
	svg = svg.replace(/<svg\b[^>]*>/i, (m) => `${m}\n<defs data-hero-sumatra="1"><linearGradient id="hm-riau-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#58C7F4" stop-opacity="0.9"/><stop offset="55%" stop-color="#01AFEE" stop-opacity="0.68"/><stop offset="100%" stop-color="#0D6AA3" stop-opacity="0.54"/></linearGradient></defs>`);
}

writeFileSync(OUT_PATH, svg, 'utf8');
console.log(`Selesai -> ${OUT_PATH} (${(svg.length / 1024).toFixed(1)} KB)`);
console.log(`viewBox: ${vbMatch?.[1] ?? 'tidak ada'} | aspect-[${vbParts[2] ?? 'W'}/${vbParts[3] ?? 'H'}]`);
console.log('Statistik warna:', stats);
if (otherColors.size) console.log('Warna lain (cek manual jika masih mencolok):', [...otherColors]);