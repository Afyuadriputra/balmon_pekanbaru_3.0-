
import type { ImageMedia, LinkSource } from '$lib/content/media';
import { officialServiceUrls } from '$lib/content/services';
import { contactData } from '$lib/content/contact';

import measurementImage from '../sections/03-services/asset/Measurement.webp';
import certificationImage from '../sections/03-services/asset/Certification.webp';
import consultationImage from '../sections/03-services/asset/Consultation.webp';
import licensingImage from '../sections/03-services/asset/Licensing.webp';
import complaintImage from '../sections/03-services/asset/Complaint.webp';

// 01. HELPERS
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });
const media = (src: string, alt: string): ImageMedia => ({ source: { type: 'file', src }, alt });

// 02. CONTRACTS — backward compatible
export type ServiceBadge = { text: string; variant?: 'gold' | 'blue' | 'slate' };

export type ServiceCardItem = {
  label: string; sublabel: string; description: string; sla: string;
  badge: ServiceBadge; target: LinkSource; icon: string;
  ratio: string; image: ImageMedia;
};

export type ServicesData = {
  dataSource: { documentName: string; publisher: string; url: string; year: number };
  services: {
    heading: { first: string; second: string; prefix: string; accent: string };
    description: string;
    statsHighlight: { ikmScore: string; integrityScore: string; slaResponse: string };
    action: { label: string; target: LinkSource };
    measurement: {
      eyebrow: string; title: string; description: string; scope: string;
      target: LinkSource; ratio: string; image: ImageMedia;
    };
    items: readonly ServiceCardItem[];
  };
  complaint: {
    eyebrow: string; badge: string; label: string; description: string;
    slaNotice: string; actionLabel: string; ariaLabel: string;
    target: LinkSource; ratio: string; image: ImageMedia;
  };
};

// 03. HOMEPAGE DATA
export const services: ServicesData = {
  dataSource: {
    documentName: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',
    publisher: 'Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital RI',
    url: 'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
    year: 2025
  },

  services: {
    heading: { first: 'Cepat,', second: 'Pasti,', prefix: 'dan', accent: 'Berintegritas.' },
    description: 'Layanan publik terintegrasi Balmon Pekanbaru untuk perizinan spektrum, sertifikasi kecakapan operator, serta audit teknis telekomunikasi di Provinsi Riau.',

    // DDD: angka dan SLA existing tidak diubah tanpa dokumen pembanding.
    statsHighlight: {
      ikmScore: '3.92 / 4.00 (Mutu A)',
      integrityScore: '3.96 / 4.00 (Bebas Pungli)',
      slaResponse: 'Maks. 1x24 Jam Penanganan Gangguan'
    },

    action: { label: 'Lihat Seluruh Katalog Layanan', target: internal('/layanan') },

    measurement: {
      eyebrow: 'Layanan Pengawasan Teknis',
      title: 'Pengukuran Parameter & Kualitas Sinyal (QoS)',
      description: 'Pengukuran emisi siaran Radio FM dan TV Digital terestrial, drive test kualitas seluler 4G/5G di 12 Kabupaten/Kota, serta verifikasi koordinat Microwave Link (Program PrimaAksi).',
      scope: '63 Stasiun Siaran Terukur · 2.534 Site Microwave Link Tervalidasi',
      target: internal('/layanan#pengukuran'),
      ratio: '5 : 2',
      image: media(measurementImage, 'Pengukuran parameter teknis spektrum frekuensi radio dan uji drive test seluler di Riau')
    },

    items: [
      {
        label: 'Sertifikasi Operator Radio',
        sublabel: 'UNAR CAT & MOTS Nelayan',
        description: 'Ujian Negara Amatir Radio berbasis komputer (CAT) untuk Izin Amatir Radio (IAR), serta layanan radio nelayan yang memiliki kanal perizinan tersendiri melalui SERENA.',
        sla: 'Portal Perizinan Radio Amatir',
        badge: { text: 'UNAR & MOTS Pesisir', variant: 'blue' },
        target: external(officialServiceUrls.iarIkrap),
        icon: 'radio', ratio: '4 : 3',
        image: media(certificationImage, 'Ujian Negara Amatir Radio CAT dan layanan radio nelayan di Riau')
      },
      {
        label: 'Konsultasi & Asistensi WAYAN',
        sublabel: 'WhatsApp Pelayanan Resmi',
        description: 'Konsultasi mengenai perizinan spektrum, Telekomunikasi Khusus (Telsus), e-Billing ISR, dan informasi pelayanan melalui kontak Balmon Pekanbaru.',
        sla: `Jam Pelayanan: ${contactData.serviceHours.time}`,
        badge: { text: 'Layanan WAYAN', variant: 'gold' },
        target: external(contactData.whatsapp.href),
        icon: 'message-circle', ratio: '4 : 3',
        image: media(consultationImage, 'Layanan konsultasi dan WhatsApp pelayanan Balmon Pekanbaru')
      },
      {
        label: 'Perizinan Stasiun Radio (ISR)',
        sublabel: 'Portal Resmi Perizinan ISR',
        description: 'Akses pengajuan dan pengelolaan Izin Stasiun Radio melalui portal resmi. Informasi tagihan dan pembayaran BHP Frekuensi Radio tersedia pada layanan Billing ISR terpisah.',
        sla: 'Akses Portal Perizinan Resmi',
        badge: { text: 'Perizinan ISR', variant: 'slate' },
        target: external(officialServiceUrls.isr),
        icon: 'file-text', ratio: '4 : 3',
        image: media(licensingImage, 'Portal perizinan resmi Izin Stasiun Radio')
      }
    ]
  },

  complaint: {
    eyebrow: 'Layanan Perlindungan Frekuensi',
    badge: 'Prioritas Keselamatan 24 Jam',
    label: 'Pengaduan Gangguan Spektrum (Harmful Interference)',
    description: 'Proteksi hukum dan teknis terhadap gangguan frekuensi radio merugikan pada dinas penerbangan (VHF/HF), dinas maritim Selat Malaka, operator seluler, dan jaringan kebencanaan.',
    // DDD: klaim SLA existing masih perlu konfirmasi SOP resmi.
    slaNotice: 'Wajib ditindaklanjuti dalam waktu 1 x 24 jam kerja sesuai SOP Ditjen Infrastruktur Digital.',
    actionLabel: 'Laporkan Gangguan Frekuensi',
    ariaLabel: 'Laporkan gangguan spektrum frekuensi radio resmi',
    target: internal('/layanan/pengaduan-gangguan'),
    ratio: '5 : 2',
    image: media(complaintImage, 'Penanganan gangguan frekuensi penerbangan, maritim, dan telekomunikasi di Riau')
  }
};

// 04. ADDITIONAL OFFICIAL ROUTES — untuk integrasi katalog berikutnya
export const homepageServicePortals = {
  iarIkrap: external(officialServiceUrls.iarIkrap),
  serena: external(officialServiceUrls.serena),
  isr: external(officialServiceUrls.isr),
  billing: external(officialServiceUrls.billing),
  gangguan: external(officialServiceUrls.gangguan),
  whatsapp: external(contactData.whatsapp.href)
} as const;
