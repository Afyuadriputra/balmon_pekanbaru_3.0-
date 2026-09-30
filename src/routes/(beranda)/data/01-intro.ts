export const homeMeta = {
	title: 'Balmon Pekanbaru | Monitoring Spektrum Frekuensi Radio',
	description:
		'Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru untuk informasi layanan, monitoring spektrum, informasi publik dan pengaduan gangguan.'
} as const;

export const hero = {
	eyebrow: 'Balmon Pekanbaru · KOMDIGI',

	title: 'Menjaga Spektrum. Menghubungkan Riau.',

	description:
		'Memantau dan menjaga penggunaan spektrum frekuensi radio untuk mendukung komunikasi yang tertib dan andal.',

	primaryAction: {
		label: 'Lihat Layanan',
		href: '/#services'
	},

	secondaryAction: {
		label: 'Wilayah Kerja',
		href: '/#work-region'
	},

	identity: 'Spektrum tertib · komunikasi andal'
} as const;

export const quickAccess = [
	{
		label: 'Monitoring Spektrum',
		description: 'Pantau penggunaan frekuensi',
		href: '/profil/tugas-fungsi',
		icon: 'waves',
		priority: false
	},
	{
		label: 'Pengawasan Frekuensi',
		description: 'Jaga spektrum tetap tertib',
		href: '/layanan/layanan-frekuensi',
		icon: 'shield-check',
		priority: false
	},
	{
		label: 'Pengaduan Gangguan',
		description: 'Laporkan interferensi radio',
		href: '/layanan/pengaduan-gangguan',
		icon: 'radio-tower',
		priority: true
	},
	{
		label: 'Informasi & FAQ',
		description: 'Temukan informasi Balmon',
		href: '/layanan/faq',
		icon: 'circle-help',
		priority: false
	}
] as const;

export type HeroData = typeof hero;
export type QuickAccessData = typeof quickAccess;
export type QuickAccessItem = QuickAccessData[number];