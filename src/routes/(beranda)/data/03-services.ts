import type { ImageMedia, LinkSource } from '$lib/content/media';

import measurementImage from '../sections/03-services/asset/Measurement.webp';
import certificationImage from '../sections/03-services/asset/Certification.webp';
import consultationImage from '../sections/03-services/asset/Consultation.webp';
import licensingImage from '../sections/03-services/asset/Licensing.webp';
import complaintImage from '../sections/03-services/asset/Complaint.webp';

const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });

export type ServiceBadge = {
	text: string;
	variant?: 'gold' | 'blue' | 'slate';
};

export type ServiceCardItem = {
	label: string;
	sublabel: string;
	description: string;
	sla: string;
	badge: ServiceBadge;
	target: LinkSource;
	icon: string;
	ratio: string;
	image: ImageMedia;
};

export type ServicesData = {
	dataSource: {
		documentName: string;
		publisher: string;
		url: string;
		year: number;
	};
	services: {
		heading: {
			first: string;
			second: string;
			prefix: string;
			accent: string;
		};
		description: string;
		statsHighlight: {
			ikmScore: string;
			integrityScore: string;
			slaResponse: string;
		};
		action: {
			label: string;
			target: LinkSource;
		};
		measurement: {
			eyebrow: string;
			title: string;
			description: string;
			scope: string;
			target: LinkSource;
			ratio: string;
			image: ImageMedia;
		};
		items: readonly ServiceCardItem[];
	};
	complaint: {
		eyebrow: string;
		badge: string;
		label: string;
		description: string;
		slaNotice: string;
		actionLabel: string;
		ariaLabel: string;
		target: LinkSource;
		ratio: string;
		image: ImageMedia;
	};
};

export const services: ServicesData = {
	dataSource: {
		documentName:
			'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',
		publisher: 'Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital RI',
		url: 'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
		year: 2025
	},

	services: {
		heading: {
			first: 'Cepat,',
			second: 'Pasti,',
			prefix: 'dan',
			accent: 'Berintegritas.'
		},

		description:
			'Layanan publik terintegrasi Balmon Pekanbaru untuk perizinan spektrum, sertifikasi kecakapan operator, serta audit teknis telekomunikasi di Provinsi Riau.',

		statsHighlight: {
			ikmScore: '3.92 / 4.00 (Mutu A)',
			integrityScore: '3.96 / 4.00 (Bebas Pungli)',
			slaResponse: 'Maks. 1x24 Jam Penanganan Gangguan'
		},

		action: {
			label: 'Lihat Seluruh Katalog Layanan',
			target: internal('/layanan')
		},

		measurement: {
			eyebrow: 'Layanan Pengawasan Teknis',
			title: 'Pengukuran Parameter & Kualitas Sinyal (QoS)',
			description:
				'Pengukuran emisi siaran Radio FM dan TV Digital terestrial, drive test kualitas seluler 4G/5G di 12 Kabupaten/Kota, serta verifikasi koordinat Microwave Link (Program PrimaAksi).',
			scope: '63 Stasiun Siaran Terukur · 2.534 Site Microwave Link Tervalidasi',
			target: internal('/layanan#pengukuran'),
			ratio: '5 : 2',
			image: {
				source: { type: 'file', src: measurementImage },
				alt: 'Pengukuran parameter teknis spektrum frekuensi radio dan uji drive test seluler di Riau'
			}
		},

		items: [
			{
				label: 'Sertifikasi Operator Radio',
				sublabel: 'UNAR CAT & MOTS Nelayan',
				description:
					'Ujian Negara Amatir Radio berbasis komputer (CAT) reguler untuk Izin Amatir Radio (IAR), serta loket jemput bola Maritime On The Spot (MOTS) untuk sertifikasi SRC dan IKRAN nelayan.',
				sla: 'Hasil UNAR CAT Terbit Real-Time',
				badge: { text: 'UNAR & MOTS Pesisir', variant: 'blue' },
				target: internal('/layanan#sertifikasi'),
				icon: 'radio',
				ratio: '4 : 3',
				image: {
					source: { type: 'file', src: certificationImage },
					alt: 'Ujian Negara Amatir Radio CAT dan sertifikasi maritim nelayan di Riau'
				}
			},
			{
				label: 'Konsultasi & Asistensi WAYAN',
				sublabel: 'WhatsApp Pelayanan Resmi',
				description:
					'Konsultasi cepat tata cara perizinan spektrum Telekomunikasi Khusus (Telsus), asistensi akun e-Billing ISR, dan penyuluhan regulasi teknis tanpa biaya tambahan.',
				sla: 'Respons Cepat Jam Kerja (08.00–16.00 WIB)',
				badge: { text: 'Layanan WAYAN', variant: 'gold' },
				target: internal('/layanan#konsultasi'),
				icon: 'message-circle',
				ratio: '4 : 3',
				image: {
					source: { type: 'file', src: consultationImage },
					alt: 'Layanan konsultasi publik dan asistensi WhatsApp WAYAN Balmon Pekanbaru'
				}
			},
			{
				label: 'Perizinan ISR & e-Billing BHP',
				sublabel: 'Portal MySpectra & SIMS Komdigi',
				description:
					'Panduan penerbitan Izin Stasiun Radio (ISR) baru/perpanjangan, cetak Surat Perintah Pembayaran (SPP) BHP Frekuensi Radio, serta pembayaran daring melalui sistem Host-to-Host perbankan.',
				sla: 'Sistem Daring 24 Jam Nonstop',
				badge: { text: 'e-Licensing SIMS', variant: 'slate' },
				target: external('https://myspectra.postel.go.id'),
				icon: 'file-text',
				ratio: '4 : 3',
				image: {
					source: { type: 'file', src: licensingImage },
					alt: 'Sistem perizinan frekuensi MySpectra dan pembayaran billing BHP frekuensi radio'
				}
			}
		]
	},

	complaint: {
		eyebrow: 'Layanan Perlindungan Frekuensi',
		badge: 'Prioritas Keselamatan 24 Jam',
		label: 'Pengaduan Gangguan Spektrum (Harmful Interference)',
		description:
			'Proteksi hukum dan teknis terhadap gangguan frekuensi radio merugikan pada dinas penerbangan (VHF/HF), dinas maritim Selat Malaka, operator seluler, dan jaringan kebencanaan.',
		slaNotice:
			'Wajib ditindaklanjuti dalam waktu 1 x 24 jam kerja sesuai SOP Ditjen Infrastruktur Digital.',
		actionLabel: 'Laporkan Gangguan Frekuensi',
		ariaLabel: 'Laporkan gangguan spektrum frekuensi radio resmi',
		target: internal('/layanan/pengaduan-gangguan'),
		ratio: '5 : 2',
		image: {
			source: { type: 'file', src: complaintImage },
			alt: 'Penanganan gangguan frekuensi penerbangan maritim dan telekomunikasi di Riau'
		}
	}
} as const;
