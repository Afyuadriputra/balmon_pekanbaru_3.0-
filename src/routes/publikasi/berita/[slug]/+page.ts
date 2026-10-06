import { error } from '@sveltejs/kit';
import { getNews, getNewsBySlug } from '$lib/content/publications';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return getNews().map((a) => ({ slug: a.slug }));
};

export const load: PageLoad = ({ params }) => {
	const article = getNewsBySlug(params.slug);
	if (!article) {
		throw error(404, 'Berita tidak ditemukan');
	}
	return {
		article
	};
};

