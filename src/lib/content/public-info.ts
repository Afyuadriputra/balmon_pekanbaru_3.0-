export type DocumentCategory = 'regulasi' | 'sop' | 'laporan';

export type PublicDocument = {
	id: string;
	title: string;
	category: DocumentCategory;
	year: string;
	number?: string;
	description: string;
	fileUrl?: string;
};

export type PpidInfo = {
	title: string;
	eyebrow: string;
	description: string;
	legalBasis: string;
	procedures: readonly { step: string; detail: string }[];
	rights: readonly string[];
	contact: {
		officer: string;
		email: string;
		phone: string;
		deskLocation: string;
	};
};

export const publicDocumentsData: readonly PublicDocument[] = [
	{
		id: 'reg-01',
		title: 'Undang-Undang Nomor 36 Tahun 1999 tentang Telekomunikasi',
		category: 'regulasi',
		year: '1999',
		number: 'UU No. 36/1999',
		description: 'Dasar hukum pokok penyelenggaraan telekomunikasi dan pengelolaan spektrum frekuensi radio di Indonesia.'
	},
	{
		id: 'reg-02',
		title: 'Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
		category: 'regulasi',
		year: '2008',
		number: 'UU No. 14/2008',
		description: 'Landasan hukum kewajiban badan publik dalam memberikan akses informasi publik bagi masyarakat.'
	},
	{
		id: 'reg-03',
		title: 'Peraturan Pemerintah Nomor 46 Tahun 2021 tentang Pos, Telekomunikasi, dan Penyiaran',
		category: 'regulasi',
		year: '2021',
		number: 'PP No. 46/2021',
		description: 'Regulasi pelaksanaan sektor pos, telekomunikasi, dan penyiaran pasca harmonisasi peraturan perundang-undangan.'
	},
	{
		id: 'reg-04',
		title: 'Peraturan Menteri Kominfo tentang Tabel Alokasi Spektrum Frekuensi Radio Indonesia',
		category: 'regulasi',
		year: '2022',
		number: 'Permenkominfo TASFRI',
		description: 'Alokasi dan penetapan pita-pita frekuensi radio untuk berbagai dinas radio di Indonesia.'
	},
	{
		id: 'sop-01',
		title: 'SOP Penanganan Gangguan Spektrum Frekuensi Radio',
		category: 'sop',
		year: '2024',
		number: 'SOP/BALMON-PKU/01',
		description: 'Standar Prosedur Operasional verifikasi, pelacakan lapangan, dan terminasi interferensi frekuensi radio.'
	},
	{
		id: 'sop-02',
		title: 'SOP Pengukuran Teknis Parameter Frekuensi Radio',
		category: 'sop',
		year: '2024',
		number: 'SOP/BALMON-PKU/02',
		description: 'Standar Prosedur Operasional kalibrasi dan pengukuran radiasi elektromagnetik stasiun radio pemancar.'
	},
	{
		id: 'sop-03',
		title: 'SOP Layanan Informasi Publik dan Pengaduan Masyarakat',
		category: 'sop',
		year: '2023',
		number: 'SOP/BALMON-PKU/03',
		description: 'Standar penerimaan, pemrosesan, dan penyerahan informasi kepada pemohon informasi publik.'
	},
	{
		id: 'lap-01',
		title: 'Laporan Kinerja Instansi Pemerintah (LAKIP) Balmon Pekanbaru',
		category: 'laporan',
		year: '2025',
		number: 'LAKIP-2025',
		description: 'Akuntabilitas kinerja dan capaian target strategis pengawasan spektrum Balmon Pekanbaru.'
	},
	{
		id: 'lap-02',
		title: 'Rencana Kerja dan Anggaran (RKA) Balmon Pekanbaru',
		category: 'laporan',
		year: '2025',
		number: 'RENJA-2025',
		description: 'Rencana program dan prioritas kerja pengawasan frekuensi radio di wilayah Provinsi Riau.'
	},
	{
		id: 'lap-03',
		title: 'Ringkasan Laporan Tahunan Monitoring & Penertiban Spektrum',
		category: 'laporan',
		year: '2024',
		number: 'LAP-TAHUNAN-2024',
		description: 'Dokumentasi hasil operasi penertiban dan pemantauan spektrum frekuensi radio sepanjang tahun.'
	}
];

export const ppidData: PpidInfo = {
	eyebrow: 'Keterbukaan Informasi Publik',
	title: 'PPID Balmon Pekanbaru',
	description:
		'Pejabat Pengelola Informasi dan Dokumentasi (PPID) Pelaksana Balmon Pekanbaru melayani permohonan informasi publik secara transparan, akuntabel, dan bebas pungutan liar sesuai amanat UU No. 14 Tahun 2008.',
	legalBasis: 'Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
	procedures: [
		{
			step: '1. Pengajuan Permohonan',
			detail: 'Pemohon menyampaikan permohonan informasi dengan melampirkan fotokopi/scan KTP dan formulir permohonan yang telah diisi lengkap.'
		},
		{
			step: '2. Verifikasi Dokumen',
			detail: 'Petugas PPID memeriksa kelengkapan persyaratan dan mencatat permohonan dalam buku register resmi dalam waktu 1 hari kerja.'
		},
		{
			step: '3. Pemrosesan Informasi',
			detail: 'PPID memproses ketersediaan dokumen yang diminta dalam tenggat waktu maksimal 10 (sepuluh) hari kerja, dapat diperpanjang 7 hari kerja dengan pemberitahuan tertulis.'
		},
		{
			step: '4. Penyerahan Informasi',
			detail: 'Pemohon menerima informasi yang diminta atau surat keputusan penolakan apabila informasi termasuk dalam kategori yang dikecualikan menurut undang-undang.'
		}
	],
	rights: [
		'Melihat dan mengetahui informasi publik yang tidak dikecualikan.',
		'Menghadiri pertemuan publik yang terbuka untuk umum.',
		'Mendapatkan salinan informasi publik melalui permohonan resmi.',
		'Mengajukan keberatan dan sengketa informasi ke Komisi Informasi bila permohonan tidak direspons secara patut.'
	],
	contact: {
		officer: 'Petugas Layanan PPID Pelaksana Balmon Pekanbaru',
		email: 'upt_pekanbaru@postel.go.id',
		phone: '(0761) 65735',
		deskLocation: 'Meja Layanan PPID, Kantor Balmon Pekanbaru, Jl. Soekarno - Hatta No. 244, Pekanbaru'
	}
};

export function getPublicInformation() {
	return {
		eyebrow: 'Informasi Publik',
		title: 'Transparansi & Keterbukaan Informasi',
		description:
			'Akses resmi ke regulasi, standar operasional prosedur, dan laporan kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru.'
	};
}

export function getDocuments(category?: string): readonly PublicDocument[] {
	if (!category) return publicDocumentsData;
	return publicDocumentsData.filter((doc) => doc.category === category);
}

export function getPpid(): PpidInfo {
	return ppidData;
}

