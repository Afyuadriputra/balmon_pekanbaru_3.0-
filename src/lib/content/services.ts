
import { contactData } from './contact';

// 01. OFFICIAL REGISTRY — tautan dari Linktree Sarpel
export const sarpelSource = {
  label: 'Daftar Link Pelayanan Balmon Pekanbaru',
  url: 'https://linktr.ee/sarpel.balmon.pku'
} as const;

export const officialServiceUrls = {
  panduan: 'https://pelayanansdppi.postel.go.id/panduan-tutorial',
  telsus: 'https://telsus.komdigi.go.id/login',
  maritim: 'https://isr-maritim.komdigi.go.id/',
  isr: 'https://isr.postel.go.id/',
  billing: 'https://billing-isr.komdigi.go.id/',
  gangguan: 'https://laporgangguansfr.postel.go.id/',
  iarIkrap: 'https://iar-ikrap.postel.go.id/',
  serena: 'https://serena.postel.go.id/'
} as const;

export type OfficialServiceCategory =
  | 'panduan' | 'perizinan' | 'pembayaran' | 'pengaduan' | 'nelayan';

export type OfficialServiceLink = {
  id: string; title: string; category: OfficialServiceCategory;
  url: string; sourceUrl: string;
};

const portal = (
  id: string, title: string, category: OfficialServiceCategory, url: string
): OfficialServiceLink => ({ id, title, category, url, sourceUrl: sarpelSource.url });

export const officialServiceLinks: readonly OfficialServiceLink[] = [
  portal('panduan', 'Panduan Pelayanan SDPPI', 'panduan', officialServiceUrls.panduan),
  portal('telsus', 'Perizinan Telekomunikasi Khusus', 'perizinan', officialServiceUrls.telsus),
  portal('maritim', 'Perizinan Service Maritim', 'perizinan', officialServiceUrls.maritim),
  portal('isr', 'Perizinan Stasiun Radio', 'perizinan', officialServiceUrls.isr),
  portal('billing', 'Billing Izin Stasiun Radio', 'pembayaran', officialServiceUrls.billing),
  portal('gangguan', 'Aplikasi Trouble Ticket Gangguan SFR', 'pengaduan', officialServiceUrls.gangguan),
  portal('iar-ikrap', 'Perizinan Amatir Radio dan Komunikasi Antar Penduduk', 'perizinan', officialServiceUrls.iarIkrap),
  portal('serena', 'Perizinan Service Maritime Nelayan', 'nelayan', officialServiceUrls.serena)
];

// 02. TYPES — kontrak lama dipertahankan
export type ServiceItem = {
  id: string; slug: string; title: string; summary: string;
  description: string; icon: string; featured: boolean;
  homeOrder: number; active: boolean;
  requirements?: readonly string[]; steps?: readonly string[];
  officialUrl?: string;
};

export type ComplaintInfo = {
  title: string; eyebrow: string; description: string; actionLabel: string;
  requiredInformation: readonly string[];
  steps: readonly { title: string; detail: string }[];
  channels: { phone: string; email: string; office: string; onlinePortal: string };
};

export type ServiceFaqItem = { question: string; answer: string };

// 03. EXISTING SERVICE CATALOG — tidak menghapus layanan lama
export const servicesData: readonly ServiceItem[] = [
  {
    id: 'pengukuran', slug: 'pengukuran', title: 'Permohonan Pengukuran Spektrum',
    summary: 'Layanan pengukuran dan monitoring spektrum frekuensi radio.',
    description: 'Layanan pengukuran teknis parameter pancaran gelombang elektromagnetik, level daya, deviasi frekuensi, dan harmonisa untuk memastikan stasiun radio pemancar beroperasi sesuai spesifikasi teknis izin.',
    icon: 'ruler', featured: true, homeOrder: 1, active: true,
    requirements: [
      'Memiliki Izin Stasiun Radio (ISR) yang masih berlaku',
      'Surat permohonan resmi dari instansi / badan hukum pemegang izin',
      'Data teknis perangkat pemancar dan titik koordinat stasiun'
    ],
    steps: [
      'Pengajuan surat permohonan pengukuran ke Balmon Pekanbaru',
      'Verifikasi dokumen dan penjadwalan tim teknis lapangan',
      'Pelaksanaan pengukuran menggunakan alat ukur terkalibrasi',
      'Penerbitan Berita Acara / Laporan Hasil Pengukuran (LHP)'
    ]
  },
  {
    id: 'sertifikasi', slug: 'sertifikasi', title: 'Sertifikasi & Standardisasi Perangkat',
    summary: 'Informasi dan fasilitasi sertifikasi perangkat telekomunikasi.',
    description: 'Panduan dan verifikasi kepatuhan sertifikasi alat dan perangkat telekomunikasi (Postel/SDPPI) yang beredar atau digunakan di wilayah Riau guna mencegah radiasi interferensi liar.',
    icon: 'radio', featured: true, homeOrder: 2, active: true,
    requirements: [
      'Dokumen spesifikasi teknis alat / perangkat telekomunikasi',
      'Sertifikat tipe atau laporan hasil uji laboratorium terakreditasi',
      'Label sertifikasi SDPPI pada kemasan dan perangkat'
    ],
    officialUrl: 'https://sertifikasi.postel.go.id'
  },
  {
    id: 'konsultasi', slug: 'konsultasi', title: 'Konsultasi Spektrum Frekuensi',
    summary: 'Konsultasi teknis penggunaan spektrum dan koordinasi frekuensi.',
    description: 'Layanan asistensi bagi instansi pemerintah, BUMN, swasta, dan masyarakat mengenai ketersediaan kanal frekuensi, perencanaan penempatan antena, serta pencegahan interferensi.',
    icon: 'message-circle', featured: true, homeOrder: 3, active: true,
    requirements: [
      'Identitas pemohon atau perwakilan instansi',
      'Rincian kebutuhan penggunaan jaringan radio telekomunikasi'
    ],
    officialUrl: contactData.whatsapp.href
  },
  {
    id: 'perizinan', slug: 'perizinan', title: 'Informasi Perizinan Stasiun Radio (ISR)',
    summary: 'Panduan dan alur perizinan frekuensi radio melalui e-Licensing SDPPI.',
    description: 'Fasilitasi informasi alur penerbitan, perpanjangan, dan pembayaran Biaya Hak Penggunaan (BHP) Frekuensi Radio melalui sistem perizinan terintegrasi e-Licensing / SIMS Ditjen SDPPI.',
    icon: 'file-text', featured: true, homeOrder: 4, active: true,
    officialUrl: officialServiceUrls.isr
  }
];

// 04. COMPLAINT — portal disinkronkan, prosedur existing dipertahankan
export const complaintData: ComplaintInfo = {
  eyebrow: 'Layanan Bebas Biaya',
  title: 'Pengaduan Gangguan Frekuensi Radio',
  description: 'Layanan prioritas penanganan laporan interferensi frekuensi radio untuk menjaga ketertiban, keselamatan penerbangan, maritim, dan keandalan komunikasi publik di Provinsi Riau.',
  actionLabel: 'Hubungi Kanal Aduan',
  requiredInformation: [
    'Identitas resmi pelapor dan kontak penanggung jawab teknis stasiun radio',
    'Nomor Izin Stasiun Radio (ISR) yang sah dan masih aktif',
    'Frekuensi kerja yang mengalami gangguan (misal: 121.5 MHz, 850 MHz, dll.)',
    'Lokasi stasiun pemancar dan area sebaran terjadinya interferensi',
    'Karakteristik gangguan (bunyi dengung, siaran tumpang tindih, intermodulasi, atau sinyal mati total)',
    'Waktu dan durasi terjadinya gangguan (terus-menerus atau waktu tertentu)'
  ],
  steps: [
    { title: '1. Pemeriksaan Mandiri', detail: 'Pastikan instalasi internal, kabel feeder, konektor, filter, dan antena pemancar Anda dalam kondisi prima.' },
    { title: '2. Pengumpulan Bukti Awal', detail: 'Catat jam terjadinya interferensi dan rekam sampel audio atau foto tampilan layar spectrum analyzer bila tersedia.' },
    { title: '3. Penyampaian Laporan', detail: 'Sampaikan laporan resmi melalui email, telepon hotline aduan, atau loket pelayanan Balmon Pekanbaru.' },
    { title: '4. Observasi & Pelacakan Lapangan', detail: 'Tim teknis Balmon bergerak ke titik lokasi menggunakan stasiun pemonitor bergerak (Mobile Direction Finding).' },
    { title: '5. Tindakan Penghentian', detail: 'Petugas mengidentifikasi sumber pancaran ilegal dan melakukan penertiban secara terkoordinasi.' }
  ],
  channels: {
    phone: contactData.phone.label,
    email: contactData.email.label,
    office: `${contactData.address.text} ${contactData.address.postalCode}`,
    onlinePortal: officialServiceUrls.gangguan
  }
};

// 05. FAQ — URL lama diganti menggunakan sumber terpusat
export const serviceFaqData: readonly ServiceFaqItem[] = [
  {
    question: 'Apakah penanganan pengaduan gangguan frekuensi dikenakan biaya?',
    answer: 'Tidak. Seluruh proses observasi, pelacakan lapangan, dan penanganan gangguan frekuensi radio oleh Balmon Pekanbaru tidak dipungut biaya (bebas biaya/gratis).'
  },
  {
    question: 'Siapa yang berhak mengajukan aduan gangguan frekuensi?',
    answer: 'Setiap pengguna spektrum frekuensi radio yang memiliki Izin Stasiun Radio (ISR) sah dan aktif dari Kementerian Komunikasi dan Digital yang operasionalnya terganggu oleh sinyal liar.'
  },
  {
    question: 'Bagaimana cara mengajukan Izin Stasiun Radio (ISR)?',
    answer: `Permohonan ISR diajukan melalui portal resmi ${officialServiceUrls.isr}. Informasi tata cara penggunaan sistem dapat dilihat melalui ${officialServiceUrls.panduan}.`
  },
  {
    question: 'Mengapa penggunaan penguat sinyal (repeater/booster) mandiri dilarang?',
    answer: 'Repeater tanpa izin memancarkan sinyal bising liar (noise) yang mengacaukan base transceiver station (BTS) operator resmi dan dapat melumpuhkan layanan komunikasi seluler di sekitarnya. Penggunaan repeater ilegal melanggar UU Telekomunikasi.'
  }
];

// 06. PUBLIC API — backward compatible
export const getServices = (): readonly ServiceItem[] => servicesData;
export const getComplaint = (): ComplaintInfo => complaintData;
export const getServiceFaq = (): readonly ServiceFaqItem[] => serviceFaqData;

export const getOfficialServiceLinks = (category?: OfficialServiceCategory): readonly OfficialServiceLink[] =>
  category ? officialServiceLinks.filter((item) => item.category === category) : officialServiceLinks;
