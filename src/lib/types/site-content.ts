import type { ImageMedia, LinkSource } from '$lib/content/media';

export type HeroBackground = {
	desktop: ImageMedia;
	mobile: ImageMedia;
};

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

export type QuickAccessData = readonly QuickAccessItem[];
