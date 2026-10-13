/**
 * API Site Content Repository for Balmon Pekanbaru
 * Consumes /site-content/homepage
 * Validates against site content domain contract.
 */

import type { HeroContentDTO, HomepageEditorialDTO } from '$lib/contracts';
import type { SiteContentReader } from '../interfaces';
import { ApiClient } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import siteContentSchema from '$lib/contracts/schemas/site-content.schema.json';
import fallbackHeroData from '$lib/data/site_content/hero.json';
import fallbackHomepageData from '$lib/data/site_content/homepage.json';

const heroSchema = siteContentSchema.properties.hero;
const homepageSchema = siteContentSchema.properties.homepage;

export class ApiSiteContentRepository implements SiteContentReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getHero(): Promise<HeroContentDTO> {
		try {
			const data = await this.client.get<HeroContentDTO>('/site-content/hero');
			assertValidContract<HeroContentDTO>(data, heroSchema, 'HeroContentDTO');
			return data;
		} catch {
			return fallbackHeroData as HeroContentDTO;
		}
	}

	async getHomepageEditorial(): Promise<HomepageEditorialDTO> {
		try {
			const data = await this.client.get<HomepageEditorialDTO>('/site-content/homepage');
			assertValidContract<HomepageEditorialDTO>(data, homepageSchema, 'HomepageEditorialDTO');
			return data;
		} catch {
			return fallbackHomepageData as HomepageEditorialDTO;
		}
	}
}
