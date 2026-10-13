import type { NewsArticleDTO, EducationTopicDTO, VideoMediaDTO } from '$lib/contracts';
import type { PublicationsReader } from '../interfaces';

import articlesData from '$lib/data/publications/articles.json';
import educationData from '$lib/data/publications/education.json';
import videoData from '$lib/data/publications/featured-video.json';

export class StaticPublicationsRepository implements PublicationsReader {
	getArticlesSync(
		limit?: number,
		category?: string,
		featured?: boolean
	): readonly NewsArticleDTO[] {
		let articles = (articlesData as readonly NewsArticleDTO[]).filter((a) => a.published);
		if (category) {
			articles = articles.filter((a) => a.category.toLowerCase() === category.toLowerCase());
		}
		if (featured !== undefined) {
			articles = articles.filter((a) => a.featured === featured);
		}
		return limit ? articles.slice(0, limit) : articles;
	}

	async getArticles(
		limit?: number,
		category?: string,
		featured?: boolean
	): Promise<readonly NewsArticleDTO[]> {
		return this.getArticlesSync(limit, category, featured);
	}

	getArticleBySlugSync(slug: string): NewsArticleDTO | undefined {
		return (articlesData as readonly NewsArticleDTO[]).find((a) => a.slug === slug && a.published);
	}

	async getArticleBySlug(slug: string): Promise<NewsArticleDTO | undefined> {
		return this.getArticleBySlugSync(slug);
	}

	getEducationTopicsSync(): readonly EducationTopicDTO[] {
		return educationData as readonly EducationTopicDTO[];
	}

	async getEducationTopics(): Promise<readonly EducationTopicDTO[]> {
		return this.getEducationTopicsSync();
	}

	getEducationTopicBySlugSync(slug: string): EducationTopicDTO | undefined {
		return (educationData as readonly EducationTopicDTO[]).find((e) => e.slug === slug);
	}

	async getEducationTopicBySlug(slug: string): Promise<EducationTopicDTO | undefined> {
		return this.getEducationTopicBySlugSync(slug);
	}

	getFeaturedVideoSync(): VideoMediaDTO {
		return videoData as VideoMediaDTO;
	}

	async getFeaturedVideo(): Promise<VideoMediaDTO> {
		return this.getFeaturedVideoSync();
	}
}

export const staticPublicationsRepository = new StaticPublicationsRepository();
