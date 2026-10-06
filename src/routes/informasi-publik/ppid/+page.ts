import { getPpid } from '$lib/content/public-info';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		ppid: getPpid()
	};
};

