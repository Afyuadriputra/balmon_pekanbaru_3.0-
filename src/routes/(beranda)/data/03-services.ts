import type { ImageMedia, LinkSource } from '$lib/content/media';
import type {
	HomepageEditorialDTO,
	OfficeContactDTO,
	PortalItemDTO,
	PublicDocumentDTO
} from '$lib/contracts';
import { getLocalAsset } from '$lib/mappers/asset-registry';

const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });
const media = (src: string, alt: string): ImageMedia => ({ source: { type: 'file', src }, alt });

export type ServiceBadge = { text: string; variant?: 'gold' | 'blue' | 'slate' };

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
	dataSource: { documentName: string; publisher: string; url: string; year: number };
	services: {
		heading: { first: string; second: string; prefix: string; accent: string };
		description: string;
		statsHighlight: { ikmScore: string; integrityScore: string; slaResponse: string };
		action: { label: string; target: LinkSource };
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

export function buildServicesData(params: {
	editorial: HomepageEditorialDTO;
	contact: OfficeContactDTO;
	portals: readonly PortalItemDTO[];
	lakipDoc?: PublicDocumentDTO;
}): ServicesData {
	const { editorial, contact, portals, lakipDoc } = params;
	const findPortal = (id: string, fallback: string) =>
		portals.find((p) => p.id === id)?.url ?? fallback;

	const iarIkrapUrl = findPortal('iar-ikrap', 'https://iar-ikrap.postel.go.id/');
	const isrUrl = findPortal('isr', 'https://isr.postel.go.id/');

	return {
		dataSource: {
			documentName:
				lakipDoc?.title ??
				'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',
			publisher:
				lakipDoc?.source.publisher ??
				'Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital RI',
			url:
				lakipDoc?.source.url ??
				'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
			year: 2025
		},

		services: {
			heading: editorial.servicesIntro.heading,
			description: editorial.servicesIntro.description,

			statsHighlight: {
				ikmScore: '3.92 / 4.00 (Mutu A)',
				integrityScore: '3.96 / 4.00 (Bebas Pungli)',
				slaResponse: 'Maks. 1x24 Jam Penanganan Gangguan'
			},

			action: { label: 'Lihat Seluruh Katalog Layanan', target: internal('/layanan') },

			measurement: {
				eyebrow: 'Layanan Pengawasan Teknis',
				title: 'Pengukuran Parameter & Kualitas Sinyal (QoS)',
				description:
					'Pengukuran emisi siaran Radio FM dan TV Digital terestrial, drive test kualitas seluler 4G/5G di 12 Kabupaten/Kota, serta verifikasi koordinat Microwave Link (Program PrimaAksi).',
				scope: '63 Stasiun Siaran Terukur · 2.534 Site Microwave Link Tervalidasi',
				target: internal('/layanan#pengukuran'),
				ratio: '5 : 2',
				image: media(
					getLocalAsset('services-measurement'),
					'Pengukuran parameter teknis spektrum frekuensi radio dan uji drive test seluler di Riau'
				)
			},

			items: [
				{
					label: 'Sertifikasi Operator Radio',
					sublabel: 'UNAR CAT & MOTS Nelayan',
					description:
						'Ujian Negara Amatir Radio berbasis komputer (CAT) untuk Izin Amatir Radio (IAR), serta layanan radio nelayan yang memiliki kanal perizinan tersendiri melalui SERENA.',
					sla: 'Portal Perizinan Radio Amatir',
					badge: { text: 'UNAR & MOTS Pesisir', variant: 'blue' },
					target: external(iarIkrapUrl),
					icon: 'radio',
					ratio: '4 : 3',
					image: media(
						getLocalAsset('services-certification'),
						'Ujian Negara Amatir Radio CAT dan layanan radio nelayan di Riau'
					)
				},
				{
					label: 'Konsultasi & Asistensi WAYAN',
					sublabel: 'WhatsApp Pelayanan Resmi',
					description:
						'Konsultasi mengenai perizinan spektrum, Telekomunikasi Khusus (Telsus), e-Billing ISR, dan informasi pelayanan melalui kontak Balmon Pekanbaru.',
					sla: `Jam Pelayanan: ${contact.serviceHours.time}`,
					badge: { text: 'Layanan WAYAN', variant: 'gold' },
					target: external(contact.whatsapp.uri),
					icon: 'message-circle',
					ratio: '4 : 3',
					image: media(
						getLocalAsset('services-consultation'),
						'Layanan konsultasi dan WhatsApp pelayanan Balmon Pekanbaru'
					)
				},
				{
					label: 'Perizinan Stasiun Radio (ISR)',
					sublabel: 'Portal Resmi Perizinan ISR',
					description:
						'Akses pengajuan dan pengelolaan Izin Stasiun Radio melalui portal resmi. Informasi tagihan dan pembayaran BHP Frekuensi Radio tersedia pada layanan Billing ISR terpisah.',
					sla: 'Akses Portal Perizinan Resmi',
					badge: { text: 'Perizinan ISR', variant: 'slate' },
					target: external(isrUrl),
					icon: 'file-text',
					ratio: '4 : 3',
					image: media(
						getLocalAsset('services-licensing'),
						'Portal perizinan resmi Izin Stasiun Radio'
					)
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
			image: media(
				getLocalAsset('services-complaint'),
				'Penanganan gangguan frekuensi penerbangan, maritim, dan telekomunikasi di Riau'
			)
		}
	};
}
