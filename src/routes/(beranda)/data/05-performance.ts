
import type { LinkSource } from '$lib/content/media';
import { getDocuments, ppidData } from '$lib/content/public-info';

// 01. DOCUMENT REFERENCES
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });

const documents = getDocuments();
const lakip = documents.find((doc) => doc.id === 'lap-lakip-2025');
const survey = documents.find((doc) => doc.id === 'lap-survei-kepuasan-upt-pekanbaru');

const lakipTarget = lakip
  ? external(lakip.source.url)
  : internal('/informasi-publik?kategori=laporan');

// 02. PERFORMANCE DATA
export const performance = {
  statistics: {
    eyebrow: 'Akuntabilitas Kinerja',
    title: { first: 'Kinerja Nyata', second: 'untuk Publik.' },
    description: 'Data capaian pengawasan spektrum frekuensi radio, pengukuran kualitas layanan, dan sertifikasi publik berdasarkan LAKIP 2025 Balmon Kelas I Pekanbaru.',
    action: { label: 'Unduh LAKIP 2025 Lengkap', target: lakipTarget },
    metricMetaLabel: 'LAKIP 2025',

    // DDD: angka existing dipertahankan; bukan hasil ekstraksi dokumen survei baru.
    metrics: [
      { value: '784 ISR', label: 'Spektrum Termonitor (12 Kab/Kota)', icon: 'radio-tower' },
      { value: '6.360', label: 'Inspeksi Stasiun Radio & Siaran', icon: 'bar-chart-3' },
      { value: '100%', label: 'Penanganan Gangguan Radio (SLA 24 Jam)', icon: 'triangle-alert' },
      { value: '3.92 / 4', label: 'Indeks Kepuasan Masyarakat (IKM A)', icon: 'file-check-2' }
    ],

    chart: {
      eyebrow: 'Kesiapan Sarana SMFR',
      title: 'Ketersediaan Operasional Stasiun Monitor (SLA)',
      year: '2025',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
      placeholder: 'Rata-rata 92% (Target 85%)',

      // DDD: SVG existing dipertahankan, belum dinyatakan sebagai data bulanan terverifikasi.
      areaPath: 'M0 25 C30 25 50 25 63 25 S100 36 127 36 S170 40 190 40 S230 75 254 75 S290 48 318 48 S360 34 382 34 S420 50 445 50 S490 68 509 68 S550 68 572 68 S615 42 700 40 L700 180 L0 180 Z',
      linePath: 'M0 25 C30 25 50 25 63 25 S100 36 127 36 S170 40 190 40 S230 75 254 75 S290 48 318 48 S360 34 382 34 S420 50 445 50 S490 68 509 68 S550 68 572 68 S615 42 700 40'
    },

    distribution: {
      eyebrow: 'Output Layanan Publik',
      title: 'Volume perizinan & sertifikasi',
      year: '2025',
      totalValue: '451',
      totalLabel: 'Total Output',
      gradient: 'conic-gradient(#0874D1 0% 38.8%, #C7942F 38.8% 61.2%, #67C6D2 61.2% 82.7%, #1761A0 82.7% 100%)',
      items: [
        { label: 'SPP BHP Frekuensi (175)', color: '#0874D1' },
        { label: 'Kelulusan UNAR CAT (101)', color: '#C7942F' },
        { label: 'Layanan Nelayan MOTS (97)', color: '#67C6D2' },
        { label: 'Surat Tagihan Piutang (78)', color: '#1761A0' }
      ]
    }
  },

  publicInformation: {
    eyebrow: 'Keterbukaan Informasi',
    description: 'Akses regulasi, standar pelayanan, dan dokumen akuntabilitas resmi.',

    // Empat item existing dipertahankan agar grid tidak berubah.
    items: [
      {
        label: 'PPID Komdigi', description: 'Permohonan informasi publik',
        target: external(ppidData.source.url), icon: 'landmark'
      },
      {
        label: 'Regulasi SFR', description: 'Permenkominfo 1/2022 & Perdirjen 3/2025',
        target: internal('/informasi-publik?kategori=regulasi'), icon: 'scroll-text'
      },
      {
        label: 'Standar Layanan', description: 'Informasi standar pelayanan dan prosedur resmi',
        target: internal('/informasi-publik?kategori=layanan'), icon: 'file-check-2'
      },
      {
        label: 'LAKIP 2025', description: 'Laporan Kinerja Resmi Balmon',
        target: lakipTarget, icon: 'file-text'
      }
    ],

    // Referensi tambahan untuk integrasi UI berikutnya.
    // DDD: tidak menyatakan periode atau nilai IKM dari dokumen yang belum dibaca.
    surveyReport: survey
      ? { label: survey.title, target: external(survey.source.url), verifiedContent: false }
      : null
  }
} as const;

export type PerformanceData = typeof performance;
