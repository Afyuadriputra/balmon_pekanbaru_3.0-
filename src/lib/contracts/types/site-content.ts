/**
 * Site Content Domain DTO Contracts
 */

export interface HeroActionDTO {
	readonly label: string;
	readonly href: string;
}

export interface HeroSloganDTO {
	readonly label: string;
	readonly items: readonly string[];
}

export interface HeroContentDTO {
	readonly eyebrow: string;
	readonly title: {
		readonly first: string;
		readonly second: string;
	};
	readonly description: string;
	readonly action: HeroActionDTO;
	readonly slogan: HeroSloganDTO;
	readonly backgroundAssetKeys: {
		readonly desktop: string;
		readonly mobile: string;
	};
}

export interface QuickAccessItemDTO {
	readonly label: string;
	readonly description: string;
	readonly href: string;
	readonly icon: 'waves' | 'shield-check' | 'radio-tower' | 'circle-help';
	readonly priority: boolean;
}

export interface SiteMetaDTO {
	readonly title: string;
	readonly description: string;
}

export interface HomepageEditorialDTO {
	readonly meta: SiteMetaDTO;
	readonly quickAccess: readonly QuickAccessItemDTO[];
	readonly servicesIntro: {
		readonly heading: {
			readonly first: string;
			readonly second: string;
			readonly prefix: string;
			readonly accent: string;
		};
		readonly description: string;
	};
	readonly updatesIntro: {
		readonly eyebrow: string;
		readonly title: {
			readonly first: string;
			readonly second: string;
		};
		readonly description: string;
	};
	readonly connectIntro: {
		readonly eyebrow: string;
		readonly title: {
			readonly first: string;
			readonly second: string;
		};
		readonly description: string;
	};
	readonly finalCTA: {
		readonly brand: string;
		readonly title: string;
		readonly actionLabel: string;
		readonly actionHref: string;
	};
}
