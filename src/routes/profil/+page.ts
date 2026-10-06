import { getProfile } from '$lib/content/profile';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		profile: getProfile()
	};
};

