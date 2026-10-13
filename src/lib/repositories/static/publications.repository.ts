import type {
	NewsArticleDTO,
	EducationTopicDTO,
	VideoMediaDTO
} from '$lib/contracts';
import type { PublicationsReader } from '../interfaces';

import articlesData from '$lib/data/publications/articles.json';
import educationData from '$lib/data/publications/education.json';
import videoData from '$lib/data/publications/featured-video.json';

export class StaticPublicationsRepository implements PublicationsReader {
	getArticles(limit?: number): readonly NewsArticleDTO[] {
		const articles = (articlesData as readonly NewsArticleDTO[]).filter((a) => a.published);
		return limit ? articles.slice(0, limit) : articles;
	}

	getArticleBySlug(slug: string): NewsArticleDTO | undefined {
		return (articlesData as readonly NewsArticleDTO[]).find(
			(a) => a.slug === slug && a.published
		);
	}

	getEducationTopics(): readonly EducationTopicDTO[] {
		return educationData as readonly EducationTopicDTO[];
	}

	getEducationTopicBySlug(slug: string): EducationTopicDTO | undefined {
		return (educationData as readonly EducationTopicDTO[]).find((e) => e.slug === slug);
	}

	getFeaturedVideo(): VideoMediaDTO {
		return videoData as VideoMediaDTO;
	}
}

export const staticPublicationsRepository = new StaticPublicationsRepository();
