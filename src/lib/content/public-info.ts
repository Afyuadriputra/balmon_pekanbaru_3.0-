
export type DocumentCategory = 'regulasi' | 'layanan' | 'laporan';

export type OfficialSource = {
  label: string; publisher: string; url: string;
};

export type PublicDocument = {
  id: string; title: string; category: DocumentCategory;
  year: string; number?: string; description: string;
  source: OfficialSource; fileUrl?: string;
};

export type PpidInfo = {
  eyebrow: string; title: string; description: string; legalBasis: string;
  procedures: readonly { step: string; detail: string }[];
  rights: readonly string[];
  contact: { officer: string; email: string; phone: string; deskLocation: string };
  source: OfficialSource;
};

// 01. SOURCE REGISTRY
const source = {
  jdihKomdigi: { label: 'JDIH Kemkomdigi', publisher: 'Kementerian Komunikasi dan Digital' },
  bpk: { label: 'Database Peraturan BPK', publisher: 'Badan Pemeriksa Keuangan Republik Indonesia' },
  djpp: { label: 'Database Peraturan Perundang-undangan', publisher: 'Direktorat Jenderal Peraturan Perundang-undangan' },
  djid: { label: 'Direktorat Jenderal Infrastruktur Digital', publisher: 'Kementerian Komunikasi dan Digital' },
  eppid: { label: 'ePPID Kemkomdigi', publisher: 'Kementerian Komunikasi dan Digital' },
  sarpel: { label: 'Daftar Link Pelayanan Balmon Pekanbaru', publisher: 'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru' }
} as const;

// 02. EXISTING DOCUMENTS + NEW SARPEL REFERENCES
export const publicDocumentsData: readonly PublicDocument[] = [
  {
    id: 'layanan-sosialisasi-2026', title: 'Sosialisasi Tahun 2026',
    category: 'layanan', year: '2026',
    description: 'Folder materi sosialisasi tahun 2026 yang tercantum pada daftar tautan pelayanan Balmon Pekanbaru.',
    source: {
      ...source.sarpel,
      url: 'https://drive.google.com/drive/folders/15cmOA-3zS3waldyrNESC_OPDb5Grx834?usp=sharing'
    }
  },
  {
    id: 'reg-uu-36-1999',
    title: 'Undang-Undang Nomor 36 Tahun 1999 tentang Telekomunikasi',
    category: 'regulasi', year: '1999', number: 'UU No. 36 Tahun 1999',
    description: 'Dasar hukum penyelenggaraan telekomunikasi di Indonesia.',
    source: { ...source.jdihKomdigi, url: 'https://jdih.komdigi.go.id/produk_hukum/view/id/564/t/undangundang%2Bnomor%2B36%2Btahun%2B1999' }
  },
  {
    id: 'reg-uu-14-2008',
    title: 'Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
    category: 'regulasi', year: '2008', number: 'UU No. 14 Tahun 2008',
    description: 'Mengatur hak memperoleh informasi serta kewajiban badan publik dalam penyediaan informasi publik.',
    source: { ...source.bpk, url: 'https://peraturan.bpk.go.id/Details/39047/uu-no-14-tahun2008' }
  },
  {
    id: 'reg-pp-61-2010',
    title: 'Peraturan Pemerintah Nomor 61 Tahun 2010 tentang Pelaksanaan UU Keterbukaan Informasi Publik',
    category: 'regulasi', year: '2010', number: 'PP No. 61 Tahun 2010',
    description: 'Peraturan pelaksanaan Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik.',
    source: { ...source.djpp, url: 'https://peraturan.go.id/id/pp-no-61-tahun-2010' }
  },
  {
    id: 'reg-pp-46-2021',
    title: 'Peraturan Pemerintah Nomor 46 Tahun 2021 tentang Pos, Telekomunikasi, dan Penyiaran',
    category: 'regulasi', year: '2021', number: 'PP No. 46 Tahun 2021',
    description: 'Mengatur penyelenggaraan pos, telekomunikasi, penggunaan spektrum frekuensi radio, dan penyiaran.',
    source: { ...source.bpk, url: 'https://peraturan.bpk.go.id/Details/161970/pp-no-46-tahun-2021' }
  },
  {
    id: 'reg-permen-8-2026',
    title: 'Peraturan Menteri Komunikasi dan Digital Nomor 8 Tahun 2026 tentang Tabel Alokasi Spektrum Frekuensi Radio Indonesia',
    category: 'regulasi', year: '2026', number: 'Permen Komdigi No. 8 Tahun 2026',
    description: 'Ketentuan Tabel Alokasi Spektrum Frekuensi Radio Indonesia yang berstatus berlaku.',
    source: {
      ...source.jdihKomdigi,
      url: 'https://jdih.komdigi.go.id/produk_hukum/view/id/1005/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B8%2Btahun%2B2026'
    }
  },
  {
    id: 'layanan-penanganan-gangguan',
    title: 'Prosedur Penanganan Gangguan Spektrum Frekuensi Radio',
    category: 'layanan', year: '2026',
    description: 'Informasi resmi mengenai prosedur penanganan gangguan spektrum frekuensi radio.',
    source: { ...source.djid, url: 'https://infradigital.komdigi.go.id/artikel-monitoring-spektrum-frekuensi-radio-prosedur-penanganan-gangguan-11-610' }
  },
  {
    id: 'layanan-standar-pelayanan',
    title: 'Standar Pelayanan Direktorat Jenderal Infrastruktur Digital',
    category: 'layanan', year: '2026',
    description: 'Halaman resmi standar pelayanan spektrum frekuensi radio dan layanan terkait.',
    source: { ...source.djid, url: 'https://infradigital.komdigi.go.id/artikel-standar-pelayanan-116-5241' }
  },
  {
    id: 'lap-lakip-2025',
    title: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2025',
    category: 'laporan', year: '2025',
    description: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025.',
    source: { ...source.djid, url: 'https://infradigital.komdigi.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84' }
  },
  {
    id: 'lap-lakip-2024',
    title: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2024',
    category: 'laporan', year: '2024',
    description: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2024.',
    source: { ...source.djid, url: 'https://infradigital.komdigi.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84' }
  }
];

// 03. PPID — tetap menggunakan data existing
export const ppidData: PpidInfo = {
  eyebrow: 'Keterbukaan Informasi Publik',
  title: 'PPID Kementerian Komunikasi dan Digital',
  description: 'Layanan resmi Kementerian Komunikasi dan Digital untuk mengakses serta mengajukan permintaan informasi publik.',
  legalBasis: 'Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
  procedures: [
    { step: '1. Akses layanan ePPID', detail: 'Buka layanan Permintaan Informasi pada portal resmi ePPID Kementerian Komunikasi dan Digital.' },
    { step: '2. Lengkapi informasi permohonan', detail: 'Isi identitas pemohon serta informasi yang dibutuhkan sesuai formulir resmi permintaan informasi publik.' },
    { step: '3. Pilih cara memperoleh informasi', detail: 'Formulir resmi menyediakan pilihan cara memperoleh dan menerima informasi sesuai kanal yang tersedia.' }
  ],
  rights: [
    'Memperoleh informasi publik sesuai ketentuan peraturan perundang-undangan.',
    'Mendapatkan salinan informasi publik melalui permintaan informasi.',
    'Mengajukan keberatan atau penyelesaian sengketa informasi sesuai mekanisme yang berlaku.'
  ],
  contact: {
    officer: 'PPID Kementerian Komunikasi dan Digital',
    email: 'pelayanan@mail.komdigi.go.id',
    phone: '0811-56-3344',
    deskLocation: 'Gedung B Lantai 1, Kementerian Komunikasi dan Digital, Jl. Medan Merdeka Barat No. 9, Jakarta Pusat'
  },
  source: { ...source.eppid, url: 'https://eppid.komdigi.go.id/beranda' }
};

// 04. PUBLIC API — backward compatible
export const getPublicInformation = () => ({
  eyebrow: 'Informasi Publik',
  title: 'Transparansi & Keterbukaan Informasi',
  description: 'Akses regulasi, standar layanan, laporan kinerja, dan sumber informasi resmi pemerintah.'
});

export const getDocuments = (category?: DocumentCategory): readonly PublicDocument[] =>
  category ? publicDocumentsData.filter((doc) => doc.category === category) : publicDocumentsData;

export const isDocumentCategory = (value: string | null): value is DocumentCategory =>
  value === 'regulasi' || value === 'layanan' || value === 'laporan';

export const getPpid = (): PpidInfo => ppidData;
