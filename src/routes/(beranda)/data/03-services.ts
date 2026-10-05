import type { ImageMedia, LinkSource } from '$lib/content/media';

import measurementImage from '../sections/03-services/asset/Measurement.webp';
import certificationImage from '../sections/03-services/asset/Certification.webp';
import consultationImage from '../sections/03-services/asset/Consultation.webp';
import licensingImage from '../sections/03-services/asset/Licensing.webp';
import complaintImage from '../sections/03-services/asset/Complaint.webp';

const internal = (href: string): LinkSource => ({ type: 'internal', href });

export const services = {
	// Services
	services: {
		heading: {
			first: 'Mudah,',
			second: 'Cepat,',
			prefix: 'dan',
			accent: 'Transparan.'
		},

		description: 'Layanan publik untuk pengelolaan spektrum frekuensi radio.',

		action: {
			label: 'Lihat Semua Layanan',
			target: internal('/layanan')
		},

		measurement: {
			eyebrow: 'Layanan',
			title: 'Permohonan Pengukuran',
			description: 'Layanan pengukuran dan monitoring spektrum frekuensi radio.',
			target: internal('/layanan/pengukuran'),
			ratio: '5 : 2',

			image: {
				source: { type: 'file', src: measurementImage },
				alt: 'Perangkat monitoring dan pengukuran frekuensi radio'
			} as ImageMedia
		},

		// Service Items
		items: [
			{
				label: 'Sertifikasi Perangkat',
				description: 'Informasi sertifikasi perangkat.',
				target: internal('/layanan/sertifikasi'),
				icon: 'radio',
				ratio: '4 : 3',

				image: {
					source: { type: 'file', src: certificationImage },
					alt: 'Perangkat komunikasi radio'
				} as ImageMedia
			},

			{
				label: 'Konsultasi Spektrum',
				description: 'Konsultasi penggunaan spektrum.',
				target: internal('/layanan/konsultasi'),
				icon: 'message-circle',
				ratio: '4 : 3',

				image: {
					source: { type: 'file', src: consultationImage },
					alt: 'Konsultasi dan koordinasi teknis'
				} as ImageMedia
			},

			{
				label: 'Informasi Perizinan',
				description: 'Panduan dan informasi perizinan.',
				target: internal('/layanan/perizinan'),
				icon: 'file-text',
				ratio: '4 : 3',

				image: {
					source: { type: 'file', src: licensingImage },
					alt: 'Informasi perizinan layanan'
				} as ImageMedia
			}
		]
	},

	// Complaint
	complaint: {
		eyebrow: 'Layanan Prioritas',
		label: 'Pengaduan Gangguan Frekuensi',
		description:
			'Laporkan gangguan frekuensi untuk penanganan yang cepat dan terkoordinasi.',
		actionLabel: 'Ajukan Pengaduan',
		ariaLabel: 'Pengaduan Gangguan Frekuensi',
		target: internal('/layanan/pengaduan-gangguan'),
		ratio: '5 : 2',

		image: {
			source: { type: 'file', src: complaintImage },
			alt: 'Topologi jaringan RLAN dan jaringan seluler'
		} as ImageMedia
	}
} as const;

export type ServicesData = typeof services;