import type { SubmenuIconKey } from './navigation-icons';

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
  icon: SubmenuIconKey;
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
      { label: 'Profil Balmon', href: '/profil', icon: 'landmark' },
      { label: 'Tentang Balmon', href: '/profil#tentang', icon: 'info' },
      { label: 'Visi & Misi', href: '/profil#visi-misi', icon: 'target' },
      { label: 'Tugas & Fungsi', href: '/profil#tugas-fungsi', icon: 'list-checks' },
      { label: 'Struktur Organisasi', href: '/profil#struktur-organisasi', icon: 'network' },
      { label: 'Wilayah Kerja', href: '/#work-region', icon: 'map-pinned' }
    ]
  },

  {
    label: 'Layanan',
    href: '/layanan',
    mobileIcon: 'services',
    children: [
      { label: 'Semua Layanan', href: '/layanan', icon: 'layout-grid' },
      { label: 'Portal Layanan Resmi', href: '/layanan#portal-resmi', icon: 'app-window' },
      { label: 'Pengukuran Spektrum', href: '/layanan#pengukuran', icon: 'scan-search' },
      { label: 'Konsultasi', href: '/layanan#konsultasi', icon: 'messages-square' },
      { label: 'Sertifikasi Perangkat', href: '/layanan#sertifikasi', icon: 'badge-check' },
      { label: 'FAQ', href: '/layanan#faq', icon: 'circle-help' },
      {
        label: 'Pengaduan Gangguan',
        href: '/layanan/pengaduan-gangguan',
        icon: 'message-square-warning'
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
        href: '/informasi-publik',
        icon: 'files'
      },
      {
        label: 'PPID',
        href: '/informasi-publik/ppid',
        icon: 'folder-open'
      },
      {
        label: 'Regulasi',
        href: '/informasi-publik?kategori=regulasi',
        icon: 'scale'
      },
      {
        label: 'Standar Layanan',
        href: '/informasi-publik?kategori=layanan',
        icon: 'clipboard-check'
      },
      {
        label: 'Laporan',
        href: '/informasi-publik?kategori=laporan',
        icon: 'file-text'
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
        href: '/publikasi',
        icon: 'panels-top-left'
      },
      {
        label: 'Berita & Kegiatan',
        href: '/publikasi/berita',
        icon: 'newspaper'
      },
      {
        label: 'Edukasi Spektrum',
        href: '/edukasi',
        icon: 'book-open'
      }
    ]
  },

  {
    label: 'Kontak',
    href: '/kontak',
    mobileIcon: 'contact'
  }
] satisfies readonly NavigationItem[];
