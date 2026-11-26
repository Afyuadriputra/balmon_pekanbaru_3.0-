import type { LinkSource } from '$lib/content/media';
import type { HomepageEditorialDTO } from '$lib/contracts';
import type { ContactData } from '$lib/types/contacts';

const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });

export type ConnectActionIcon = 'book-open' | 'circle-help' | 'message-circle' | 'triangle-alert';

export type ConnectActionItem = {
	readonly label: string;
	readonly description: string;
	readonly target: LinkSource;
	readonly icon: ConnectActionIcon;
	readonly tone: string;
};

export type ConnectData = {
	readonly education: {
		readonly eyebrow: string;
		readonly title: { readonly first: string; readonly second: string };
		readonly description: string;
		readonly action: { readonly label: string; readonly target: LinkSource };
	};
	readonly contact: {
		readonly coordinates: {
			readonly latitude: number;
			readonly longitude: number;
		};
		readonly googleMapsTarget: LinkSource;
		readonly googleMapsEmbedUrl: string;
		readonly mapTitle: string;
		readonly mapAction: string;
		readonly mapBadge: string;
		readonly openMapLabel: string;
		readonly address: {
			readonly eyebrow: string;
			readonly text: string;
			readonly directions: string;
			readonly ariaLabel: string;
		};
		readonly actions: readonly ConnectActionItem[];
		readonly contactHeading: string;
		readonly phone: { readonly label: string; readonly href: string };
		readonly email: { readonly label: string; readonly href: string };
		readonly whatsapp: { readonly label: string; readonly target: LinkSource };
		readonly instagram: { readonly label: string; readonly target: LinkSource };
		readonly hours: { readonly days: string; readonly time: string };
	};
	readonly finalCTA: {
		readonly brand: string;
		readonly title: string;
		readonly action: { readonly label: string; readonly target: LinkSource };
	};
};

export function buildConnectData(params: {
	editorial: HomepageEditorialDTO;
	contactData: ContactData;
}): ConnectData {
	const { editorial, contactData } = params;
	const address = `${contactData.address.text} ${contactData.address.postalCode}`;

	return {
		education: {
			eyebrow: editorial.connectIntro.eyebrow,
			title: editorial.connectIntro.title,
			description: editorial.connectIntro.description,
			action: { label: 'Lihat Materi Edukasi', target: internal('/edukasi') }
		},

		contact: {
			coordinates: {
				latitude: contactData.map.latitude,
				longitude: contactData.map.longitude
			},
			googleMapsTarget: external(contactData.map.googleMapsTarget),
			googleMapsEmbedUrl: contactData.map.googleMapsEmbedUrl,

			mapTitle: 'Lokasi Balmon Pekanbaru di Google Maps',
			mapAction: 'Muat peta interaktif',
			mapBadge: 'Balmon Pekanbaru',
			openMapLabel: 'Buka Google Maps',

			address: {
				eyebrow: 'Alamat Kantor',
				text: address,
				directions: 'Petunjuk Lokasi',
				ariaLabel: 'Buka lokasi Balmon Pekanbaru di Google Maps'
			},

			actions: [
				{
					label: 'Edukasi Spektrum',
					description: 'Materi, video, dan pembelajaran',
					target: internal('/edukasi'),
					icon: 'book-open',
					tone: 'blue'
				},
				{
					label: 'FAQ',
					description: 'Pertanyaan yang sering ditanyakan',
					target: internal('/layanan#faq'),
					icon: 'circle-help',
					tone: 'blue'
				},
				{
					label: 'Kontak Kami',
					description: 'Pertanyaan atau konsultasi',
					target: internal('/kontak'),
					icon: 'message-circle',
					tone: 'blue'
				},
				{
					label: 'Pengaduan',
					description: 'Laporkan gangguan frekuensi',
					target: internal('/layanan/pengaduan-gangguan'),
					icon: 'triangle-alert',
					tone: 'danger'
				}
			],

			contactHeading: 'Hubungi Kami',
			phone: { ...contactData.phone },
			email: { ...contactData.email },

			whatsapp: {
				label: contactData.whatsapp.label,
				target: external(contactData.whatsapp.href)
			},

			instagram: {
				label: contactData.socials.instagram.label,
				target: external(contactData.socials.instagram.url)
			},

			hours: {
				days: contactData.serviceHours.days,
				time: contactData.serviceHours.time
			}
		},

		finalCTA: {
			brand: editorial.finalCTA.brand,
			title: editorial.finalCTA.title,
			action: {
				label: editorial.finalCTA.actionLabel,
				target: internal(editorial.finalCTA.actionHref)
			}
		}
	};
}
