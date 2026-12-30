import { browser } from '$app/environment';
import {
	nextScrollState,
	resolveNavTheme,
	type HeroTheme,
	type NavTheme,
	type ScrollState
} from './nav-logic';

/**
 * Reactive Navigation Controller (Svelte 5 Runes).
 * Observes #hero[data-hero-theme] and hero boundary without duplicating carousel state.
 */
export class NavController {
	#isHome = $state(false);
	#inHero = $state(false);
	#heroTheme = $state<HeroTheme>('dark');
	#highContrast = $state(false);
	#megaMenuOpen = $state(false);
	#mobileDrawerOpen = $state(false);
	#accessibilityPanelOpen = $state(false);
	#focusWithinNav = $state(false);
	#prefersReducedMotion = $state(false);
	#scroll = $state<ScrollState>({
		visible: true,
		compact: false,
		lastScrollY: 0,
		accumulatedDelta: 0
	});

	readonly interactionLocked = $derived(
		this.#megaMenuOpen ||
			this.#mobileDrawerOpen ||
			this.#accessibilityPanelOpen ||
			this.#focusWithinNav
	);

	readonly theme: NavTheme = $derived(
		resolveNavTheme({
			isHome: this.#isHome,
			inHero: this.#inHero,
			heroTheme: this.#heroTheme,
			highContrast: this.#highContrast,
			scrolled: this.#scroll.compact
		})
	);

	readonly visible = $derived(
		this.interactionLocked || this.#prefersReducedMotion ? true : this.#scroll.visible
	);

	readonly compact = $derived(this.#scroll.compact);
	readonly isHeroSurface = $derived(this.theme === 'hero-dark' || this.theme === 'hero-light');

	setRouteContext(isHome: boolean, heroModeFallback = false): void {
		this.#isHome = isHome;
		if (!isHome) {
			this.#inHero = false;
			this.#heroTheme = 'dark';
		} else if (heroModeFallback && !browser) {
			this.#inHero = true;
		}
	}

	setPreferences(highContrast: boolean, panelOpen: boolean): void {
		this.#highContrast = highContrast;
		this.#accessibilityPanelOpen = panelOpen;
	}

	setMegaMenuOpen(open: boolean): void {
		this.#megaMenuOpen = open;
	}

	setMobileDrawerOpen(open: boolean): void {
		this.#mobileDrawerOpen = open;
	}

	setFocusWithinNav(focused: boolean): void {
		this.#focusWithinNav = focused;
	}

	resetVisibility(): void {
		this.#scroll = {
			visible: true,
			compact: browser ? window.scrollY > 24 : false,
			lastScrollY: browser ? window.scrollY : 0,
			accumulatedDelta: 0
		};
	}

	/**
	 * Attaches DOM observers & rAF-throttled passive scroll listener.
	 * Returns cleanup function for Svelte $effect / onMount.
	 */
	attach(getNavHeight: () => number): () => void {
		if (!browser) return () => {};

		const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		const syncMotion = () => {
			this.#prefersReducedMotion = motionQuery.matches;
		};
		syncMotion();
		motionQuery.addEventListener('change', syncMotion);

		let heroEl: HTMLElement | null = null;
		let heroObserver: IntersectionObserver | undefined;
		let themeObserver: MutationObserver | undefined;

		const syncHeroElement = () => {
			heroEl = document.getElementById('hero');
			heroObserver?.disconnect();
			themeObserver?.disconnect();

			if (!this.#isHome || !heroEl) {
				this.#inHero = false;
				return;
			}

			const readHeroTheme = () => {
				const raw = heroEl?.getAttribute('data-hero-theme');
				this.#heroTheme = raw === 'light' ? 'light' : 'dark';
			};
			readHeroTheme();

			themeObserver = new MutationObserver(readHeroTheme);
			themeObserver.observe(heroEl, {
				attributes: true,
				attributeFilter: ['data-hero-theme']
			});

			const navH = getNavHeight();
			if (window.scrollY === 0) {
				this.#inHero = true;
			} else {
				this.#inHero = heroEl.getBoundingClientRect().bottom > navH;
			}

			heroObserver = new IntersectionObserver(
				([entry]) => {
					this.#inHero = entry.isIntersecting;
				},
				{ rootMargin: `-${navH}px 0px 0px 0px`, threshold: 0 }
			);
			heroObserver.observe(heroEl);
		};

		syncHeroElement();

		let raf = 0;
		const onScroll = () => {
			if (raf) return;
			raf = requestAnimationFrame(() => {
				raf = 0;
				const y = window.scrollY;
				if (this.#isHome && heroEl) {
					this.#inHero = heroEl.getBoundingClientRect().bottom > getNavHeight();
				}
				this.#scroll = nextScrollState(this.#scroll, {
					scrollY: y,
					inHero: this.#inHero,
					interactionLocked: this.interactionLocked,
					prefersReducedMotion: this.#prefersReducedMotion
				});
			});
		};

		const xlQuery = window.matchMedia('(min-width: 1280px)');
		const onBreakpoint = () => syncHeroElement();

		window.addEventListener('scroll', onScroll, { passive: true });
		xlQuery.addEventListener('change', onBreakpoint);

		return () => {
			if (raf) cancelAnimationFrame(raf);
			motionQuery.removeEventListener('change', syncMotion);
			window.removeEventListener('scroll', onScroll);
			xlQuery.removeEventListener('change', onBreakpoint);
			heroObserver?.disconnect();
			themeObserver?.disconnect();
		};
	}
}
