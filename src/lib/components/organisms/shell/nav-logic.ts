import { navigation, type NavigationItem } from './data/navigation';

export type NavTheme = 'hero-dark' | 'hero-light' | 'solid' | 'high-contrast';
export type HeroTheme = 'dark' | 'light';

export interface NavThemeInput {
	isHome: boolean;
	inHero: boolean;
	heroTheme: HeroTheme;
	highContrast: boolean;
	scrolled?: boolean;
}

export interface ScrollState {
	visible: boolean;
	compact: boolean;
	lastScrollY: number;
	accumulatedDelta: number;
}

export interface ScrollInput {
	scrollY: number;
	inHero: boolean;
	interactionLocked: boolean;
	prefersReducedMotion: boolean;
}

export const NAV_SCROLL_THRESHOLDS = {
	compactThreshold: 24,
	hideThreshold: 120,
	downTolerance: 12,
	upTolerance: 8
} as const;

/**
 * Resolves the single authoritative visual theme for both desktop & mobile navigation.
 * Priority: high-contrast > solid (outside hero / internal) > hero-light / hero-dark.
 */
export function resolveNavTheme(input: NavThemeInput): NavTheme {
	if (input.highContrast) return 'high-contrast';
	if (!input.isHome || !input.inHero || input.scrolled) return 'solid';
	return input.heroTheme === 'light' ? 'hero-light' : 'hero-dark';
}

/**
 * Pure direction-aware smart sticky state transition with hysteresis.
 * Prevents jitter on minor scroll deltas and enforces interaction lock.
 */
export function nextScrollState(prev: ScrollState, input: ScrollInput): ScrollState {
	const y = Math.max(0, input.scrollY);
	const compact = y > NAV_SCROLL_THRESHOLDS.compactThreshold;

	if (
		input.interactionLocked ||
		input.prefersReducedMotion ||
		y <= NAV_SCROLL_THRESHOLDS.hideThreshold
	) {
		return {
			visible: true,
			compact,
			lastScrollY: y,
			accumulatedDelta: 0
		};
	}

	const delta = y - prev.lastScrollY;
	if (delta === 0) {
		return { ...prev, compact };
	}

	// Accumulate same-direction scroll; reset when direction reverses
	const sameDirection =
		(delta > 0 && prev.accumulatedDelta >= 0) || (delta < 0 && prev.accumulatedDelta <= 0);
	const nextDelta = sameDirection ? prev.accumulatedDelta + delta : delta;

	let visible = prev.visible;
	let accumulatedDelta = nextDelta;

	if (nextDelta >= NAV_SCROLL_THRESHOLDS.downTolerance) {
		visible = false;
		accumulatedDelta = 0;
	} else if (nextDelta <= -NAV_SCROLL_THRESHOLDS.upTolerance) {
		visible = true;
		accumulatedDelta = 0;
	}

	return {
		visible,
		compact,
		lastScrollY: y,
		accumulatedDelta
	};
}

/**
 * Checks whether a target href (including hash or query params) matches the current URL.
 */
export function isRouteHrefActive(href: string, currentUrl: URL, isBrowser: boolean): boolean {
	const target = new URL(href, currentUrl);
	if (target.pathname !== currentUrl.pathname) return false;
	if (target.hash) return target.hash === currentUrl.hash;
	if (target.search) {
		return (
			isBrowser &&
			[...target.searchParams].every(([key, value]) => currentUrl.searchParams.get(key) === value)
		);
	}
	return !currentUrl.hash && (!isBrowser || !currentUrl.searchParams.has('kategori'));
}

/**
 * Checks whether a top-level navigation item is active for the given pathname.
 */
export function isParentItemActive(item: NavigationItem, pathname: string): boolean {
	if (item.href === '/') return pathname === '/';
	return (
		pathname === item.href ||
		pathname.startsWith(item.href + '/') ||
		(item.href === '/publikasi' && pathname === '/edukasi')
	);
}

/**
 * Finds the parent navigation group label that should auto-expand in the mobile drawer.
 */
export function findActiveGroupLabel(pathname: string): string | null {
	return (
		navigation.find((item) => item.children && isParentItemActive(item, pathname))?.label ?? null
	);
}
