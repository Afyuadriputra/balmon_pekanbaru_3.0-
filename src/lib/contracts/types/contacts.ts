/**
 * Contacts Domain DTO Contracts
 */

export interface ContactAddressDTO {
	readonly street: string;
	readonly city: string;
	readonly postalCode: string;
	readonly directions: string;
}

export interface ContactChannelDTO {
	readonly display: string;
	readonly uri: string;
}

export interface ServiceHoursDTO {
	readonly days: string;
	readonly time: string;
	readonly note: string;
}

export interface GeoLocationDTO {
	readonly latitude: number;
	readonly longitude: number;
	readonly targetUrl: string;
	readonly embedUrl: string;
}

export interface SocialLinkDTO {
	readonly label: string;
	readonly url: string;
}

export interface OfficeContactDTO {
	readonly officeName: string;
	readonly parentAgency: string;
	readonly address: ContactAddressDTO;
	readonly phone: ContactChannelDTO;
	readonly whatsapp: ContactChannelDTO;
	readonly email: ContactChannelDTO;
	readonly serviceHours: ServiceHoursDTO;
	readonly location: GeoLocationDTO;
	readonly socials: {
		readonly instagram: SocialLinkDTO;
	};
}
