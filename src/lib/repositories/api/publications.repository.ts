/**
 * API Publications Repository for Balmon Pekanbaru
 * Consumes /articles, /articles/{slug}, /education, /education/{slug}
 * Adheres strictly to OpenAPI 3.1 contracts and provides runtime validation.
 */

import type {
	NewsArticleDTO,
	EducationTopicDTO,
	VideoMediaDTO,
	PublicationMediaDTO
} from '$lib/contracts';
import type { PublicationsReader } from '../interfaces';
import { ApiClient, NotFoundError } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import publicationsSchema from '$lib/contracts/schemas/publications.schema.json';
import fallbackVideoData from '$lib/data/publications/featured-video.json';

const articleItemSchema = publicationsSchema.$defs.articlesResponseItem;
const educationItemSchema = publicationsSchema.$defs.educationResponseItem;

export class ApiPublicationsRepository implements PublicationsReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getArticles(
		limit?: number,
		category?: string,
		featured?: boolean
	): Promise<readonly NewsArticleDTO[]> {
		const data = await this.client.get<unknown>('/articles', {
			params: { limit, category, featured }
		});

		assertValidContract<readonly LegacyArticle[]>(
			data,
			{ type: 'array', items: articleItemSchema },
			'NewsArticleDTO[]'
		);

		const articles = data.map(normalizeLegacyMedia);
		assertValidContract<readonly NewsArticleDTO[]>(
			articles,
			publicationsSchema.properties.articles,
			'NewsArticleDTO[]'
		);
		return articles;
	}

	async getArticleBySlug(slug: string): Promise<NewsArticleDTO | undefined> {
		try {
			const data = await this.client.get<unknown>(`/articles/${encodeURIComponent(slug)}`);
			assertValidContract<LegacyArticle>(data, articleItemSchema, `NewsArticleDTO(${slug})`);
			const article = normalizeLegacyMedia(data);
			assertValidContract<NewsArticleDTO>(
				article,
				publicationsSchema.properties.articles.items,
				'NewsArticleDTO'
			);
			return article;
		} catch (err: unknown) {
			if (err instanceof NotFoundError) {
				return undefined;
			}
			throw err;
		}
	}

	async getEducationTopics(): Promise<readonly EducationTopicDTO[]> {
		const data = await this.client.get<unknown>('/education');

		assertValidContract<readonly LegacyEducation[]>(
			data,
			{ type: 'array', items: educationItemSchema },
			'EducationTopicDTO[]'
		);

		const topics = data.map(normalizeLegacyMedia);
		assertValidContract<readonly EducationTopicDTO[]>(
			topics,
			publicationsSchema.properties.education,
			'EducationTopicDTO[]'
		);
		return topics;
	}

	async getEducationTopicBySlug(slug: string): Promise<EducationTopicDTO | undefined> {
		try {
			const data = await this.client.get<unknown>(`/education/${encodeURIComponent(slug)}`);
			assertValidContract<LegacyEducation>(data, educationItemSchema, `EducationTopicDTO(${slug})`);
			const topic = normalizeLegacyMedia(data);
			assertValidContract<EducationTopicDTO>(
				topic,
				publicationsSchema.properties.education.items,
				'EducationTopicDTO'
			);
			return topic;
		} catch (err: unknown) {
			if (err instanceof NotFoundError) {
				return undefined;
			}
			throw err;
		}
	}

	async getFeaturedVideo(): Promise<VideoMediaDTO> {
		let data: unknown;
		try {
			data = await this.client.get<unknown>('/publications/featured-video');
		} catch (error: unknown) {
			if (!(error instanceof NotFoundError)) throw error;
			data = fallbackVideoData;
		}
		assertValidContract<VideoMediaDTO>(
			data,
			publicationsSchema.properties.featuredVideo,
			'VideoMediaDTO'
		);
		return data;
	}
}

// Original OpenAPI media omitted the discriminator; a URL source has an unambiguous type.
function normalizeLegacyMedia(data: unknown): unknown {
	if (data && typeof data === 'object' && 'image' in data) {
		const image = data.image;
		if (image && typeof image === 'object' && !('type' in image) && 'url' in image) {
			return { ...data, image: { ...image, type: 'url' } };
		}
	}
	return data;
}

type LegacyMedia = Omit<PublicationMediaDTO, 'type'> & {
	readonly type?: PublicationMediaDTO['type'];
};
type LegacyArticle = Omit<NewsArticleDTO, 'image'> & { readonly image?: LegacyMedia };
type LegacyEducation = Omit<EducationTopicDTO, 'image'> & { readonly image?: LegacyMedia };
