import { getComplaint } from '$lib/content/services';
import { getContact } from '$lib/content/contact';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		complaint: getComplaint(),
		contact: getContact()
	};
};

