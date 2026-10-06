export type OrganizationUnit = {
	name: string;
	role: string;
	description: string;
};

export type ProfileFunction = {
	icon: 'shield-check' | 'activity' | 'ruler' | 'crosshair';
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
	functions: readonly ProfileFunction[];
	legalBasis: readonly string[];
	organization: {
		title: string;
		description: string;
		units: readonly OrganizationUnit[];
	};
};

export const profileData: ProfileData = {
	eyebrow: 'Profil Instansi',
	name: 'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru',
	parentAgency:
		'Direktorat Jenderal Sumber Daya dan Perangkat Pos dan Informatika, Kementerian Komunikasi dan Digital Republik Indonesia',
	about:
		'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru adalah Unit Pelaksana Teknis (UPT) di lingkungan Direktorat Jenderal Sumber Daya dan Perangkat Pos dan Informatika yang berada di bawah dan bertanggung jawab kepada Direktur Jenderal Sumber Daya dan Perangkat Pos dan Informatika. Balmon Pekanbaru bertugas melaksanakan pengawasan dan pengendalian penggunaan spektrum frekuensi radio serta standardisasi perangkat pos dan informatika di seluruh wilayah kerja Provinsi Riau.',
	vision:
		'Terwujudnya pengelolaan spektrum frekuensi radio dan standardisasi perangkat pos dan informatika yang tertib, efektif, efisien, dan aman untuk mendukung kedaulatan serta transformasi digital nasional di Provinsi Riau.',
	missions: [
		'Melaksanakan observasi, monitoring, dan pengukuran spektrum frekuensi radio secara berkesinambungan dan akuntabel.',
		'Mewujudkan penanganan gangguan interferensi frekuensi radio yang cepat, tanggap, dan solutif bagi seluruh pengguna resmi.',
		'Meningkatkan kepatuhan hukum penggunaan spektrum dan sertifikasi alat/perangkat telekomunikasi melalui penertiban berkala.',
		'Menyelenggarakan pelayanan publik prima, transparan, dan terintegrasi di bidang perizinan dan konsultasi spektrum frekuensi radio.',
		'Membangun literasi masyarakat dan kolaborasi lintas sektor dalam pemanfaatan spektrum frekuensi radio yang tertib dan aman.'
	],
	functions: [
		{
			icon: 'shield-check',
			title: 'Pengawasan & Penertiban',
			description:
				'Melaksanakan penertiban dan penegakan hukum terhadap penggunaan frekuensi radio tanpa izin atau tidak sesuai peruntukan teknis.'
		},
		{
			icon: 'activity',
			title: 'Monitoring Spektrum',
			description:
				'Melaksanakan pemantauan, deteksi emisi, dan observasi pita spektrum frekuensi radio di darat, maritim, dan penerbangan.'
		},
		{
			icon: 'crosshair',
			title: 'Penanganan Gangguan',
			description:
				'Menelusuri dan menyelesaikan gangguan interferensi frekuensi radio yang merugikan penerbangan, keselamatan, dan komunikasi publik.'
		},
		{
			icon: 'ruler',
			title: 'Pengukuran Parameter Teknis',
			description:
				'Melakukan pengukuran daya pancar, lebar pita, deviasi, harmonisa frekuensi, serta verifikasi kelaikan perangkat radio.'
		}
	],
	legalBasis: [
		'Undang-Undang Republik Indonesia Nomor 36 Tahun 1999 tentang Telekomunikasi.',
		'Undang-Undang Republik Indonesia Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik.',
		'Peraturan Menteri Komunikasi dan Informatika Nomor 13 Tahun 2021 tentang Organisasi dan Tata Kerja Unit Pelaksana Teknis Bidang Monitor Spektrum Frekuensi Radio.',
		'Peraturan Pemerintah Nomor 46 Tahun 2021 tentang Pos, Telekomunikasi, dan Penyiaran.',
		'Regulasi Kementerian Komunikasi dan Digital Republik Indonesia terkait alokasi tabel frekuensi dan standar teknis perangkat telekomunikasi.'
	],
	organization: {
		title: 'Struktur Organisasi',
		description:
			'Susunan kelembagaan Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru dirancang untuk memastikan tata kelola yang profesional, tanggap, dan berorientasi pada pelayanan masyarakat.',
		units: [
			{
				name: 'Kepala Balai Monitor',
				role: 'Pimpinan Satuan Kerja',
				description:
					'Memimpin seluruh penyelenggaraan tugas pengawasan, pengendalian, dan tata kelola satuan kerja Balmon Pekanbaru sesuai kebijakan Komdigi.'
			},
			{
				name: 'Subbagian Tata Usaha',
				role: 'Administrasi & Manajemen Internal',
				description:
					'Mengelola urusan kepegawaian, keuangan, perlengkapan, tata laksana, administrasi persuratan, dan kerumahtanggaan balai.'
			},
			{
				name: 'Kelompok Fungsional Pengendali Frekuensi Radio',
				role: 'Operasional & Teknis',
				description:
					'Melaksanakan tugas inti teknis: monitoring spektrum, observasi lapangan, investigasi penanganan gangguan interferensi, dan kalibrasi alat ukur.'
			},
			{
				name: 'Kelompok Fungsional Pranata Humas & TI',
				role: 'Pelayanan Publik & Sistem Informasi',
				description:
					'Mengelola layanan PPID, diseminasi informasi publik, literasi edukasi, pengelolaan portal web, dan infrastruktur sistem informasi.'
			}
		]
	}
};

export function getProfile(): ProfileData {
	return profileData;
}

