import { staticServicesRepository } from '$lib/repositories/static/services.repository';
import {
	mapPortalItemToLegacy,
	mapServiceItemToLegacy,
	mapComplaintInfoToLegacy,
	mapFaqItemToLegacy
} from '$lib/mappers/services.mapper';

// 01. OFFICIAL REGISTRY — tautan dari Linktree Sarpel
export const sarpelSource = {
	label: 'Daftar Link Pelayanan Balmon Pekanbaru',
	url: 'https://linktr.ee/sarpel.balmon.pku'
} as const;

export const officialServiceUrls = {
	panduan: 'https://pelayanansdppi.postel.go.id/panduan-tutorial',
	telsus: 'https://telsus.komdigi.go.id/login',
	maritim: 'https://isr-maritim.komdigi.go.id/',
	isr: 'https://isr.postel.go.id/',
	billing: 'https://billing-isr.komdigi.go.id/',
	gangguan: 'https://laporgangguansfr.postel.go.id/',
	iarIkrap: 'https://iar-ikrap.postel.go.id/',
	serena: 'https://serena.postel.go.id/'
} as const;

export type OfficialServiceCategory =
	| 'panduan'
	| 'perizinan'
	| 'pembayaran'
	| 'pengaduan'
	| 'nelayan';

export type OfficialServiceLink = {
	id: string;
	title: string;
	category: OfficialServiceCategory;
	url: string;
	sourceUrl: string;
};

// 02. TYPES — kontrak lama dipertahankan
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

// 03. REPOSITORY INSTANCES — backed by canonical modular JSON
export const officialServiceLinks: readonly OfficialServiceLink[] = staticServicesRepository
	.getPortalsSync()
	.map(mapPortalItemToLegacy);

export const servicesData: readonly ServiceItem[] = staticServicesRepository
	.getCatalogSync()
	.map(mapServiceItemToLegacy);

export const complaintData: ComplaintInfo = mapComplaintInfoToLegacy(
	staticServicesRepository.getComplaintInfoSync()
);

export const serviceFaqData: readonly ServiceFaqItem[] = staticServicesRepository
	.getFaqsSync()
	.map(mapFaqItemToLegacy);

// 04. PUBLIC API — backward compatible
export const getServices = (): readonly ServiceItem[] => servicesData;
export const getComplaint = (): ComplaintInfo => complaintData;
export const getServiceFaq = (): readonly ServiceFaqItem[] => serviceFaqData;

export const getOfficialServiceLinks = (
	category?: OfficialServiceCategory
): readonly OfficialServiceLink[] =>
	category
		? officialServiceLinks.filter((item) => item.category === category)
		: officialServiceLinks;
