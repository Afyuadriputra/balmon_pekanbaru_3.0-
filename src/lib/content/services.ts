export type ServiceItem = {
	id: string;
	slug: string;
	title: string;
	summary: string;
	description: string;
	icon: string;
	featured: boolean;
	homeOrder: number;
	active: boolean;
	requirements?: readonly string[];
	steps?: readonly string[];
	officialUrl?: string;
};

export type ComplaintInfo = {
	title: string;
	eyebrow: string;
	description: string;
	actionLabel: string;
	requiredInformation: readonly string[];
	steps: readonly { title: string; detail: string }[];
	channels: {
		phone: string;
		email: string;
		office: string;
		onlinePortal: string;
	};
};

export type ServiceFaqItem = {
	question: string;
	answer: string;
};

export const servicesData: readonly ServiceItem[] = [
	{
		id: 'pengukuran',
		slug: 'pengukuran',
		title: 'Permohonan Pengukuran Spektrum',
		summary: 'Layanan pengukuran dan monitoring spektrum frekuensi radio.',
		description:
			'Layanan pengukuran teknis parameter pancaran gelombang elektromagnetik, level daya, deviasi frekuensi, dan harmonisa untuk memastikan stasiun radio pemancar beroperasi sesuai spesifikasi teknis izin.',
		icon: 'ruler',
		featured: true,
		homeOrder: 1,
		active: true,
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
		id: 'sertifikasi',
		slug: 'sertifikasi',
		title: 'Sertifikasi & Standardisasi Perangkat',
		summary: 'Informasi dan fasilitasi sertifikasi perangkat telekomunikasi.',
		description:
			'Panduan dan verifikasi kepatuhan sertifikasi alat dan perangkat telekomunikasi (Postel/SDPPI) yang beredar atau digunakan di wilayah Riau guna mencegah radiasi interferensi liar.',
		icon: 'radio',
		featured: true,
		homeOrder: 2,
		active: true,
		requirements: [
			'Dokumen spesifikasi teknis alat / perangkat telekomunikasi',
			'Sertifikat tipe atau laporan hasil uji laboratorium terakreditasi',
			'Label sertifikasi SDPPI pada kemasan dan perangkat'
		],
		officialUrl: 'https://sertifikasi.postel.go.id'
	},
	{
		id: 'konsultasi',
		slug: 'konsultasi',
		title: 'Konsultasi Spektrum Frekuensi',
		summary: 'Konsultasi teknis penggunaan spektrum dan koordinasi frekuensi.',
		description:
			'Layanan asistensi bagi instansi pemerintah, BUMN, swasta, dan masyarakat mengenai ketersediaan kanal frekuensi, perencanaan penempatan antena, serta pencegahan interferensi.',
		icon: 'message-circle',
		featured: true,
		homeOrder: 3,
		active: true,
		requirements: [
			'Identitas pemohon atau perwakilan instansi',
			'Rincian kebutuhan penggunaan jaringan radio telekomunikasi'
		]
	},
	{
		id: 'perizinan',
		slug: 'perizinan',
		title: 'Informasi Perizinan Stasiun Radio (ISR)',
		summary: 'Panduan dan alur perizinan frekuensi radio melalui e-Licensing SDPPI.',
		description:
			'Fasilitasi informasi alur penerbitan, perpanjangan, dan pembayaran Biaya Hak Penggunaan (BHP) Frekuensi Radio melalui sistem perizinan terintegrasi e-Licensing / SIMS Ditjen SDPPI.',
		icon: 'file-text',
		featured: true,
		homeOrder: 4,
		active: true,
		officialUrl: 'https://spectraweb.ditjenpostel.go.id'
	}
];

export const complaintData: ComplaintInfo = {
	eyebrow: 'Layanan Bebas Biaya',
	title: 'Pengaduan Gangguan Frekuensi Radio',
	description:
		'Layanan prioritas penanganan laporan interferensi frekuensi radio untuk menjaga ketertiban, keselamatan penerbangan, maritim, dan keandalan komunikasi publik di Provinsi Riau.',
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
		{
			title: '1. Pemeriksaan Mandiri',
			detail:
				'Pastikan instalasi internal, kabel feeder, konektor, filter, dan antena pemancar Anda dalam kondisi prima.'
		},
		{
			title: '2. Pengumpulan Bukti Awal',
			detail:
				'Catat jam terjadinya interferensi dan rekam sampel audio atau foto tampilan layar spectrum analyzer bila tersedia.'
		},
		{
			title: '3. Penyampaian Laporan',
			detail:
				'Sampaikan laporan resmi melalui email, telepon hotline aduan, atau loket pelayanan Balmon Pekanbaru.'
		},
		{
			title: '4. Observasi & Pelacakan Lapangan',
			detail:
				'Tim teknis Balmon bergerak ke titik lokasi menggunakan stasiun pemonitor bergerak (Mobile Direction Finding).'
		},
		{
			title: '5. Tindakan Penghentian',
			detail:
				'Petugas mengidentifikasi sumber pancaran ilegal dan melakukan penertiban secara terkoordinasi.'
		}
	],
	channels: {
		phone: '(0761) 65735',
		email: 'upt_pekanbaru@postel.go.id',
		office: 'Jl. Soekarno - Hatta No. 244, Arengka Atas, Pekanbaru, Riau 28125',
		onlinePortal: 'https://pelayanan.postel.go.id'
	}
};

export const serviceFaqData: readonly ServiceFaqItem[] = [
	{
		question: 'Apakah penanganan pengaduan gangguan frekuensi dikenakan biaya?',
		answer:
			'Tidak. Seluruh proses observasi, pelacakan lapangan, dan penanganan gangguan frekuensi radio oleh Balmon Pekanbaru tidak dipungut biaya (bebas biaya/gratis).'
	},
	{
		question: 'Siapa yang berhak mengajukan aduan gangguan frekuensi?',
		answer:
			'Setiap pengguna spektrum frekuensi radio yang memiliki Izin Stasiun Radio (ISR) sah dan aktif dari Kementerian Komunikasi dan Digital yang operasionalnya terganggu oleh sinyal liar.'
	},
	{
		question: 'Bagaimana cara mengajukan Izin Stasiun Radio (ISR)?',
		answer:
			'Permohonan ISR diajukan secara daring melalui aplikasi e-Licensing Ditjen SDPPI (spectraweb.ditjenpostel.go.id). Balmon Pekanbaru bertindak dalam verifikasi teknis dan pengawasan di lapangan.'
	},
	{
		question: 'Mengapa penggunaan penguat sinyal (repeater/booster) mandiri dilarang?',
		answer:
			'Repeater tanpa izin memancarkan sinyal bising liar (noise) yang mengacaukan base transceiver station (BTS) operator resmi dan dapat melumpuhkan layanan komunikasi seluler di sekitarnya. Penggunaan repeater ilegal melanggar UU Telekomunikasi.'
	}
];

export function getServices(): readonly ServiceItem[] {
	return servicesData;
}

export function getComplaint(): ComplaintInfo {
	return complaintData;
}

export function getServiceFaq(): readonly ServiceFaqItem[] {
	return serviceFaqData;
}
