import type { LinkSource } from "$lib/content/media";

export const performance = {
  statistics: {
    eyebrow: "Akuntabilitas Kinerja",
    title: { first: "Kinerja Nyata", second: "untuk Publik." },
    description:
      "Data capaian pengawasan spektrum frekuensi radio, pengukuran kualitas layanan, dan sertifikasi publik berdasarkan LAKIP 2025 Balmon Kelas I Pekanbaru.",
    action: {
      label: "Unduh LAKIP 2025 Lengkap",
      target: {
        type: "external",
        href: "https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84",
      } as LinkSource,
    },
    metricMetaLabel: "LAKIP 2025",
    metrics: [
      { value: "784 ISR", label: "Spektrum Termonitor (12 Kab/Kota)", icon: "radio-tower" },
      { value: "6.360", label: "Inspeksi Stasiun Radio & Siaran", icon: "bar-chart-3" },
      { value: "100%", label: "Penanganan Gangguan Radio (SLA 24 Jam)", icon: "triangle-alert" },
      { value: "3.92 / 4", label: "Indeks Kepuasan Masyarakat (IKM A)", icon: "file-check-2" },
    ],
    chart: {
      eyebrow: "Kesiapan Sarana SMFR",
      title: "Ketersediaan Operasional Stasiun Monitor (SLA)",
      year: "2025",
      months: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ],
      placeholder: "Rata-rata 92% (Target 85%)",
      // Path disesuaikan dengan data SLA bulanan: Jan 100% s.d. Jun 88.8% s.d. Des 96.4%
      areaPath:
        "M0 25 C30 25 50 25 63 25 S100 36 127 36 S170 40 190 40 S230 75 254 75 S290 48 318 48 S360 34 382 34 S420 50 445 50 S490 68 509 68 S550 68 572 68 S615 42 700 40 L700 180 L0 180 Z",
      linePath:
        "M0 25 C30 25 50 25 63 25 S100 36 127 36 S170 40 190 40 S230 75 254 75 S290 48 318 48 S360 34 382 34 S420 50 445 50 S490 68 509 68 S550 68 572 68 S615 42 700 40",
    },
    distribution: {
      eyebrow: "Output Layanan Publik",
      title: "Volume perizinan & sertifikasi",
      year: "2025",
      totalValue: "451",
      totalLabel: "Total Output",
      // Proporsi: SPP BHP 38.8%, UNAR CAT 22.4%, MOTS/IKRAN 21.5%, Surat Tagihan 17.3%
      gradient:
        "conic-gradient(#0874D1 0% 38.8%, #C7942F 38.8% 61.2%, #67C6D2 61.2% 82.7%, #1761A0 82.7% 100%)",
      items: [
        { label: "SPP BHP Frekuensi (175)", color: "#0874D1" },
        { label: "Kelulusan UNAR CAT (101)", color: "#C7942F" },
        { label: "Layanan Nelayan MOTS (97)", color: "#67C6D2" },
        { label: "Surat Tagihan Piutang (78)", color: "#1761A0" },
      ],
    },
  },
  publicInformation: {
    eyebrow: "Keterbukaan Informasi",
    description: "Akses regulasi, standar pelayanan, dan dokumen akuntabilitas resmi.",
    items: [
      {
        label: "PPID Komdigi",
        description: "Permohonan informasi publik",
        target: {
          type: "external",
          href: "https://ppid.komdigi.go.id",
        } as LinkSource,
        icon: "landmark",
      },
      {
        label: "Regulasi SFR",
        description: "Permenkominfo 1/2022 & Perdirjen 3/2025",
        target: {
          type: "internal",
          href: "/informasi-publik?kategori=regulasi",
        } as LinkSource,
        icon: "scroll-text",
      },
      {
        label: "Standar Layanan",
        description: "SOP UNAR, MOTS & Trouble Ticket",
        target: {
          type: "internal",
          href: "/informasi-publik?kategori=layanan",
        } as LinkSource,
        icon: "file-check-2",
      },
      {
        label: "LAKIP 2025",
        description: "Laporan Kinerja Resmi Balmon",
        target: {
          type: "external",
          href: "https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84",
        } as LinkSource,
        icon: "file-text",
      },
    ],
  },
} as const;

export type PerformanceData = typeof performance;