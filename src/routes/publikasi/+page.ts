import { getLatestNews, getEducation } from '$lib/content/publications';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		latestNews: getLatestNews(3),
		educationTopics: getEducation()
	};
};

