import type { ImageMedia, VideoMedia } from './media';

export type OfficialSource = {
	label: string;
	publisher: string;
	url: string;
};

export type NewsArticle = {
	id: string;
	slug: string;
	title: string;
	excerpt: string;
	content: readonly string[];
	publishedAt: string;
	category: string;
	source: OfficialSource;
	image?: ImageMedia;
	video?: VideoMedia;
	featured: boolean;
	published: boolean;
};

export type EducationTopic = {
	id: string;
	slug: string;
	title: string;
	summary: string;
	content: readonly string[];
	icon: string;
	source: OfficialSource;
	image?: ImageMedia;
	video?: VideoMedia;
};

export type NewsArticleWithImage = NewsArticle & { image: ImageMedia };

const IMAGE_WIDTH = 1600;
const IMAGE_HEIGHT = 900; // 16:9
const PLACEHOLDER_16_9 = '/images/placeholders/publication-16x9.svg';

const djid = (url: string): OfficialSource => ({
	label: 'Direktorat Jenderal Infrastruktur Digital',
	publisher: 'Kementerian Komunikasi dan Digital',
	url
});

const jdih = (url: string): OfficialSource => ({
	label: 'JDIH Kemkomdigi',
	publisher: 'Kementerian Komunikasi dan Digital',
	url
});

const fileImage = (src: string, alt: string): ImageMedia => ({
	source: { type: 'file', src },
	alt,
	width: IMAGE_WIDTH,
	height: IMAGE_HEIGHT
});

const remoteImage = (src: string, alt: string): ImageMedia => ({
	source: { type: 'url', src },
	alt,
	width: IMAGE_WIDTH,
	height: IMAGE_HEIGHT
});

export const placeholderImage = (alt: string): ImageMedia => fileImage(PLACEHOLDER_16_9, alt);

export const featuredSpectrumVideo: VideoMedia & { id: string; eyebrow: string } = {
	id: 'j7YUD0ZfuRw',
	eyebrow: 'Video Resmi',
	title: 'Perkuat Pengendalian Telekomunikasi Lewat Operasi “Langit Bersih”',
	ariaLabel: 'Putar video resmi Operasi Langit Bersih 2026',
	source: {
		type: 'youtube',
		url: 'https://www.youtube.com/watch?v=j7YUD0ZfuRw',
		embedUrl: 'https://www.youtube-nocookie.com/embed/j7YUD0ZfuRw?rel=0',
		thumbnail: {
			source: {
				type: 'url',
				src: 'https://i.ytimg.com/vi/j7YUD0ZfuRw/hqdefault.jpg'
			},
			alt: 'Operasi Langit Bersih 2026'
		}
	}
};

export const newsArticles: readonly NewsArticle[] = [
	{
		id: 'news-gnss-2026',
		slug: 'mitigasi-gangguan-gnss-keselamatan-penerbangan',
		title:
			'Komdigi, Kemhan, dan TNI AU Perkuat Mitigasi Gangguan GNSS untuk Keselamatan Penerbangan',
		excerpt:
			'Komdigi bersama Kemhan dan TNI AU melakukan pengujian teknis untuk memperkuat mitigasi gangguan spektrum pada layanan GNSS.',
		content: [
			'Pengujian dilakukan untuk mengetahui karakteristik pancaran perangkat anti-drone atau jammer serta dampaknya terhadap penerimaan sinyal GNSS yang digunakan dalam berbagai kebutuhan navigasi.',
			'Hasil pengukuran digunakan sebagai bahan analisis untuk memperkuat koordinasi dan menentukan langkah mitigasi gangguan, khususnya yang berkaitan dengan keselamatan penerbangan.'
		],
		publishedAt: '2026-10-01',
		category: 'Pengendalian Spektrum',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-komdigi-kemhan-dan-tni-au-perkuat-mitigasi-gangguan-gnss-untuk-keselamatan-penerbangan-27-6862'
		),
		image: remoteImage(
			'https://postel.go.id/uploads/pages/20261006080955-GNSS_1.jpg',
			'Mitigasi gangguan GNSS untuk keselamatan penerbangan'
		),
		featured: true,
		published: true
	},
	{
		id: 'news-tertib-spektrum-2026',
		slug: 'spektrum-tertib-komunikasi-lancar',
		title: 'Spektrum Tertib, Komunikasi Lancar: Jaga Frekuensi Radio untuk Layanan Masyarakat',
		excerpt:
			'Ketertiban penggunaan spektrum dan kepatuhan sertifikasi perangkat menjadi bagian penting dalam menjaga layanan komunikasi tetap andal.',
		content: [
			'Spektrum frekuensi radio merupakan sumber daya yang terbatas dan strategis serta digunakan untuk berbagai kebutuhan, termasuk transportasi, logistik, industri, keamanan, dan penanggulangan bencana.',
			'Penggunaan frekuensi tanpa izin, tidak sesuai ISR, atau menggunakan perangkat yang belum memenuhi ketentuan dapat meningkatkan risiko interferensi dan menurunkan kualitas layanan komunikasi.'
		],
		publishedAt: '2026-09-22',
		category: 'Edukasi & Kepatuhan',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-spektrum-tertib-komunikasi-lancar-jaga-frekuensi-radio-untuk-layanan-masyarakat-27-6855'
		),
		image: remoteImage(
			'https://www.postel.go.id/uploads/pages/20240323114127-IMG_2745.JPG',
			'Ketertiban penggunaan spektrum frekuensi radio'
		),
		featured: true,
		published: true
	},
	{
		id: 'news-jcc-2026',
		slug: 'koordinasi-spektrum-indonesia-malaysia-2026',
		title: 'Indonesia–Malaysia Perkuat Koordinasi Spektrum Frekuensi Radio',
		excerpt:
			'Indonesia dan Malaysia memperkuat koordinasi pengelolaan spektrum untuk meminimalkan interferensi di wilayah perbatasan.',
		content: [
			'The 23rd Meeting of the Joint Committee on Communications membahas koordinasi penggunaan spektrum, registrasi dan notifikasi frekuensi, serta sejumlah pita yang digunakan untuk layanan komunikasi.',
			'Koordinasi lintas batas diperlukan agar pemanfaatan spektrum tetap efisien sekaligus meminimalkan potensi interferensi yang dapat memengaruhi kualitas komunikasi masyarakat.'
		],
		publishedAt: '2026-09-18',
		category: 'Koordinasi Spektrum',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-jaga-kualitas-komunikasi-di-perbatasan-indonesia-malaysia-perkuat-koordinasi-spektrum-frekuensi-radio-27-6852'
		),
		image: remoteImage(
			'https://postel.go.id/uploads/pages/20240820111751-IWN07996.JPG',
			'Koordinasi spektrum frekuensi radio Indonesia dan Malaysia'
		),
		featured: true,
		published: true
	},
	{
		id: 'news-kabalmon-pekanbaru-2026',
		slug: 'pelantikan-kepala-balmon-pekanbaru-2026',
		title: 'Nikolas, S.T., M.H. Dilantik sebagai Kepala Balai Monitor Pekanbaru',
		excerpt:
			'Pelantikan Kepala UPT Ditjen Infrastruktur Digital menetapkan Nikolas, S.T., M.H. sebagai Kepala Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru.',
		content: [
			'Menteri Komunikasi dan Digital melantik pejabat administrator dan pengawas di lingkungan Kemkomdigi pada Agustus 2026.',
			'Dalam daftar 35 Kepala UPT yang menerima amanah, Nikolas, S.T., M.H. ditetapkan sebagai Kepala Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru.'
		],
		publishedAt: '2026-08-27',
		category: 'Organisasi',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-menkomdigi-lantik-pejabat-administrator-dan-pengawas-perkuat-kinerja-kemkomdigi-27-6829'
		),
		image: remoteImage(
			'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRcoiMPyBLsL8N8QQ5ljbpyF5JJ0dpru09yndMlFR9pnrCMMqPlJ_zTe0&s=10',
			'Pelantikan Kepala Balai Monitor Pekanbaru'
		),
		featured: false,
		published: true
	},
	{
		id: 'news-standar-layanan-2026',
		slug: 'konsultasi-standar-layanan-pengawasan-telekomunikasi',
		title: 'Komdigi Libatkan Publik untuk Perkuat Standar Layanan Pengawasan Telekomunikasi',
		excerpt:
			'DJID melibatkan pemangku kepentingan dalam forum konsultasi publik mengenai standar pelayanan pengawasan telekomunikasi dan spektrum.',
		content: [
			'Forum membahas rancangan standar untuk layanan pengawasan kualitas telekomunikasi serta pengawasan dan pengendalian spektrum frekuensi radio.',
			'Rancangan tersebut dibahas bersama berbagai pemangku kepentingan sebelum disempurnakan dan ditetapkan untuk pelaksanaan pelayanan.'
		],
		publishedAt: '2026-08-07',
		category: 'Pelayanan Publik',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-komdigi-libatkan-publik-untuk-perkuat-standar-layanan-pengawasan-telekomunikasi-27-6793'
		),
		image: remoteImage(
			'https://postel.go.id/uploads/pages/20260807173032-DSC04990.JPG',
			'Konsultasi publik standar layanan pengawasan telekomunikasi'
		),
		featured: false,
		published: true
	},
	{
		id: 'news-tertib-frekuensi-2026',
		slug: 'tertib-frekuensi-fondasi-infrastruktur-digital',
		title: 'Tertib Frekuensi, Fondasi Infrastruktur Digital Indonesia yang Andal',
		excerpt:
			'Komdigi memperkuat pengawasan penggunaan spektrum dan perangkat telekomunikasi untuk menjaga layanan komunikasi tetap andal.',
		content: [
			'Penggunaan frekuensi tanpa ISR, parameter teknis yang tidak sesuai, dan perangkat yang belum memenuhi standar dapat memicu harmful interference.',
			'Pengawasan dan penegakan ketentuan diarahkan untuk mendorong kepatuhan serta menjaga kualitas layanan telekomunikasi masyarakat.'
		],
		publishedAt: '2026-07-24',
		category: 'Pengendalian Spektrum',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-tertib-frekuensi-fondasi-infrastruktur-digital-indonesia-yang-andal-27-6789'
		),
		image: remoteImage(
			'https://jdih.komdigi.go.id/storage/infografis/1706174712-Penggunaan_Spektrum_Frekuensi_Radio.png',
			'Ilustrasi tertib penggunaan spektrum frekuensi radio'
		),
		featured: false,
		published: true
	},
	{
		id: 'news-pemusnahan-balmon-2024',
		slug: 'balmon-pekanbaru-musnahkan-62-perangkat',
		title: 'Balmon Pekanbaru Musnahkan 62 Perangkat Telekomunikasi Tidak Bersertifikat',
		excerpt:
			'Balmon Pekanbaru memusnahkan 62 alat dan perangkat telekomunikasi hasil penertiban dan pengawasan periode 2022–2023.',
		content: [
			'Perangkat yang dimusnahkan terdiri atas pemancar FM rakitan, handy talky, RLAN, serta wireless outdoor 5,8 GHz.',
			'Kegiatan dilakukan setelah proses pendataan, verifikasi dokumen, gelar perkara, serta tahapan administratif terhadap perangkat yang diamankan.'
		],
		publishedAt: '2024-12-17',
		category: 'Penertiban',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-balmon-pekanbaru-musnahkan-62-perangkat-telekomunikasi-tidak-bersertifikat-27-6386'
		),
		image: remoteImage(
			'https://www.postel.go.id/uploads/pages/20241217123938-p9.jpg',
			'Pemusnahan perangkat telekomunikasi oleh Balmon Pekanbaru'
		),
		featured: true,
		published: true
	},
	{
		id: 'news-k3-balmon-2024',
		slug: 'pelatihan-k3-upt-balmon-2024',
		title: 'Ditjen SDPPI Bekali Pegawai UPT dengan Pelatihan K3 Ketinggian',
		excerpt:
			'Pegawai dari berbagai UPT termasuk Balmon Pekanbaru mengikuti pelatihan keselamatan kerja untuk mendukung pekerjaan teknis lapangan.',
		content: [
			'Pelatihan berlangsung pada September 2024 dan diikuti perwakilan UPT monitoring spektrum dari sejumlah wilayah, termasuk Pekanbaru.',
			'Materi berfokus pada keselamatan bekerja di ketinggian, penggunaan perangkat akses tali, serta praktik keselamatan yang relevan untuk pekerjaan teknis UPT.'
		],
		publishedAt: '2024-10-01',
		category: 'SDM',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-miliki-tugas-dan-fungsi-teknis-lapangan-ditjen-sdppi-bekali-ilmu-k3-pada-pegawai-27-6316'
		),
		image: remoteImage(
			'https://www.postel.go.id/uploads/pages/20241009154629-k3.jpg',
			'Pelatihan K3 ketinggian bagi pegawai UPT monitoring spektrum'
		),
		featured: false,
		published: true
	}
];

export const educationTopics: readonly EducationTopic[] = [
	{
		id: 'edu-spektrum',
		slug: 'mengenal-spektrum-frekuensi-radio',
		title: 'Apa Itu Spektrum Frekuensi Radio?',
		summary:
			'Spektrum frekuensi radio merupakan sumber daya alam yang terbatas dan strategis sehingga penggunaannya perlu diatur dan dikelola.',
		content: [
			'Spektrum frekuensi radio digunakan oleh berbagai sistem komunikasi nirkabel dan menjadi sumber daya yang digunakan bersama.',
			'Pengelolaannya perlu dilakukan secara efisien agar berbagai layanan dapat beroperasi sesuai alokasi serta meminimalkan interferensi.'
		],
		icon: 'waves',
		source: jdih(
			'https://jdih.komdigi.go.id/produk_hukum/view/id/1005/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B8%2Btahun%2B2026'
		),
		image: remoteImage(
			'https://radiokomunikasi.com/wp-content/uploads/2023/06/bands-radio-frequency-spectrum.webp',
			'Ilustrasi edukasi spektrum frekuensi radio'
		)
	},
	{
		id: 'edu-isr',
		slug: 'mengapa-penggunaan-frekuensi-harus-tertib',
		title: 'Mengapa Penggunaan Frekuensi Harus Tertib?',
		summary:
			'Penggunaan frekuensi yang tidak sesuai izin atau parameter teknis dapat menimbulkan interferensi terhadap pengguna lain.',
		content: [
			'Penggunaan frekuensi perlu mengikuti izin dan parameter teknis yang berlaku agar tidak mengganggu layanan komunikasi lain.',
			'Kepatuhan terhadap ISR dan ketentuan teknis merupakan bagian dari upaya menjaga kualitas komunikasi yang menggunakan spektrum bersama.'
		],
		icon: 'radio-tower',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-spektrum-tertib-komunikasi-lancar-jaga-frekuensi-radio-untuk-layanan-masyarakat-27-6855'
		),
		image: remoteImage(
			'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-HPqI3AixZqkUSUduX8jzF6-ohmweW8EBseo5vuF8qI3_gZXpgBBcA24&s=10',
			'Ilustrasi ketertiban penggunaan frekuensi radio'
		),
		video: featuredSpectrumVideo
	},
	{
		id: 'edu-gangguan',
		slug: 'cara-penanganan-gangguan-spektrum',
		title: 'Bagaimana Gangguan Spektrum Ditangani?',
		summary:
			'DJID menyediakan prosedur resmi penanganan gangguan spektrum frekuensi radio melalui kegiatan monitoring dan tindak lanjut teknis.',
		content: [
			'Gangguan spektrum perlu dilaporkan melalui kanal resmi agar informasi teknis dapat diverifikasi dan ditindaklanjuti.',
			'UPT monitoring spektrum memiliki peran dalam pemantauan, pelacakan, pengukuran, dan penanganan sumber gangguan sesuai prosedur.'
		],
		icon: 'radar',
		source: djid(
			'https://infradigital.komdigi.go.id/artikel-monitoring-spektrum-frekuensi-radio-prosedur-penanganan-gangguan-11-610'
		),
		image: remoteImage(
			'https://postel.go.id/uploads/pages/20241218003332-Picture1.png',
			'Ilustrasi penanganan gangguan spektrum frekuensi radio'
		)
	},
	{
		id: 'edu-repeater',
		slug: 'repeater-seluler-ilegal',
		title: 'Mengapa Repeater Seluler Ilegal Bisa Mengganggu Jaringan?',
		summary:
			'Repeater yang digunakan tanpa pengaturan yang tepat dapat menghasilkan pancaran yang mengganggu jaringan telekomunikasi di sekitarnya.',
		content: [
			'Perangkat repeater memperkuat dan memancarkan ulang sinyal seluler. Penggunaan yang tidak terkontrol dapat mengganggu performa jaringan operator.',
			'Pemerintah melakukan monitoring dan penertiban terhadap penggunaan repeater yang tidak memenuhi ketentuan.'
		],
		icon: 'triangle-alert',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-gangguan-jaringan-telekomunikasi-akibat-penggunaan-repeater-seluler-26-2093'
		),
		image: remoteImage(
			'https://postel.go.id/uploads/pages/20140102103108-mini-repeater-application.jpg',
			'Ilustrasi gangguan jaringan akibat repeater seluler'
		)
	},
	{
		id: 'edu-sertifikasi',
		slug: 'sertifikasi-perangkat-telekomunikasi',
		title: 'Mengapa Perangkat Telekomunikasi Perlu Tersertifikasi?',
		summary:
			'Sertifikasi membantu memastikan perangkat yang digunakan di Indonesia memenuhi persyaratan teknis dan tidak menimbulkan interferensi.',
		content: [
			'Sertifikasi alat dan perangkat telekomunikasi merupakan bagian dari pelayanan pemerintah untuk memastikan kesesuaian perangkat dengan persyaratan teknis.',
			'Pengujian dan sertifikasi membantu menjaga interoperabilitas serta mengurangi risiko gangguan ketika perangkat digunakan pada jaringan telekomunikasi.'
		],
		icon: 'shield-check',
		source: djid('https://infradigital.komdigi.go.id/artikel-hasil-survey-pelayanan-publik-1-2233'),
		image: remoteImage(
			'https://sertifikatsdppi.id/wp-content/uploads/2023/02/foto-untuk-diisi-artikel-Tarif-1024x576.png',
			'Ilustrasi sertifikasi perangkat telekomunikasi'
		)
	},
	{
		id: 'edu-tasfri',
		slug: 'mengenal-tasfri-2026',
		title: 'Mengenal TASFRI 2026',
		summary:
			'TASFRI menjadi pedoman pengalokasian pita frekuensi radio di Indonesia dan mengacu pada Radio Regulations ITU edisi 2024.',
		content: [
			'Peraturan Menteri Komunikasi dan Digital Nomor 8 Tahun 2026 mengatur Tabel Alokasi Spektrum Frekuensi Radio Indonesia.',
			'Tabel ini digunakan sebagai pedoman perencanaan, pengelolaan, dan pemanfaatan spektrum frekuensi radio di Indonesia.'
		],
		icon: 'table-properties',
		source: jdih(
			'https://jdih.komdigi.go.id/produk_hukum/view/id/1005/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B8%2Btahun%2B2026'
		),
		image: remoteImage(
			'https://justisio.com/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fjustisio-public-asset%2Falokasi-spektrum-frekuensi-radio-indonesia-klasifikasi-dan-kerangka-pengelolaan-berdasarkan-permenkomdigital-no-8-2026-691880.webp&w=3840&q=75',
			'Ilustrasi Tabel Alokasi Spektrum Frekuensi Radio Indonesia 2026'
		)
	},
	{
		id: 'edu-gnss',
		slug: 'gangguan-gnss-dan-keselamatan-penerbangan',
		title: 'Gangguan GNSS dan Keselamatan Penerbangan',
		summary:
			'Interferensi pada sinyal navigasi satelit perlu diidentifikasi dan dimitigasi karena GNSS digunakan dalam operasional penerbangan.',
		content: [
			'GNSS menyediakan informasi posisi, navigasi, dan waktu yang digunakan untuk berbagai kebutuhan termasuk penerbangan.',
			'Pengukuran teknis terhadap sumber pancaran membantu pemerintah memahami karakteristik gangguan dan menentukan langkah mitigasi.'
		],
		icon: 'plane',
		source: djid(
			'https://infradigital.komdigi.go.id/berita-komdigi-kemhan-dan-tni-au-perkuat-mitigasi-gangguan-gnss-untuk-keselamatan-penerbangan-27-6862'
		),
		image: remoteImage(
			'https://media.springernature.com/m685/springer-static/image/art%3A10.1038%2Fs44453-025-00011-y/MediaObjects/44453_2025_11_Fig1_HTML.png',
			'Ilustrasi gangguan GNSS dan keselamatan penerbangan'
		)
	}
];

export function getNews(): readonly NewsArticle[] {
	return newsArticles.filter((article) => article.published);
}

export function getLatestNews(limit = 3): readonly NewsArticle[] {
	return getNews().slice(0, limit);
}

export function getHomepageNews(limit = 3): readonly NewsArticleWithImage[] {
	return getNews()
		.filter((article): article is NewsArticleWithImage => Boolean(article.image))
		.slice(0, limit);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
	return getNews().find((article) => article.slug === slug);
}

export function getEducation(): readonly EducationTopic[] {
	return educationTopics;
}
