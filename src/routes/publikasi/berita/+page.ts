import { getPublicationsRepository } from '$lib/repositories';
import { mapNewsArticleToLegacy } from '$lib/mappers/publications.mapper';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async ({ fetch }) => {
	const repo = getPublicationsRepository({ fetch });
	const articleDtos = await repo.getArticles();

	return {
		articles: articleDtos.map(mapNewsArticleToLegacy)
	};
};
