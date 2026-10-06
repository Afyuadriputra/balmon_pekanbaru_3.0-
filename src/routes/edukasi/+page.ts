import { getEducation } from '$lib/content/publications';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		topics: getEducation()
	};
};

