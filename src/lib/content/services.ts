import { staticServicesRepository } from '$lib/repositories/static/services.repository';
import {
	mapPortalItemToLegacy,
	mapServiceItemToLegacy,
	mapComplaintInfoToLegacy,
	mapFaqItemToLegacy
} from '$lib/mappers/services.mapper';
import type {
	OfficialServiceCategory,
	OfficialServiceLink,
	ServiceItem,
	ComplaintInfo,
	ServiceFaqItem
} from '$lib/types/services';

export type {
	OfficialServiceCategory,
	OfficialServiceLink,
	ServiceItem,
	ComplaintInfo,
	ServiceFaqItem
};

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
