import { getPublicationsRepository } from '$lib/repositories';
import {
	mapNewsArticleToLegacy,
	mapEducationTopicToLegacy,
	mapFeaturedVideoToLegacy
} from '$lib/mappers/publications.mapper';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async ({ fetch }) => {
	const repo = getPublicationsRepository({ fetch });
	const [articleDtos, topicDtos, videoDto] = await Promise.all([
		repo.getArticles(3),
		repo.getEducationTopics(),
		repo.getFeaturedVideo()
	]);

	const video = mapFeaturedVideoToLegacy(videoDto);

	return {
		latestNews: articleDtos.map(mapNewsArticleToLegacy),
		educationTopics: topicDtos.map((t) => mapEducationTopicToLegacy(t, video))
	};
};
