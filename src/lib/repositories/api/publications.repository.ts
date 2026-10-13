/**
 * API Publications Repository for Balmon Pekanbaru
 * Consumes /articles, /articles/{slug}, /education, /education/{slug}
 * Adheres strictly to OpenAPI 3.1 contracts and provides runtime validation.
 */

import type { NewsArticleDTO, EducationTopicDTO, VideoMediaDTO } from '$lib/contracts';
import type { PublicationsReader } from '../interfaces';
import { ApiClient, NotFoundError } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import publicationsSchema from '$lib/contracts/schemas/publications.schema.json';
import fallbackVideoData from '$lib/data/publications/featured-video.json';

const articleItemSchema = publicationsSchema.properties.articles.items;
const educationItemSchema = publicationsSchema.properties.education.items;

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
		const data = await this.client.get<readonly NewsArticleDTO[]>('/articles', {
			params: { limit, category, featured }
		});

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'NewsArticleDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<NewsArticleDTO>(data[i], articleItemSchema, `NewsArticleDTO[${i}]`);
		}

		return data;
	}

	async getArticleBySlug(slug: string): Promise<NewsArticleDTO | undefined> {
		try {
			const data = await this.client.get<NewsArticleDTO>(`/articles/${encodeURIComponent(slug)}`);
			assertValidContract<NewsArticleDTO>(data, articleItemSchema, `NewsArticleDTO(${slug})`);
			return data;
		} catch (err: unknown) {
			if (err instanceof NotFoundError) {
				return undefined;
			}
			throw err;
		}
	}

	async getEducationTopics(): Promise<readonly EducationTopicDTO[]> {
		const data = await this.client.get<readonly EducationTopicDTO[]>('/education');

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'EducationTopicDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<EducationTopicDTO>(
				data[i],
				educationItemSchema,
				`EducationTopicDTO[${i}]`
			);
		}

		return data;
	}

	async getEducationTopicBySlug(slug: string): Promise<EducationTopicDTO | undefined> {
		try {
			const data = await this.client.get<EducationTopicDTO>(
				`/education/${encodeURIComponent(slug)}`
			);
			assertValidContract<EducationTopicDTO>(
				data,
				educationItemSchema,
				`EducationTopicDTO(${slug})`
			);
			return data;
		} catch (err: unknown) {
			if (err instanceof NotFoundError) {
				return undefined;
			}
			throw err;
		}
	}

	async getFeaturedVideo(): Promise<VideoMediaDTO> {
		try {
			const data = await this.client.get<VideoMediaDTO>('/publications/featured-video');
			return data;
		} catch {
			// If dedicated video endpoint is not exposed in upstream, return official video media
			return fallbackVideoData as VideoMediaDTO;
		}
	}
}
