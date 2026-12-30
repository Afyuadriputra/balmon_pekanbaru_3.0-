import { describe, it, expect } from 'vitest';
import {
	findActiveGroupLabel,
	isParentItemActive,
	isRouteHrefActive,
	nextScrollState,
	resolveNavTheme,
	type ScrollState
} from './nav-logic';
import { navigation } from './data/navigation';

describe('Navbar V3 — Pure State & Theme Logic', () => {
	describe('resolveNavTheme', () => {
		it('prioritizes high-contrast over all other states', () => {
			expect(
				resolveNavTheme({ isHome: true, inHero: true, heroTheme: 'dark', highContrast: true })
			).toBe('high-contrast');
			expect(
				resolveNavTheme({ isHome: false, inHero: false, heroTheme: 'light', highContrast: true })
			).toBe('high-contrast');
		});

		it('returns hero-dark for Hero Profil and hero-light for Hero Sorotan when inHero on home', () => {
			expect(
				resolveNavTheme({ isHome: true, inHero: true, heroTheme: 'dark', highContrast: false })
			).toBe('hero-dark');
			expect(
				resolveNavTheme({ isHome: true, inHero: true, heroTheme: 'light', highContrast: false })
			).toBe('hero-light');
		});

		it('returns solid when outside hero on home or on internal pages', () => {
			expect(
				resolveNavTheme({ isHome: true, inHero: false, heroTheme: 'dark', highContrast: false })
			).toBe('solid');
			expect(
				resolveNavTheme({ isHome: false, inHero: true, heroTheme: 'light', highContrast: false })
			).toBe('solid');
		});
	});

	describe('nextScrollState (Smart Sticky & Hysteresis)', () => {
		const initial: ScrollState = {
			visible: true,
			compact: false,
			lastScrollY: 0,
			accumulatedDelta: 0
		};

		it('stays visible and expanded at top of page', () => {
			const s = nextScrollState(initial, {
				scrollY: 10,
				inHero: true,
				interactionLocked: false,
				prefersReducedMotion: false
			});
			expect(s.visible).toBe(true);
			expect(s.compact).toBe(false);
		});

		it('switches to compact past 24px and hides after sustained downward scroll past 120px', () => {
			const s0 = nextScrollState(initial, {
				scrollY: 120,
				inHero: true,
				interactionLocked: false,
				prefersReducedMotion: false
			});
			expect(s0.compact).toBe(true);
			expect(s0.visible).toBe(true);

			const s1 = nextScrollState(s0, {
				scrollY: 126,
				inHero: true,
				interactionLocked: false,
				prefersReducedMotion: false
			});
			expect(s1.visible).toBe(true);

			// Minor 4px jitter (total 10px < 12px) should not hide
			const sJitter = nextScrollState(s1, {
				scrollY: 130,
				inHero: true,
				interactionLocked: false,
				prefersReducedMotion: false
			});
			expect(sJitter.visible).toBe(true);

			// Sustained downward delta >= 12px hides navbar
			const sHide = nextScrollState(sJitter, {
				scrollY: 142,
				inHero: false,
				interactionLocked: false,
				prefersReducedMotion: false
			});
			expect(sHide.visible).toBe(false);
		});

		it('reveals on upward scroll >= 8px and ignores minor upward jitter', () => {
			const hidden: ScrollState = {
				visible: false,
				compact: true,
				lastScrollY: 400,
				accumulatedDelta: 0
			};
			const sSmallUp = nextScrollState(hidden, {
				scrollY: 396,
				inHero: false,
				interactionLocked: false,
				prefersReducedMotion: false
			});
			expect(sSmallUp.visible).toBe(false);

			const sReveal = nextScrollState(sSmallUp, {
				scrollY: 390,
				inHero: false,
				interactionLocked: false,
				prefersReducedMotion: false
			});
			expect(sReveal.visible).toBe(true);
			expect(sReveal.compact).toBe(true);
		});

		it('forces visible when interactionLocked or prefersReducedMotion is true', () => {
			const hidden: ScrollState = {
				visible: false,
				compact: true,
				lastScrollY: 500,
				accumulatedDelta: 0
			};
			expect(
				nextScrollState(hidden, {
					scrollY: 540,
					inHero: false,
					interactionLocked: true,
					prefersReducedMotion: false
				}).visible
			).toBe(true);

			expect(
				nextScrollState(hidden, {
					scrollY: 540,
					inHero: false,
					interactionLocked: false,
					prefersReducedMotion: true
				}).visible
			).toBe(true);
		});
	});

	describe('Route matching & Active Group Detection', () => {
		it('matches exact routes, hashes, and query params', () => {
			const url = new URL('https://example.com/informasi-publik?kategori=regulasi');
			expect(isRouteHrefActive('/informasi-publik?kategori=regulasi', url, true)).toBe(true);
			expect(isRouteHrefActive('/informasi-publik', url, true)).toBe(false);

			const hashUrl = new URL('https://example.com/profil#visi-misi');
			expect(isRouteHrefActive('/profil#visi-misi', hashUrl, true)).toBe(true);
			expect(isRouteHrefActive('/profil', hashUrl, true)).toBe(false);
		});

		it('identifies parent active items including /edukasi under Publikasi', () => {
			const publikasi = navigation.find((i) => i.label === 'Publikasi')!;
			expect(isParentItemActive(publikasi, '/edukasi')).toBe(true);
			expect(findActiveGroupLabel('/layanan/pengaduan-gangguan')).toBe('Layanan');
			expect(findActiveGroupLabel('/')).toBeNull();
		});
	});
});
