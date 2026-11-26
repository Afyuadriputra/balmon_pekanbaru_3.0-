export type ContactLink = { label: string; href: string };

export type ContactData = {
	officeName: string;
	parentAgency: string;
	address: { text: string; city: string; postalCode: string; directions: string };
	phone: ContactLink;
	whatsapp: ContactLink;
	email: ContactLink;
	serviceHours: { days: string; time: string; note: string };
	map: {
		latitude: number;
		longitude: number;
		googleMapsTarget: string;
		googleMapsEmbedUrl: string;
		title: string;
	};
	socials: { instagram: { label: string; url: string } };
};
