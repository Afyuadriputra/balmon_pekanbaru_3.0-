import { error } from '@sveltejs/kit';
import { getPublicationsRepository } from '$lib/repositories';
import { mapNewsArticleToLegacy } from '$lib/mappers/publications.mapper';
import type { EntryGenerator, PageServerLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = async () => {
	const repo = getPublicationsRepository();
	const articles = await repo.getArticles();
	return articles.map((a) => ({ slug: a.slug }));
};

export const load: PageServerLoad = async ({ params, fetch }) => {
	const repo = getPublicationsRepository({ fetch });
	const articleDto = await repo.getArticleBySlug(params.slug);
	if (!articleDto) {
		throw error(404, 'Berita tidak ditemukan');
	}
	return {
		article: mapNewsArticleToLegacy(articleDto)
	};
};
