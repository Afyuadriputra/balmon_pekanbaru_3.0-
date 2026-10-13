import { getPublicationsRepository } from '$lib/repositories';
import {
	mapEducationTopicToLegacy,
	mapFeaturedVideoToLegacy
} from '$lib/mappers/publications.mapper';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async ({ fetch }) => {
	const repo = getPublicationsRepository({ fetch });
	const [topics, videoDto] = await Promise.all([
		repo.getEducationTopics(),
		repo.getFeaturedVideo()
	]);
	const video = mapFeaturedVideoToLegacy(videoDto);

	return {
		topics: topics.map((t) => mapEducationTopicToLegacy(t, video))
	};
};
