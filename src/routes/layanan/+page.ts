import { getServices, getServiceFaq } from '$lib/content/services';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		services: getServices(),
		faq: getServiceFaq()
	};
};
