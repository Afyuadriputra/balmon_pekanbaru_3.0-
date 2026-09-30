import type { LinkSource } from "$lib/content/media";

export const homeMeta = {
  title: "Balmon Pekanbaru | Monitoring Spektrum Frekuensi Radio",
  description:
    "Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru untuk informasi layanan, monitoring spektrum, informasi publik dan pengaduan gangguan.",
} as const;

export const hero = {
  eyebrow: "Balmon Pekanbaru · KOMDIGI",

  title: "Menjaga Spektrum. Menghubungkan Riau.",

  description:
    "Memantau dan menjaga penggunaan spektrum frekuensi radio untuk mendukung komunikasi yang tertib dan andal.",

  primaryAction: {
    label: "Lihat Layanan",
    target: { type: "internal", href: "/#services" } as LinkSource,
  },

  secondaryAction: {
    label: "Wilayah Kerja",
    target: { type: "internal", href: "/#work-region" } as LinkSource,
  },

  identity: "Spektrum tertib · komunikasi andal",
} as const;

export const quickAccess = [
  {
    label: "Monitoring Spektrum",
    description: "Pantau penggunaan frekuensi",
    target: { type: "internal", href: "/profil/tugas-fungsi" } as LinkSource,
    icon: "waves",
    priority: false,
  },
  {
    label: "Pengawasan Frekuensi",
    description: "Jaga spektrum tetap tertib",
    target: {
      type: "internal",
      href: "/layanan/layanan-frekuensi",
    } as LinkSource,
    icon: "shield-check",
    priority: false,
  },
  {
    label: "Pengaduan Gangguan",
    description: "Laporkan interferensi radio",
    target: {
      type: "internal",
      href: "/layanan/pengaduan-gangguan",
    } as LinkSource,
    icon: "radio-tower",
    priority: true,
  },
  {
    label: "Informasi & FAQ",
    description: "Temukan informasi Balmon",
    target: { type: "internal", href: "/layanan/faq" } as LinkSource,
    icon: "circle-help",
    priority: false,
  },
] as const;

export type HeroData = typeof hero;
export type QuickAccessData = typeof quickAccess;
export type QuickAccessItem = QuickAccessData[number];
