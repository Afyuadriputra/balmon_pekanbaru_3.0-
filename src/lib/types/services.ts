export type OfficialServiceCategory =
	'panduan' | 'perizinan' | 'pembayaran' | 'pengaduan' | 'nelayan';

export type OfficialServiceLink = {
	id: string;
	title: string;
	category: OfficialServiceCategory;
	url: string;
	sourceUrl: string;
};

export type ServiceItem = {
	id: string;
	slug: string;
	title: string;
	summary: string;
	description: string;
	icon: string;
	featured: boolean;
	homeOrder: number;
	active: boolean;
	requirements?: readonly string[];
	steps?: readonly string[];
	officialUrl?: string;
};

export type ComplaintInfo = {
	title: string;
	eyebrow: string;
	description: string;
	actionLabel: string;
	requiredInformation: readonly string[];
	steps: readonly { title: string; detail: string }[];
	channels: { phone: string; email: string; office: string; onlinePortal: string };
};

export type ServiceFaqItem = { question: string; answer: string };
