export type DataSource = {
	title: string;
	documentName: string;
	url: string;
	year: number;
	publisher: string;
};

export type OrganizationLeader = {
	name: string;
	role: string;
	grade: string;
};

export type PublicMetric = {
	label: string;
	value: string;
	caption: string;
	highlight?: boolean;
};

export type OperationalFunction = {
	code: string;
	title: string;
	description: string;
};

export type ProfileData = {
	eyebrow: string;
	name: string;
	parentAgency: string;
	about: string;
	vision: string;
	missions: readonly string[];
	dataSource: DataSource;
	territory: {
		province: string;
		coverage: string;
		areaKm2: string;
		infrastructure: string;
	};
	metrics: readonly PublicMetric[];
	functions: readonly OperationalFunction[];
	legalBasis: readonly string[];
	organization: {
		title: string;
		description: string;
		leaders: readonly OrganizationLeader[];
	};
};

export const profileData: ProfileData = {
	eyebrow: 'Profil Instansi Resmi',
	name: 'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru',
	parentAgency:
		'Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital Republik Indonesia',
	about:
		'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru merupakan Unit Pelaksana Teknis (UPT) di lingkungan Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital. Balmon Pekanbaru bertindak sebagai perpanjangan tangan pemerintah di Provinsi Riau yang bertugas melaksanakan pengawasan dan pengendalian spektrum frekuensi radio guna memastikan layanan telekomunikasi yang andal, tertib, aman, dan berkualitas.',
	vision:
		'Terwujudnya Infrastruktur Digital Nasional yang Inklusif, berkualitas, efektif dan efisien serta Berkelanjutan untuk Mendukung Transformasi Digital dalam rangka mewujudkan Asta Cita.',
	missions: [
		'Mendukung percepatan konektivitas digital yang inklusif, berkualitas, dan terjangkau termasuk ekosistem digital yang aman dan berkelanjutan.',
		'Mendorong pertumbuhan industri yang berkelanjutan dalam mempercepat tersedianya konektivitas digital.',
		'Meningkatkan pengawasan dan pengendalian dalam rangka mengurangi gangguan, marabahaya, serta peredaran perangkat digital ilegal.',
		'Meningkatkan profesionalitas dan kapasitas SDM Ditjen Infrastruktur Digital dalam tata kelola yang adaptif dan berintegritas.'
	],
	dataSource: {
		title: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru',
		documentName: 'LAKIP Balai Monitor Kelas I Pekanbaru 2025',
		url: 'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
		year: 2025,
		publisher: 'Ditjen Infrastruktur Digital, Kementerian Komunikasi dan Digital RI'
	},
	territory: {
		province: 'Riau',
		coverage: '12 Kabupaten/Kota (100% Termonitor)',
		areaKm2: '89.935,90 km²',
		infrastructure:
			'6 Stasiun Tetap, 2 Transportable (Rumbai, Tenayan, Bengkalis, Dumai, Bagansiapiapi), 1 Mobile DF'
	},
	metrics: [
		{
			label: 'Indeks Kepuasan Masyarakat',
			value: '3.92 / 4.00',
			caption: 'Mutu Pelayanan A (Sangat Baik)',
			highlight: false
		},
		{
			label: 'Indeks Integritas (IIPP/IPAK)',
			value: '3.96 / 4.00',
			caption: 'Bebas Pungli & Anti Percaloan',
			highlight: true
		},
		{
			label: 'Penyelesaian Gangguan SFR',
			value: '100%',
			caption: 'Tuntas (SLA Respons Cepat 1x24 Jam)',
			highlight: false
		},
		{
			label: 'Verifikasi Site PrimaAksi',
			value: '2.534 Site',
			caption: 'Tercapai 100% Validasi Koordinat',
			highlight: false
		}
	],
	functions: [
		{
			code: '01',
			title: 'Perencanaan & Program',
			description: 'Penyusunan rencana kerja, penganggaran, dan evaluasi pemantauan spektrum.'
		},
		{
			code: '02',
			title: 'Observasi & Deteksi Emisi',
			description:
				'Pengamatan spektrum, pelacakan arah sinyal (DF), dan pemantauan okupansi pita frekuensi.'
		},
		{
			code: '03',
			title: 'Operasi Penertiban & Sanksi',
			description:
				'Penertiban perangkat ilegal, penegakan hukum, dan penetapan sanksi denda administratif.'
		},
		{
			code: '04',
			title: 'Pengukuran & Validasi ISR',
			description:
				'Inspeksi open shelter, remote site microwave link, serta audit emisi TV digital dan radio FM.'
		},
		{
			code: '05',
			title: 'Penyampaian SPP & Piutang',
			description:
				'Distribusi Surat Perintah Pembayaran BHP Frekuensi serta penagihan piutang negara (PPNTO).'
		},
		{
			code: '06',
			title: 'Penanganan Gangguan Radio',
			description:
				'Penyelidikan interferensi berbahaya (harmful interference) penerbangan, maritim, dan seluler.'
		},
		{
			code: '07',
			title: 'Pemeliharaan Sarana SMFR',
			description:
				'Perawatan berkelanjutan perangkat monitoring tetap, transportable, bergerak, dan alat ukur.'
		},
		{
			code: '08',
			title: 'Sertifikasi Operator Radio',
			description:
				'Ujian Negara Amatir Radio (UNAR CAT) dan sertifikasi maritim nelayan (MOTS/IKRAN/SRC).'
		},
		{
			code: '09',
			title: 'Tata Kelola Internal & BMN',
			description:
				'Pengelolaan keuangan, kepegawaian ASN, aset negara, persuratan dinas, dan layanan kehumasan.'
		}
	],
	legalBasis: [
		'Undang-Undang RI No. 36 Tahun 1999 tentang Telekomunikasi.',
		'Undang-Undang RI No. 25 Tahun 2009 tentang Pelayanan Publik.',
		'Peraturan Pemerintah Pengganti Undang-Undang No. 2 Tahun 2022 tentang Cipta Kerja.',
		'Peraturan Menteri Kominfo No. 1 Tahun 2022 tentang Organisasi dan Tata Kerja UPT Bidang Monitor SFR.',
		'Peraturan Menteri Komunikasi dan Digital No. 1 Tahun 2025 tentang Organisasi & Tata Kerja Komdigi.',
		'Peraturan Direktur Jenderal SDPPI No. 3 Tahun 2025 tentang Tata Cara Pembinaan, Pengawasan, dan Sanksi SFR/APT.'
	],
	organization: {
		title: 'Pimpinan & Tim Kerja Strategis',
		description:
			'Berdasarkan Keputusan Penataan SOTK Ditjen Infrastruktur Digital, Balmon Pekanbaru dijalankan oleh pejabat definitif dan fungsional ahli:',
		leaders: [
			{
				name: 'Toninotito, S.T., M.T.',
				role: 'Plt. Kepala Balmon SFR Kelas I Pekanbaru',
				grade: 'Pengendali Frekuensi Radio Ahli Madya'
			},
			{
				name: 'Wan Fachrurazi, S.T., M.M.',
				role: 'Kepala Subbagian Umum',
				grade: 'Pembina - IV/a'
			},
			{
				name: 'Toninotito, S.T., M.T.',
				role: 'Ketua Tim Monitoring & Penertiban SFR/APT',
				grade: 'Pengendali Frekuensi Radio Ahli Madya'
			},
			{
				name: 'Nofriadi, S.Kom., M.Kom.',
				role: 'Ketua Tim Sarpras Monitoring & Layanan',
				grade: 'Pengendali Frekuensi Radio Ahli Muda'
			},
			{
				name: 'Mulyadi, S.Kom., M.H.',
				role: 'Ketua Tim Kualitas Layanan Infrastruktur Digital',
				grade: 'Pengendali Frekuensi Radio Ahli Madya'
			}
		]
	}
};

export const getProfile = (): ProfileData => profileData;
