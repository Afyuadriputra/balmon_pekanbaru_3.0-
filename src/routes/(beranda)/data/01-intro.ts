import type { ImageMedia, LinkSource } from '$lib/content/media';
import { staticSiteContentRepository } from '$lib/repositories/static/site-content.repository';
import {
	mapHeroToLegacy,
	mapQuickAccessItemToLegacy,
	mapSiteMetaToLegacy
} from '$lib/mappers/site-content.mapper';

// 01. TYPES
type HeroBackground = { desktop: ImageMedia; mobile: ImageMedia };

export type HeroData = {
	eyebrow: string;
	title: { first: string; second: string };
	description: string;
	action: { label: string; target: LinkSource };
	slogan: { label: string; items: readonly string[] };
	background: HeroBackground;
};

export type QuickAccessItem = {
	label: string;
	description: string;
	target: LinkSource;
	icon: 'waves' | 'shield-check' | 'radio-tower' | 'circle-help';
	priority: boolean;
};

const editorial = staticSiteContentRepository.getHomepageEditorialSync();

// 02. PAGE METADATA
export const homeMeta = mapSiteMetaToLegacy(editorial.meta);

// 03. HERO — backed by canonical modular JSON & asset registry
export const hero: HeroData = mapHeroToLegacy(staticSiteContentRepository.getHeroSync());

// 04. QUICK ACCESS
export const quickAccess = editorial.quickAccess.map(
	mapQuickAccessItemToLegacy
) as readonly QuickAccessItem[];

export type QuickAccessData = typeof quickAccess;
