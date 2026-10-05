import type { ImageMedia, LinkSource } from '$lib/content/media';

// 01. Assets
import photo02 from '../sections/01-intro/asset/Photo 02.webp';
import photo04 from '../sections/01-intro/asset/Photo 04.webp';
import photo05 from '../sections/01-intro/asset/Photo 05.webp';
import portrait03 from '../sections/01-intro/asset/Portrait 03.webp';

// 02. Helpers
const internal = (href: string): LinkSource => ({
	type: 'internal',
	href
});

const image = (
	src: string,
	alt: string,
	width: number,
	height: number
): ImageMedia => ({
	source: {
		type: 'file',
		src
	},
	alt,
	width,
	height
});

// 03. Metadata
export const homeMeta = {
	title: 'Balmon Pekanbaru | Monitoring Spektrum Frekuensi Radio',
	description:
		'Informasi layanan, monitoring spektrum, wilayah kerja, dan pengaduan gangguan Balmon Pekanbaru.'
} as const;

// 04. Hero
export const hero = {
	eyebrow: 'Balmon Pekanbaru · KOMDIGI',

	title: 'Spektrum Tertib. Riau Terhubung.',

	description:
		'Menjaga spektrum frekuensi radio tetap tertib, aman, dan andal di Riau.',

	primaryAction: {
		label: 'Lihat Layanan',
		target: internal('/#services')
	},

	secondaryAction: {
		label: 'Wilayah Kerja',
		target: internal('/#work-region')
	},

	identity: 'Monitoring · Pengawasan · Pelayanan',

	slogan: {
		eyebrow: 'Semangat 3T KOMDIGI',
		text: 'Terhubung. Tumbuh. Terjaga.'
	},

	media: {
		photo02: {
			label: 'Photo 02',
			ratio: '16 : 9',
			width: 1600,
			height: 900,
			image: image(
				photo02,
				'Kegiatan Balmon Pekanbaru',
				1600,
				900
			)
		},

		portrait03: {
			label: 'Portrait 03',
			ratio: '4 : 5',
			width: 1200,
			height: 1500,
			image: image(
				portrait03,
				'Logo Balmon Pekanbaru',
				1200,
				1500
			)
		},

		photo04: {
			label: 'Photo 04',
			ratio: '4 : 3',
			width: 1600,
			height: 1200,
			image: image(
				photo04,
				'Pegawai Balmon Pekanbaru',
				1600,
				1200
			)
		},

		photo05: {
			label: 'Photo 05',
			ratio: '16 : 9',
			width: 1920,
			height: 1080,
			image: image(
				photo05,
				'Kegiatan bersama Balmon Pekanbaru',
				1920,
				1080
			)
		}
	}
} satisfies HeroData;

// 05. Quick Access
export const quickAccess = [
	{
		label: 'Monitoring Spektrum',
		description: 'Pantau penggunaan frekuensi',
		target: internal('/profil/tugas-fungsi'),
		icon: 'waves',
		priority: false
	},
	{
		label: 'Pengawasan Frekuensi',
		description: 'Jaga spektrum tetap tertib',
		target: internal('/layanan/layanan-frekuensi'),
		icon: 'shield-check',
		priority: false
	},
	{
		label: 'Pengaduan Gangguan',
		description: 'Laporkan interferensi radio',
		target: internal('/layanan/pengaduan-gangguan'),
		icon: 'radio-tower',
		priority: true
	},
	{
		label: 'Informasi & FAQ',
		description: 'Temukan informasi Balmon',
		target: internal('/layanan/faq'),
		icon: 'circle-help',
		priority: false
	}
] as const satisfies readonly QuickAccessItem[];

// 06. Types
export type HeroMediaSlot = {
	label: string;
	ratio: string;
	width: number;
	height: number;
	image: ImageMedia | null;
};

export type HeroData = {
	eyebrow: string;
	title: string;
	description: string;

	primaryAction: {
		label: string;
		target: LinkSource;
	};

	secondaryAction: {
		label: string;
		target: LinkSource;
	};

	identity: string;

	slogan: {
		eyebrow: string;
		text: string;
	};

	media: {
		photo02: HeroMediaSlot;
		portrait03: HeroMediaSlot;
		photo04: HeroMediaSlot;
		photo05: HeroMediaSlot;
	};
};

export type QuickAccessItem = {
	label: string;
	description: string;
	target: LinkSource;
	icon:
		| 'waves'
		| 'shield-check'
		| 'radio-tower'
		| 'circle-help';
	priority: boolean;
};

export type QuickAccessData = typeof quickAccess;