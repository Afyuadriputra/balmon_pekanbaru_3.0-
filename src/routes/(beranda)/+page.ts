import type { PageLoad } from './$types';
import { hero, homeMeta } from './data/static';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		meta: homeMeta,
		hero
	};
};