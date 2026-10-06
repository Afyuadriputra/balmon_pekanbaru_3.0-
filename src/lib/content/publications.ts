import type { ImageMedia } from './media';

import pisahSambutImage from '../../routes/(beranda)/sections/06-updates/asset/pisah sambut.webp';
import postelImage from '../../routes/(beranda)/sections/06-updates/asset/postel.webp';
import seminarImage from '../../routes/(beranda)/sections/06-updates/asset/seminar.webp';

export type NewsArticle = {
	id: string;
	slug: string;
	title: string;
	excerpt: string;
	content: readonly string[];
	publishedAt: string;
	category: string;
	image: ImageMedia;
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
};

export const newsArticles: readonly NewsArticle[] = [
	{
		id: 'news-01',
		slug: 'pengukuran-frekuensi-radio-dumai',
		title: 'Pengukuran Frekuensi Radio di Kota Dumai',
		excerpt:
			'Tim teknis Balmon Pekanbaru melakukan pemantauan dan pengukuran intensif spektrum frekuensi radio di kawasan pelabuhan dan industri Dumai.',
		content: [
			'Kota Dumai sebagai salah satu gerbang maritim dan pusat industri strategis di Provinsi Riau memiliki kepadatan lalu lintas frekuensi radio yang sangat dinamis. Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru melaksanakan agenda pengukuran teknis berkala pada berbagai pita frekuensi vital.',
			'Fokus pemantauan meliputi frekuensi komunikasi pelayaran maritim, dinas penerbangan, serta kanal komunikasi data industri minyak dan gas. Pengukuran dilakukan dengan stasiun pemonitor bergerak guna memastikan seluruh pemancar beroperasi sesuai kanal dan daya pancar yang diizinkan.',
			'Dari hasil kegiatan lapangan, seluruh parameter emisi utama tercatat dalam batas aman regulasi, dan koordinasi teknis bersama pengguna frekuensi lokal berjalan lancar demi mencegah potensi interferensi lintas batas.'
		],
		publishedAt: '12 Nov 2026',
		category: 'Pengukuran',
		image: {
			source: { type: 'file', src: postelImage },
			alt: 'Kegiatan teknis pengukuran komunikasi radio di Dumai'
		},
		featured: true,
		published: true
	},
	{
		id: 'news-02',
		slug: 'sosialisasi-penggunaan-spektrum-pelalawan',
		title: 'Sosialisasi Penggunaan Spektrum di Pelalawan',
		excerpt:
			'Peningkatan kesadaran hukum dan pemahaman teknis perizinan frekuensi radio bagi instansi pemerintah dan pelaku usaha di Kabupaten Pelalawan.',
		content: [
			'Guna menekan angka penggunaan frekuensi radio tanpa izin (liar), Balmon Pekanbaru menyelenggarakan forum sosialisasi tertib penggunaan spektrum frekuensi radio di Kabupaten Pelalawan.',
			'Acara ini dihadiri oleh perwakilan organisasi perangkat daerah, pengelola radio siaran komunitas, operator telekomunikasi, dan badan usaha pengguna radio komunikasi (handy talkie & repeater).',
			'Dalam sosialisasi ini ditekankan pentingnya Izin Stasiun Radio (ISR) sebagai kepastian hukum dan perlindungan dari interferensi, serta tata cara permohonan izin daring yang kini semakin transparan dan cepat.'
		],
		publishedAt: '5 Nov 2026',
		category: 'Sosialisasi',
		image: {
			source: { type: 'file', src: seminarImage },
			alt: 'Kegiatan sosialisasi dan pertemuan teknologi di Pelalawan'
		},
		featured: true,
		published: true
	},
	{
		id: 'news-03',
		slug: 'balmon-pekanbaru-dukung-event-nasional-riau',
		title: 'Balmon Pekanbaru Dukung Event Nasional di Riau',
		excerpt:
			'Pengamanan dan sterilisasi kanal frekuensi komunikasi demi kelancaran koordinasi dan siaran langsung agenda nasional di Bumi Lancang Kuning.',
		content: [
			'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru turut andil menyukseskan perhelatan agenda nasional yang berlangsung di Provinsi Riau dengan menggelar pengawalan spektrum frekuensi radio secara menyeluruh.',
			'Petugas diterjunkan di titik-titik krusial venue untuk mengamankan frekuensi pengamanan VVIP, frekuensi penyiaran radio/televisi live broadcast, serta komunikasi seluler publik.',
			'Melalui pengawasan spektrum 24 jam penuh di lokasi, seluruh agenda kegiatan terlaksana dengan komunikasi yang tertib, andal, dan zero interference.'
		],
		publishedAt: '20 Okt 2026',
		category: 'Kegiatan',
		image: {
			source: { type: 'file', src: pisahSambutImage },
			alt: 'Pengamanan spektrum pada event di Riau'
		},
		featured: true,
		published: true
	}
];

export const educationTopics: readonly EducationTopic[] = [
	{
		id: 'edu-01',
		slug: 'mengenal-spektrum-frekuensi-radio',
		title: 'Apa Itu Spektrum Frekuensi Radio?',
		summary:
			'Spektrum frekuensi radio adalah sumber daya alam terbatas yang berbentuk gelombang elektromagnetik untuk transmisi informasi nirkabel.',
		content: [
			'Spektrum frekuensi radio bukanlah benda padat atau cair, melainkan gelombang elektromagnetik yang merambat di udara. Setiap stasiun pemancar—mulai dari radio FM, televisi, sinyal 4G/5G, hingga radar pesawat—membutuhkan pita frekuensi tertentu agar informasinya dapat diterima dengan jelas.',
			'Karena jumlah kanal frekuensi terbatas, negara mengatur dan mengalokasikan pita-pita tersebut secara cermat agar tidak saling bertabrakan (interferensi). Di Indonesia, pengelolaannya diemban oleh Kementerian Komunikasi dan Digital bersama Balai Monitor di daerah.'
		],
		icon: 'waves'
	},
	{
		id: 'edu-02',
		slug: 'bahaya-repeater-penguat-sinyal-ilegal',
		title: 'Bahaya Penguat Sinyal (Repeater / Booster) Ilegal',
		summary:
			'Pemasangan booster sinyal tanpa izin merusak sinyal BTS sekitar dan dapat melumpuhkan layanan komunikasi seluler ribuan warga.',
		content: [
			'Banyak masyarakat memasang perangkat repeater/booster sinyal buatan sendiri atau impor tanpa sertifikasi dengan harapan sinyal HP di rumah lebih kuat. Namun, perangkat ilegal tersebut memancarkan radiasi liar yang menjadi sumber jamming bagi antena BTS operator seluler resmi.',
			'Dampaknya, radius ratusan meter hingga beberapa kilometer di sekitar repeater ilegal tersebut akan mengalami panggilan terputus, internet lambat, bahkan sinyal hilang total. Penggunaan perangkat tanpa izin melanggar Pasal 38 UU No. 36 Tahun 1999 dengan ancaman pidana dan denda.'
		],
		icon: 'triangle-alert'
	},
	{
		id: 'edu-03',
		slug: 'frekuensi-keselamatan-penerbangan-maritim',
		title: 'Frekuensi Keselamatan Penerbangan & Maritim',
		summary:
			'Kanal komunikasi pilot dan nakhoda kapal wajib bebas gangguan 100% demi mencegah insiden kecelakaan fatal.',
		content: [
			'Sektor penerbangan dan pelayaran sangat bergantung pada komunikasi radio VHF/HF untuk navigasi dan koordinasi radar. Jika stasiun radio siaran liar atau pemancar tidak terstandar bocor ke frekuensi penerbangan (118 - 137 MHz), pilot dapat kehilangan kontak dengan Air Traffic Controller (ATC).',
			'Balmon Pekanbaru menempatkan penanganan gangguan pada frekuensi keselamatan ini sebagai Prioritas Kritis Level 1 dengan tim reaksi cepat lapangan.'
		],
		icon: 'radio-tower'
	},
	{
		id: 'edu-04',
		slug: 'sertifikasi-perangkat-telekomunikasi',
		title: 'Pentingnya Sertifikasi Perangkat (Label SDPPI)',
		summary:
			'Pastikan gawai, router, walkie-talkie, dan perangkat nirkabel yang Anda beli memiliki sertifikat resmi Komdigi/SDPPI.',
		content: [
			'Sertifikasi menjamin bahwa perangkat telekomunikasi yang beredar di pasar telah lulus uji emisi elektromagnetik laboratorium, tidak membahayakan kesehatan pengguna, dan tidak memancarkan daya berlebih yang mengganggu spektrum publik.',
			'Periksa selalu label atau stiker QR sertifikasi Ditjen SDPPI pada kemasan barang sebelum membeli perangkat elektronik nirkabel.'
		],
		icon: 'shield-check'
	}
];

export function getNews(): readonly NewsArticle[] {
	return newsArticles;
}

export function getLatestNews(limit: number = 3): readonly NewsArticle[] {
	return newsArticles.slice(0, limit);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
	return newsArticles.find((article) => article.slug === slug);
}

export function getEducation(): readonly EducationTopic[] {
	return educationTopics;
}

