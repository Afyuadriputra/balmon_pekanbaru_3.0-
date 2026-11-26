import type { HeroContentDTO, HomepageEditorialDTO } from '$lib/contracts';
import type { SiteContentReader } from '../interfaces';
import { ApiClient, NotFoundError } from '$lib/api/client';
import { assertValidContract, assertStaticContract } from '$lib/contracts/validator';
import schema from '$lib/contracts/schemas/site-content.schema.json';
import heroPresentation from '$lib/data/site_content/hero.json';
import homepagePresentation from '$lib/data/site_content/homepage.json';

interface LegacyHomepage {
	readonly hero: Omit<HeroContentDTO, 'action' | 'backgroundAssetKeys'> &
		Partial<Pick<HeroContentDTO, 'action' | 'backgroundAssetKeys'>>;
	readonly quickAccess: HomepageEditorialDTO['quickAccess'];
}

export class ApiSiteContentRepository implements SiteContentReader {
	constructor(private readonly client: ApiClient) {}

	async getHero(): Promise<HeroContentDTO> {
		// Preserve the dedicated endpoint; only its 404 permits trying the documented homepage endpoint.
		try {
			const hero = await this.client.get<unknown>('/site-content/hero');
			assertValidContract<HeroContentDTO>(hero, schema.properties.hero, 'HeroContentDTO');
			return hero;
		} catch (error: unknown) {
			if (!(error instanceof NotFoundError)) throw error;
		}
		const data = await this.client.get<unknown>('/site-content/homepage');
		assertValidContract<LegacyHomepage>(
			data,
			schema.$defs.legacyHomepage,
			'Homepage hero response'
		);
		assertStaticContract<HeroContentDTO>(heroPresentation, 'site_content/hero.json');
		const hero = { ...heroPresentation, ...data.hero };
		assertValidContract<HeroContentDTO>(hero, schema.properties.hero, 'HeroContentDTO');
		return hero;
	}

	async getHomepageEditorial(): Promise<HomepageEditorialDTO> {
		const data = await this.client.get<unknown>('/site-content/homepage');
		assertValidContract<HomepageEditorialDTO | LegacyHomepage>(
			data,
			schema.$defs.homepageResponse,
			'Homepage response'
		);
		if ('meta' in data) {
			assertValidContract<HomepageEditorialDTO>(
				data,
				schema.properties.homepage,
				'HomepageEditorialDTO'
			);
			return data;
		}
		// Explicit compatibility mapping for the original {hero, quickAccess} wire, never an error fallback.
		assertStaticContract<HomepageEditorialDTO>(homepagePresentation, 'site_content/homepage.json');
		const editorial = { ...homepagePresentation, quickAccess: data.quickAccess };
		assertValidContract<HomepageEditorialDTO>(
			editorial,
			schema.properties.homepage,
			'HomepageEditorialDTO'
		);
		return editorial;
	}
}
