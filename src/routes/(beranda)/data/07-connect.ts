export const connect = {
	education: {
		eyebrow: 'Edukasi & Hubungi Kami',
		title: { first: 'Belajar, Bertanya,', second: 'Berkontribusi.' },
		description:
			'Akses materi edukasi, ajukan pertanyaan, atau hubungi kami untuk informasi lebih lanjut.',
		action: { label: 'Lihat Materi Edukasi', href: '/edukasi' }
	},
	contact: {
		coordinates: { latitude: 0.4410711688313704, longitude: 101.42136007621846 },
		googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=0.4410711688313704,101.42136007621846',
		googleMapsEmbedUrl: 'https://www.google.com/maps?q=0.4410711688313704,101.42136007621846&z=17&hl=id&output=embed',
		mapTitle: 'Lokasi Balmon Pekanbaru di Google Maps',
		mapAction: 'Muat peta interaktif',
		mapBadge: 'Balmon Pekanbaru',
		openMapLabel: 'Buka Google Maps',
		address: {
			eyebrow: 'Alamat Kantor',
			text: 'Jl. Soekarno - Hatta No. 244, Arengka Atas, Pekanbaru, Riau 28125',
			directions: 'Petunjuk Lokasi',
			ariaLabel: 'Buka lokasi Balmon Pekanbaru di Google Maps'
		},
		actions: [
			{ label: 'Edukasi Spektrum', description: 'Materi, video, dan pembelajaran', href: '/edukasi', icon: 'book-open', tone: 'blue' },
			{ label: 'FAQ', description: 'Pertanyaan yang sering ditanyakan', href: '/layanan/faq', icon: 'circle-help', tone: 'blue' },
			{ label: 'Kontak Kami', description: 'Pertanyaan atau konsultasi', href: '/kontak', icon: 'message-circle', tone: 'blue' },
			{ label: 'Pengaduan', description: 'Laporkan gangguan frekuensi', href: '/layanan/pengaduan-gangguan', icon: 'triangle-alert', tone: 'danger' }
		],
		contactHeading: 'Hubungi Kami',
		phone: { href: 'tel:+6276165735', label: '(0761) 65735' },
		email: { href: 'mailto:upt_pekanbaru@postel.go.id', label: 'upt_pekanbaru@postel.go.id' },
		instagram: { href: 'https://www.instagram.com/balmon_pekanbaru/', label: '@balmon_pekanbaru' },
		hours: { days: 'Senin – Jumat', time: '08.00 – 16.00 WIB' }
	},
	finalCTA: {
		brand: 'Balmon Pekanbaru',
		title: 'Spektrum tertib, komunikasi lebih andal.',
		action: { label: 'Jelajahi Layanan', href: '/layanan' }
	}
} as const;

export type ConnectData = typeof connect;
