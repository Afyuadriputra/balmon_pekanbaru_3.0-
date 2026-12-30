// 01. TYPES & HELPERS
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

type ContactChannel = { readonly label: string; readonly href: string };
type ActionLink = { readonly label: string; readonly target: LinkSource };

export type ConnectData = {
	readonly education: {
		readonly eyebrow: string;
		readonly title: { readonly first: string; readonly second: string };
		readonly description: string;
		readonly action: ActionLink;
	};
	readonly contact: {
		readonly coordinates: { readonly latitude: number; readonly longitude: number };
		readonly googleMapsTarget: LinkSource;
		readonly googleMapsEmbedUrl: string;
		readonly mapTitle: string;
		readonly mapAction: string;
		readonly mapBadge: string;
		readonly openMapLabel: string;
		readonly address: {
			readonly eyebrow: string;
			readonly text: string;
			readonly landmark?: string;
			readonly directions: string;
			readonly ariaLabel: string;
		};
		readonly actions: readonly ConnectActionItem[];
		readonly contactHeading: string;
		readonly phone: ContactChannel;
		readonly email: ContactChannel;
		readonly whatsapp: { readonly label: string; readonly target: LinkSource };
		readonly instagram: { readonly label: string; readonly target: LinkSource };
		readonly hours: { readonly days: string; readonly time: string; readonly note?: string };
	};
	readonly finalCTA: { readonly brand: string; readonly title: string; readonly action: ActionLink };
};

// 02. STATIC ACTIONS
const CONNECT_ACTIONS: readonly ConnectActionItem[] = [
	{ label: 'Edukasi Spektrum', description: 'Materi, video, dan pembelajaran', target: internal('/edukasi'), icon: 'book-open', tone: 'blue' },
	{ label: 'FAQ', description: 'Pertanyaan yang sering ditanyakan', target: internal('/layanan#faq'), icon: 'circle-help', tone: 'blue' },
	{ label: 'Kontak Kami', description: 'Pertanyaan atau konsultasi', target: internal('/kontak'), icon: 'message-circle', tone: 'blue' },
	{ label: 'Pengaduan', description: 'Laporkan gangguan frekuensi', target: internal('/layanan/pengaduan-gangguan'), icon: 'triangle-alert', tone: 'danger' }
];

// 03. BUILDER
export function buildConnectData({ editorial, contactData }: { editorial: HomepageEditorialDTO; contactData: ContactData }): ConnectData {
	const { connectIntro, finalCTA } = editorial;
	const { address, map, serviceHours, socials, phone, email, whatsapp } = contactData;

	return {
		education: {
			eyebrow: connectIntro.eyebrow,
			title: connectIntro.title,
			description: connectIntro.description,
			action: { label: 'Lihat Materi Edukasi', target: internal('/edukasi') }
		},
		contact: {
			coordinates: { latitude: map.latitude, longitude: map.longitude },
			googleMapsTarget: external(map.googleMapsTarget),
			googleMapsEmbedUrl: map.googleMapsEmbedUrl,
			mapTitle: 'Lokasi Balmon Pekanbaru di Google Maps',
			mapAction: 'Muat peta interaktif',
			mapBadge: 'Balmon Pekanbaru',
			openMapLabel: 'Buka Google Maps',
			address: {
				eyebrow: 'Alamat Kantor',
				text: `${address.text} ${address.postalCode}`.trim(),
				landmark: address.directions,
				directions: 'Petunjuk Lokasi',
				ariaLabel: 'Buka lokasi Balmon Pekanbaru di Google Maps'
			},
			actions: CONNECT_ACTIONS,
			contactHeading: 'Hubungi Kami',
			phone: { ...phone },
			email: { ...email },
			whatsapp: { label: whatsapp.label, target: external(whatsapp.href) },
			instagram: { label: socials.instagram.label, target: external(socials.instagram.url) },
			hours: { days: serviceHours.days, time: serviceHours.time, note: serviceHours.note }
		},
		finalCTA: { brand: finalCTA.brand, title: finalCTA.title, action: { label: finalCTA.actionLabel, target: internal(finalCTA.actionHref) } }
	};
}