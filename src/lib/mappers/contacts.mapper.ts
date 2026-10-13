import type { OfficeContactDTO } from '$lib/contracts';
import type { ContactData } from '$lib/content/contact';

export function mapOfficeContactToLegacy(dto: OfficeContactDTO): ContactData {
	return {
		officeName: dto.officeName,
		parentAgency: dto.parentAgency,
		address: {
			text: dto.address.street,
			city: dto.address.city,
			postalCode: dto.address.postalCode,
			directions: dto.address.directions
		},
		phone: {
			label: dto.phone.display,
			href: dto.phone.uri
		},
		whatsapp: {
			label: dto.whatsapp.display,
			href: dto.whatsapp.uri
		},
		email: {
			label: dto.email.display,
			href: dto.email.uri
		},
		serviceHours: {
			days: dto.serviceHours.days,
			time: dto.serviceHours.time,
			note: dto.serviceHours.note
		},
		map: {
			latitude: dto.location.latitude,
			longitude: dto.location.longitude,
			googleMapsTarget: dto.location.targetUrl,
			googleMapsEmbedUrl: dto.location.embedUrl,
			title: 'Peta Lokasi Kantor Balmon Pekanbaru'
		},
		socials: {
			instagram: {
				label: dto.socials.instagram.label,
				url: dto.socials.instagram.url
			}
		}
	};
}
