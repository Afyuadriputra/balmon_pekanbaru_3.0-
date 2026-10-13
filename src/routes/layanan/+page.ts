import { getServicesRepository } from '$lib/repositories';
import {
	mapServiceItemToLegacy,
	mapFaqItemToLegacy,
	mapPortalItemToLegacy
} from '$lib/mappers/services.mapper';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async ({ fetch }) => {
	const repo = getServicesRepository({ fetch });
	const [catalogDtos, faqDtos, portalDtos] = await Promise.all([
		repo.getCatalog(),
		repo.getFaqs(),
		repo.getPortals()
	]);

	return {
		services: catalogDtos.map(mapServiceItemToLegacy),
		faq: faqDtos.map(mapFaqItemToLegacy),
		officialPortals: portalDtos.map(mapPortalItemToLegacy)
	};
};
