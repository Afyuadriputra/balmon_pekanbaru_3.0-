import type { ImageMedia, LinkSource } from '$lib/content/media';

const internal = (href: string): LinkSource => ({
	type: 'internal',
	href
});

export const homeMeta = {
	title: 'Balmon Pekanbaru | Monitoring Spektrum Frekuensi Radio',
	description:
		'Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru untuk informasi layanan, monitoring spektrum, informasi publik dan pengaduan gangguan.'
} as const;

// Hero
export const hero = {
	eyebrow: 'Balmon Pekanbaru · KOMDIGI',

	title: 'Menjaga Spektrum. Menghubungkan Riau.',

	description:
		'Memantau dan menjaga penggunaan spektrum frekuensi radio untuk mendukung komunikasi yang tertib dan andal.',

	primaryAction: {
		label: 'Lihat Layanan',
		target: internal('/#services')
	},

	secondaryAction: {
		label: 'Wilayah Kerja',
		target: internal('/#work-region')
	},

	identity: 'Spektrum tertib · komunikasi andal',

	slogan: {
		eyebrow: 'Spektrum untuk Negeri',
		text: 'Tertib frekuensi. Andal komunikasi.'
	},

	media: {
		photo02: {
			label: 'Photo 02',
			ratio: '16 : 9',
			width: 1600,
			height: 900,
			image: null
		},

		portrait03: {
			label: 'Portrait 03',
			ratio: '4 : 5',
			width: 1200,
			height: 1500,
			image: null
		},

		photo04: {
			label: 'Photo 04',
			ratio: '4 : 3',
			width: 1600,
			height: 1200,
			image: null
		},

		photo05: {
			label: 'Photo 05',
			ratio: '16 : 9',
			width: 1920,
			height: 1080,
			image: null
		}
	}
} satisfies HeroData;

// Quick access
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

// Types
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