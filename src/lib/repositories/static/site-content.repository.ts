import type { HeroContentDTO, HomepageEditorialDTO } from '$lib/contracts';
import type { SiteContentReader } from '../interfaces';

import heroData from '$lib/data/site_content/hero.json';
import homepageData from '$lib/data/site_content/homepage.json';

export class StaticSiteContentRepository implements SiteContentReader {
	getHero(): HeroContentDTO {
		return heroData as HeroContentDTO;
	}

	getHomepageEditorial(): HomepageEditorialDTO {
		return homepageData as HomepageEditorialDTO;
	}
}

export const staticSiteContentRepository = new StaticSiteContentRepository();
