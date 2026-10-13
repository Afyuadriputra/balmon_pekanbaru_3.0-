import type { ImageMedia, VideoMedia } from './media';
import { staticPublicationsRepository } from '$lib/repositories/static/publications.repository';
import {
	mapFeaturedVideoToLegacy,
	mapNewsArticleToLegacy,
	mapEducationTopicToLegacy
} from '$lib/mappers/publications.mapper';

export type OfficialSource = {
	label: string;
	publisher: string;
	url: string;
};

export type NewsArticle = {
	id: string;
	slug: string;
	title: string;
	excerpt: string;
	content: readonly string[];
	publishedAt: string;
	category: string;
	source: OfficialSource;
	image?: ImageMedia;
	video?: VideoMedia;
	featured: boolean;
	published: boolean;
};

export type EducationTopic = {
	id: string;
	slug: string;
	title: string;
	summary: string;
	content: readonly string[];
	icon: string;
	source: OfficialSource;
	image?: ImageMedia;
	video?: VideoMedia;
};

export type NewsArticleWithImage = NewsArticle & { image: ImageMedia };

const PLACEHOLDER_16_9 = '/images/placeholders/publication-16x9.svg';

export const placeholderImage = (alt: string): ImageMedia => ({
	source: { type: 'file', src: PLACEHOLDER_16_9 },
	alt,
	width: 1600,
	height: 900
});

// Canonical modular JSON via Static Repository & Mappers
export const featuredSpectrumVideo: VideoMedia & { id: string; eyebrow: string } =
	mapFeaturedVideoToLegacy(staticPublicationsRepository.getFeaturedVideoSync());

export const newsArticles: readonly NewsArticle[] = staticPublicationsRepository
	.getArticlesSync()
	.map(mapNewsArticleToLegacy);

export const educationTopics: readonly EducationTopic[] = staticPublicationsRepository
	.getEducationTopicsSync()
	.map((topic) => mapEducationTopicToLegacy(topic, featuredSpectrumVideo));

export function getNews(): readonly NewsArticle[] {
	return newsArticles.filter((article) => article.published);
}

export function getLatestNews(limit = 3): readonly NewsArticle[] {
	return getNews().slice(0, limit);
}

export function getHomepageNews(limit = 3): readonly NewsArticleWithImage[] {
	return getNews()
		.filter((article): article is NewsArticleWithImage => Boolean(article.image))
		.slice(0, limit);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
	return getNews().find((article) => article.slug === slug);
}

export function getEducation(): readonly EducationTopic[] {
	return educationTopics;
}
