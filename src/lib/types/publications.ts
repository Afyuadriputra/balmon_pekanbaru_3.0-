import type { ImageMedia, VideoMedia } from '$lib/content/media';
import type { OfficialSource } from './public-information';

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
