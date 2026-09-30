export type NavigationChild = {
	label: string;
	href: string;
};

export type NavigationItem = {
	label: string;
	href: string;
	children?: readonly NavigationChild[];
};

export const navigation = [
	{
		label: 'Beranda',
		href: '/'
	},

	{
		label: 'Profil',
		href: '/#about',
		children: [
			{
				label: 'Tentang Balmon',
				href: '/profil/tentang'
			},
			{
				label: 'Visi & Misi',
				href: '/profil/visi-misi'
			},
			{
				label: 'Tugas & Fungsi',
				href: '/profil/tugas-fungsi'
			},
			{
				label: 'Struktur Organisasi',
				href: '/profil/struktur-organisasi'
			},
			{
				label: 'Wilayah Kerja',
				href: '/#work-region'
			}
		]
	},

	{
		label: 'Layanan',
		href: '/#services',
		children: [
			{
				label: 'Pengaduan Gangguan',
				href: '/layanan/pengaduan-gangguan'
			},
			{
				label: 'Informasi Spektrum',
				href: '/layanan/informasi-spektrum'
			},
			{
				label: 'Layanan Frekuensi',
				href: '/layanan/layanan-frekuensi'
			},
			{
				label: 'FAQ',
				href: '/layanan/faq'
			}
		]
	},

	{
		label: 'Informasi Publik',
		href: '/#performance',
		children: [
			{
				label: 'PPID',
				href: '/informasi-publik/ppid'
			},
			{
				label: 'Regulasi',
				href: '/informasi-publik/regulasi'
			},
			{
				label: 'SOP',
				href: '/informasi-publik/sop'
			},
			{
				label: 'Laporan',
				href: '/informasi-publik/laporan'
			},
			{
				label: 'Dokumen',
				href: '/informasi-publik/dokumen'
			}
		]
	},

	{
		label: 'Publikasi',
		href: '/#organization-news',
		children: [
			{
				label: 'Berita & Kegiatan',
				href: '/publikasi/berita'
			},
			{
				label: 'Pengumuman',
				href: '/publikasi/pengumuman'
			},
			{
				label: 'Galeri',
				href: '/publikasi/galeri'
			},
			{
				label: 'Edukasi',
				href: '/edukasi'
			}
		]
	},

	{
		label: 'Kontak',
		href: '/#education-contact'
	}
] satisfies readonly NavigationItem[];