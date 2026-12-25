// 01. ROLE DATA CONTRACTS & BUILDER (sinkron dengan DTO backend & aset lokal)
import type { ImageMedia, LinkSource } from '$lib/content/media';
import type { CoverageSummaryDTO, InstitutionProfileDTO, OperationalFunctionDTO, PublicDocumentDTO } from '$lib/contracts';
import { getLocalAsset } from '$lib/mappers/asset-registry';

export type MonitoredObjectCategory = 'publik' | 'vital' | 'perangkat';
export type RoleImage = ImageMedia & { width?: number; height?: number };
export type RoleFunctionItem = { code: string; title: string; description: string; metricValue: string; metricUnit: string; icon: string };
export type RoleSummaryFunction = { code: string; title: string; description: string; metric?: string };
export type RoleData = {
	dataSource: { documentName: string; publisher: string; url: string; year: number };
	about: {
		eyebrow: string; title: { first: string; second: string }; description: string; image: RoleImage | null;
		territoryMetrics: readonly { value: string; label: string; hint?: string }[];
		action: { label: string; target: LinkSource };
	};
	functions: {
		image: RoleImage | null; imageRatio: string; captionTitle: string; caption: string;
		eyebrow: string; rangeLabel: string; totalCount: number;
		items: readonly RoleFunctionItem[]; otherItems: readonly RoleSummaryFunction[];
	};
	monitoredObjects: readonly { label: string; subservice: string; frequencyBand: string; ratio: string; category?: MonitoredObjectCategory; image: RoleImage | null }[];
	quote: { eyebrow: string; text: string; accent: string; source: string };
};

// 02. CONSTANTS & HELPERS
const CORE_CODES = new Set(['02', '04', '03', '06']);
const FALLBACK_LAKIP_URL = 'https://infradigital.komdigi.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84';
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const toYear = (raw?: string | number) => Number.parseInt(String(raw ?? ''), 10) || 2025;

const splitMetric = (raw: string): { value: string; unit: string } => {
	const m = raw.trim().match(/^([0-9][0-9.,%]*)\s+(.+)$/);
	return m ? { value: m[1], unit: m[2] } : { value: raw.trim(), unit: '' };
};

const normalizeAccent = (text: string, accent: string) =>
	text.trimEnd().endsWith(',') && /^[A-Z]/.test(accent) ? accent[0].toLowerCase() + accent.slice(1) : accent;

function buildTerritoryMetrics(summary?: CoverageSummaryDTO): readonly { value: string; label: string; hint?: string }[] {
	const stats = summary?.statistics ?? [];
	const kab = Number(stats.find((s) => /kabupaten/i.test(s.label))?.value ?? 0);
	const kota = Number(stats.find((s) => /^kota$/i.test(s.label))?.value ?? 0);
	const regionValue = kab + kota > 0 ? String(kab + kota) : (summary?.coverageArea?.match(/\d+/)?.[0] ?? '12');
	const areaValue = stats.find((s) => /luas/i.test(s.label))?.value ?? summary?.areaKm2 ?? '89.936 km²';
	const infraHits = [...(summary?.infrastructure ?? '').matchAll(/(\d+)\s*(?:stasiun\s+tetap|transportable|mobile)/gi)];
	const infraCount = infraHits.reduce((acc, m) => acc + Number(m[1]), 0) || 9;
	return [
		{ value: regionValue, label: 'Kabupaten/Kota Termonitor', hint: summary?.coverageArea },
		{ value: areaValue, label: 'Luas Wilayah Kerja', hint: summary?.areaKm2 },
		{ value: `${infraCount} Unit`, label: 'Infrastruktur SMFR Terpasang', hint: summary?.infrastructure }
	];
}

// 03. BUILDER
export function buildRoleData(params: { profile: InstitutionProfileDTO; functionsList: readonly OperationalFunctionDTO[]; lakipDoc?: PublicDocumentDTO; coverageSummary?: CoverageSummaryDTO }): RoleData {
	const { profile, functionsList, lakipDoc, coverageSummary } = params;
	const byCode = new Map(functionsList.map((f) => [f.code, f]));
	const pickCore = (code: string, title: string, description: string, fallbackMetric: string, icon: string): RoleFunctionItem => {
		const { value, unit } = splitMetric(byCode.get(code)?.metric ?? fallbackMetric);
		return { code, title, description, metricValue: value, metricUnit: unit, icon };
	};
	const rawQuote = profile.quote ?? {
		eyebrow: 'Mandat Transformasi Digital',
		text: 'Mewujudkan konektivitas digital yang merata, aman, dan bebas interferensi,',
		accent: 'mendukung kedaulatan infrastruktur digital di Provinsi Riau.',
		source: 'Renstra Kementerian Komunikasi dan Digital 2025–2029'
	};
	const otherItems: RoleSummaryFunction[] = functionsList
		.filter((f) => !CORE_CODES.has(f.code))
		.sort((a, b) => a.code.localeCompare(b.code))
		.map(({ code, title, description, metric }) => ({ code, title, description, metric: metric?.trim() || undefined }));

	return {
		dataSource: { documentName: lakipDoc?.title ?? 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2025', publisher: lakipDoc?.source.publisher ?? 'Kementerian Komunikasi dan Digital', url: lakipDoc?.source.url ?? FALLBACK_LAKIP_URL, year: toYear(lakipDoc?.year) },
		about: {
			eyebrow: 'Tentang Balmon Pekanbaru',
			title: { first: 'Menjaga Spektrum,', second: 'Menghubungkan Riau.' },
			description: profile.about,
			image: { source: { type: 'file', src: getLocalAsset('role-main-visual') }, alt: 'Gedung Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru', width: 1942, height: 809 },
			territoryMetrics: buildTerritoryMetrics(coverageSummary),
			action: { label: 'Pelajari Profil Lembaga', target: internal('/profil#tentang') }
		},
		functions: {
			image: { source: { type: 'file', src: getLocalAsset('role-functions-visual') }, alt: 'Ilustrasi pengawasan dan pengendalian spektrum frekuensi radio di Provinsi Riau', width: 800, height: 600 },
			imageRatio: '4 : 3',
			captionTitle: 'Pengawasan & Pengendalian Spektrum',
			caption: 'Pengawasan Spektrum BerAKHLAK · Bebas Gangguan Merugikan',
			eyebrow: '4 Pilar Mandat Utama',
			rangeLabel: '01—04',
			totalCount: functionsList.length || 9,
			items: [
				pickCore('02', 'Monitoring Spektrum', 'Pemantauan okupansi 15 subservice pita frekuensi radio menggunakan stasiun tetap, transportable, dan mobile DF.', '784 ISR Teridentifikasi', 'activity'),
				pickCore('04', 'Inspeksi Stasiun Radio', 'Pemeriksaan kepatuhan teknis Microwave Link metode Remote Site, Open Shelter, dan audit pemancar siaran.', '6.360 ISR & Stasiun Terukur', 'ruler'),
				pickCore('03', 'Operasi Penertiban', 'Penindakan frekuensi tanpa izin (ilegal), peredaran jammer/repeater liar, serta pengenaan denda administratif.', '32 Stasiun Ditertibkan (100% Lunas)', 'shield-check'),
				pickCore('06', 'Penanganan Gangguan', 'Lokalisir dan eliminasi harmful interference dengan SLA respons 1x24 jam untuk dinas keselamatan penerbangan dan pelayaran.', '100% Aduan Selesai (Nihil Insiden)', 'crosshair')
			],
			otherItems
		},
		monitoredObjects: [
			{ label: 'Radio FM & TV Digital', subservice: 'Dinas Penyiaran Terestrial', frequencyBand: '87–108 MHz & 478–806 MHz', ratio: '16 : 9', category: 'publik', image: { source: { type: 'file', src: getLocalAsset('role-radio-tv') }, alt: 'Pengukuran karakteristik teknis 53 stasiun Radio FM dan 10 TV Digital di Riau', width: 640, height: 360 } },
			{ label: 'Jaringan Bergerak Seluler', subservice: 'IMT & Pengukuran Kualitas (QoS)', frequencyBand: '806–960 MHz, 1.8–2.3 GHz', ratio: '16 : 9', category: 'publik', image: { source: { type: 'file', src: getLocalAsset('role-seluler') }, alt: 'Audit drive test dan static test kualitas jaringan seluler di 12 Kab/Kota', width: 640, height: 360 } },
			{ label: 'Microwave Link', subservice: 'Dinas Tetap (Program PrimaAksi)', frequencyBand: 'Pita Transmisi Point-to-Point', ratio: '16 : 9', category: 'vital', image: { source: { type: 'file', src: getLocalAsset('role-microwave') }, alt: 'Validasi kesesuaian koordinat 2.534 site Microwave Link dengan MDRS', width: 640, height: 360 } },
			{ label: 'Keselamatan Maritim & Penerbangan', subservice: 'Maritim VHF/HF & Aeronautical VHF', frequencyBand: '108–137 MHz & 156–174 MHz', ratio: '16 : 9', category: 'vital', image: { source: { type: 'file', src: getLocalAsset('role-satelit') }, alt: 'Pengawasan frekuensi maritim Selat Malaka, program MOTS, dan komunikasi bandara', width: 540, height: 304 } },
			{ label: 'Komunikasi Radio & Perangkat Digital', subservice: 'Dinas Bergerak Darat & Standardisasi APT', frequencyBand: '137–174 MHz & 430–470 MHz', ratio: '16 : 9', category: 'perangkat', image: { source: { type: 'file', src: getLocalAsset('role-iot-radio') }, alt: 'Pengawasan radio instansi, sertifikasi perangkat, dan penertiban repeater liar', width: 540, height: 304 } }
		],
		quote: { ...rawQuote, accent: normalizeAccent(rawQuote.text, rawQuote.accent) }
	};
}