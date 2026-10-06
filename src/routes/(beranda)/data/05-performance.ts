import type { LinkSource } from "$lib/content/media";

export const performance = {
  statistics: {
    eyebrow: "Data & Kinerja",
    title: { first: "Transparan", second: "untuk Publik." },
    description:
      "Data kegiatan, pengukuran, gangguan, dan layanan disajikan secara terbuka untuk masyarakat.",
    action: {
      label: "Lihat Semua Data",
      target: { type: "internal", href: "/informasi-publik" } as LinkSource,
    },
    metricMetaLabel: "Data",
    metrics: [
      { value: "—", label: "Kegiatan Monitoring", icon: "radio-tower" },
      { value: "—", label: "Pengukuran & Validasi", icon: "bar-chart-3" },
      { value: "—", label: "Penanganan Gangguan", icon: "triangle-alert" },
      { value: "—", label: "Layanan Publik", icon: "file-check-2" },
    ],
    chart: {
      eyebrow: "Aktivitas Monitoring",
      title: "Tren aktivitas sepanjang tahun",
      year: "2026",
      months: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ],
      placeholder: "Data chart",
      areaPath:
        "M0 128 C35 112 42 132 72 108 S110 118 140 88 S180 116 210 76 S250 104 280 70 S320 98 350 82 S390 110 420 62 S460 92 490 70 S530 105 560 58 S610 90 640 52 S675 70 700 38 L700 180 L0 180 Z",
      linePath:
        "M0 128 C35 112 42 132 72 108 S110 118 140 88 S180 116 210 76 S250 104 280 70 S320 98 350 82 S390 110 420 62 S460 92 490 70 S530 105 560 58 S610 90 640 52 S675 70 700 38",
    },
    distribution: {
      eyebrow: "Jenis Layanan",
      title: "Distribusi layanan",
      year: "2026",
      totalValue: "—",
      totalLabel: "Total",
      gradient:
        "conic-gradient(#0874D1 0 40%, #1761A0 40% 68%, #67C6D2 68% 86%, #C7942F 86% 100%)",
      items: [
        { label: "Pengukuran", color: "#0874D1" },
        { label: "Monitoring", color: "#1761A0" },
        { label: "Penanganan Gangguan", color: "#67C6D2" },
        { label: "Layanan Lainnya", color: "#C7942F" },
      ],
    },
  },
  publicInformation: {
    eyebrow: "Informasi Publik",
    description: "Akses dokumen dan informasi resmi.",
    items: [
      {
        label: "PPID",
        description: "Informasi publik",
        target: {
          type: "internal",
          href: "/informasi-publik/ppid",
        } as LinkSource,
        icon: "landmark",
      },
      {
        label: "Regulasi",
        description: "Dasar hukum",
        target: {
          type: "internal",
          href: "/informasi-publik?kategori=regulasi",
        } as LinkSource,
        icon: "scroll-text",
      },
      {
        label: "SOP",
        description: "Standar layanan",
        target: {
          type: "internal",
          href: "/informasi-publik?kategori=sop",
        } as LinkSource,
        icon: "file-check-2",
      },
      {
        label: "Laporan",
        description: "Dokumen kinerja",
        target: {
          type: "internal",
          href: "/informasi-publik?kategori=laporan",
        } as LinkSource,
        icon: "file-text",
      },
    ],
  },
} as const;

export type PerformanceData = typeof performance;
