export type MobileNavIcon =
  | 'house'
  | 'building'
  | 'services'
  | 'documents'
  | 'news'
  | 'contact';

export type NavigationChild = {
  label: string;
  href: string;
};

export type NavigationItem = {
  label: string;
  href: string;
  mobileIcon: MobileNavIcon;
  children?: readonly NavigationChild[];
};

export const navigation = [
  {
    label: 'Beranda',
    href: '/',
    mobileIcon: 'house'
  },

  {
    label: 'Profil',
    href: '/profil',
    mobileIcon: 'building',
    children: [
      { label: 'Profil Balmon', href: '/profil' },
      { label: 'Tentang Balmon', href: '/profil#tentang' },
      { label: 'Visi & Misi', href: '/profil#visi-misi' },
      { label: 'Tugas & Fungsi', href: '/profil#tugas-fungsi' },
      { label: 'Struktur Organisasi', href: '/profil#struktur-organisasi' },
      { label: 'Wilayah Kerja', href: '/#work-region' }
    ]
  },

  {
    label: 'Layanan',
    href: '/layanan',
    mobileIcon: 'services',
    children: [
      { label: 'Semua Layanan', href: '/layanan' },
      { label: 'Portal Layanan Resmi', href: '/layanan#portal-resmi' },
      { label: 'Pengukuran Spektrum', href: '/layanan#pengukuran' },
      { label: 'Konsultasi', href: '/layanan#konsultasi' },
      { label: 'Sertifikasi Perangkat', href: '/layanan#sertifikasi' },
      { label: 'FAQ', href: '/layanan#faq' },
      {
        label: 'Pengaduan Gangguan',
        href: '/layanan/pengaduan-gangguan'
      }
    ]
  },

  {
    label: 'Informasi Publik',
    href: '/informasi-publik',
    mobileIcon: 'documents',
    children: [
      {
        label: 'Informasi Publik',
        href: '/informasi-publik'
      },
      {
        label: 'PPID',
        href: '/informasi-publik/ppid'
      },
      {
        label: 'Regulasi',
        href: '/informasi-publik?kategori=regulasi'
      },
      {
        label: 'Standar Layanan',
        href: '/informasi-publik?kategori=layanan'
      },
      {
        label: 'Laporan',
        href: '/informasi-publik?kategori=laporan'
      }
    ]
  },

  {
    label: 'Publikasi',
    href: '/publikasi',
    mobileIcon: 'news',
    children: [
      {
        label: 'Portal Publikasi',
        href: '/publikasi'
      },
      {
        label: 'Berita & Kegiatan',
        href: '/publikasi/berita'
      },
      {
        label: 'Edukasi Spektrum',
        href: '/edukasi'
      }
    ]
  },

  {
    label: 'Kontak',
    href: '/kontak',
    mobileIcon: 'contact'
  }
] satisfies readonly NavigationItem[];
