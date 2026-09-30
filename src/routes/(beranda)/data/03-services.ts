export const services = {
	services: {
		heading: ['Mudah,', 'Cepat,', 'dan Transparan.'],
		description: 'Layanan masyarakat dalam pengelolaan spektrum frekuensi radio.',
		action: { label: 'Lihat Semua Layanan', href: '/layanan' },
measurement: {
	eyebrow: 'Layanan',
	title: 'Permohonan Pengukuran',
	href: '/layanan/pengukuran',

	image: {
		src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqBs4n5AfFyZPB64QSLrWLeztjTR1SHdrNSYeag8-AlUe_mF8yPrLnBu4&s=10',
		alt: 'Peralatan teknis untuk pengukuran dan monitoring'
	},

	ratio: '5 : 2'
},
items: [
	{
		label: 'Sertifikasi Perangkat',
		description: 'Informasi sertifikasi perangkat.',
		href: '/layanan/sertifikasi',
		icon: 'radio',

		image: {
			src: 'https://radiokomunikasi.com/wp-content/uploads/2025/12/Jenis-Jenis-HT-Digital.webp',
			alt: 'Perangkat elektronik dan komunikasi radio'
		},

		ratio: '4 : 3'
	},
	{
		label: 'Konsultasi Spektrum',
		description: 'Konsultasi penggunaan spektrum.',
		href: '/layanan/konsultasi',
		icon: 'message-circle',

		image: {
			src: 'https://balmonaceh.id/my_content/uploads/2025/08/WhatsApp-Image-2025-08-11-at-10.16.18_11549928-768x432.jpg',
			alt: 'Diskusi dan konsultasi teknis'
		},

		ratio: '4 : 3'
	},
	{
		label: 'Informasi Perizinan',
		description: 'Panduan dan informasi perizinan.',
		href: '/layanan/perizinan',
		icon: 'file-text',

		image: {
			src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6Hx12jd4pLBEXwkRgt4cuQ4dwADa7C0Xi92SE9XkSwqCgvehCFJssAZIM&s=10',
			alt: 'Dokumen dan administrasi layanan'
		},

		ratio: '4 : 3'
	}
]
	},
complaint: {
	label: 'Pengaduan Gangguan Frekuensi',
	ariaLabel: 'Pengaduan Gangguan Frekuensi',
	eyebrow: 'Layanan prioritas',
	href: '/layanan/pengaduan-gangguan',

	image: {
		src: 'https://postel.go.id/uploads/pages/20241218003332-Picture1.png',
		alt: 'Infrastruktur radio dan komunikasi'
	},

	ratio: '5 : 2',
	icon: 'headphones'
}
} as const;

export type ServicesData = typeof services;
