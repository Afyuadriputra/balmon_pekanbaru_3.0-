
import type { ImageMedia, LinkSource } from '$lib/content/media';

import backgroundDesktop from '../sections/01-intro/asset/backround-1.webp';
import backgroundMobile from '../sections/01-intro/asset/backroundmobile-1.webp';

// 01. HELPERS & TYPES
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const image = (src: string): ImageMedia => ({ source: { type: 'file', src }, alt: '' });

type HeroBackground = { desktop: ImageMedia; mobile: ImageMedia };

export type HeroData = {
  eyebrow: string;
  title: { first: string; second: string };
  description: string;
  action: { label: string; target: LinkSource };
  slogan: { label: string; items: readonly string[] };
  background: HeroBackground;
};

export type QuickAccessItem = {
  label: string; description: string; target: LinkSource;
  icon: 'waves' | 'shield-check' | 'radio-tower' | 'circle-help';
  priority: boolean;
};

// 02. PAGE METADATA
export const homeMeta = {
  title: 'Balmon Pekanbaru | Monitoring Spektrum Frekuensi Radio',
  description: 'Informasi layanan, monitoring spektrum, wilayah kerja, dan pengaduan gangguan Balmon Pekanbaru.'
} as const;

// 03. HERO — desain dan konten existing dipertahankan
export const hero = {
  eyebrow: 'Balmon Pekanbaru · KOMDIGI',
  title: { first: 'Spektrum Tertib.', second: 'Riau Terhubung.' },
  description: 'Menjaga spektrum frekuensi radio tetap tertib, aman, dan andal untuk mendukung konektivitas di Riau.',
  action: { label: 'Lihat Layanan', target: internal('/#services') },
  slogan: { label: '3T KOMDIGI', items: ['Terhubung', 'Tumbuh', 'Terjaga'] },
  background: { desktop: image(backgroundDesktop), mobile: image(backgroundMobile) }
} satisfies HeroData;

// 04. QUICK ACCESS — 4 item, layout existing tetap
export const quickAccess = [
  {
    label: 'Monitoring Spektrum', description: 'Pantau penggunaan frekuensi',
    target: internal('/profil#tugas-fungsi'), icon: 'waves', priority: false
  },
  {
    label: 'Perizinan Radio', description: 'Informasi dan akses perizinan ISR',
    target: internal('/layanan'), icon: 'shield-check', priority: false
  },
  {
    label: 'Pengaduan Gangguan', description: 'Laporkan interferensi radio',
    target: internal('/layanan/pengaduan-gangguan'),
    icon: 'radio-tower', priority: true
  },
  {
    label: 'Informasi & FAQ', description: 'Temukan informasi Balmon',
    target: internal('/layanan#faq'), icon: 'circle-help', priority: false
  }
] as const satisfies readonly QuickAccessItem[];

export type QuickAccessData = typeof quickAccess;
