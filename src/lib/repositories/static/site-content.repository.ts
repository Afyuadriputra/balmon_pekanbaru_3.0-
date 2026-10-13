import type { HeroContentDTO, HomepageEditorialDTO } from '$lib/contracts';
import type { SiteContentReader } from '../interfaces';

import heroData from '$lib/data/site_content/hero.json';
import homepageData from '$lib/data/site_content/homepage.json';

export class StaticSiteContentRepository implements SiteContentReader {
	getHeroSync(): HeroContentDTO {
		return heroData as HeroContentDTO;
	}

	async getHero(): Promise<HeroContentDTO> {
		return this.getHeroSync();
	}

	getHomepageEditorialSync(): HomepageEditorialDTO {
		return homepageData as HomepageEditorialDTO;
	}

	async getHomepageEditorial(): Promise<HomepageEditorialDTO> {
		return this.getHomepageEditorialSync();
	}
}

export const staticSiteContentRepository = new StaticSiteContentRepository();
