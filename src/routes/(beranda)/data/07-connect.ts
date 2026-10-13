import type { LinkSource } from '$lib/content/media';
import { contactData } from '$lib/content/contact';
import { staticSiteContentRepository } from '$lib/repositories/static/site-content.repository';

// 01. HELPERS
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });
const address = `${contactData.address.text} ${contactData.address.postalCode}`;

const editorial = staticSiteContentRepository.getHomepageEditorial();

// 02. HOMEPAGE CONNECT DATA
export const connect = {
	education: {
		eyebrow: editorial.connectIntro.eyebrow,
		title: editorial.connectIntro.title,
		description: editorial.connectIntro.description,
		action: { label: 'Lihat Materi Edukasi', target: internal('/edukasi') }
	},

	contact: {
		// Single Source of Truth: contact.ts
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

		// Empat aksi existing; tidak menambah kartu/kolom baru.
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
} as const;

export type ConnectData = typeof connect;
