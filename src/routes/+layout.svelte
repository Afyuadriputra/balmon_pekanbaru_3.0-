<script lang="ts">
	import { page } from '$app/state';
	import { onMount, untrack } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import type Lenis from 'lenis';
	import '@fontsource-variable/noto-sans';
	import notoSansLatinWoff2 from '@fontsource-variable/noto-sans/files/noto-sans-latin-wght-normal.woff2?url';
	import '../app.css';

	import Navbar from '$lib/components/organisms/shell/Navbar.svelte';
	import MobileNav from '$lib/components/organisms/shell/MobileNav.svelte';
	import Footer from '$lib/components/organisms/shell/Footer.svelte';
	import WebsiteFeedbackCTA from '$lib/components/atoms/WebsiteFeedbackCTA.svelte';
	import WebsiteFeedbackDialog from '$lib/components/organisms/shell/WebsiteFeedbackDialog.svelte';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import {
		accessibilityPreferences,
		setAccessibilityContext
	} from '$lib/accessibility/preferences.svelte';
	import {
		pageTransitionController,
		isTransitionEligible,
		preloadTransitionEngine
	} from '$lib/motion/page-transition';

	let { children } = $props();
	let heroMode = $state(page.url.pathname === '/');
	let transitionMounted = $state(false);
	let feedbackDialogOpen = $state(false);
	const isErrorPage = $derived(page.status >= 400);

	setAccessibilityContext(accessibilityPreferences);

	onMount(() => {
		accessibilityPreferences.init();

		// Preload transition engine on first user interaction intent
		const onUserIntent = () => {
			transitionMounted = true;
			preloadTransitionEngine();
			window.removeEventListener('pointerdown', onUserIntent);
			window.removeEventListener('touchstart', onUserIntent);
			window.removeEventListener('keydown', onUserIntent);
		};
		window.addEventListener('pointerdown', onUserIntent, { passive: true, once: true });
		window.addEventListener('touchstart', onUserIntent, { passive: true, once: true });
		window.addEventListener('keydown', onUserIntent, { passive: true, once: true });

		const desktop = window.matchMedia(
			'(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
		);
		let lenis: Lenis | undefined,
			loading = false,
			disposed = false;

		async function updateScroll() {
			if (!desktop.matches) {
				lenis?.destroy();
				lenis = undefined;
				return;
			}

			if (lenis || loading) return;
			loading = true;

			try {
				const { default: Lenis } = await import('lenis');
				if (disposed || !desktop.matches) return;

				lenis = new Lenis({
					autoRaf: true,
					anchors: true,
					smoothWheel: true,
					wheelMultiplier: 0.9
				});
			} finally {
				loading = false;
			}
		}

		const onChange = () => void updateScroll();
		desktop.addEventListener('change', onChange);
		void updateScroll();

		return () => {
			disposed = true;
			window.removeEventListener('pointerdown', onUserIntent);
			window.removeEventListener('touchstart', onUserIntent);
			window.removeEventListener('keydown', onUserIntent);
			desktop.removeEventListener('change', onChange);
			lenis?.destroy();
		};
	});

	$effect(() => {
		const isHome = page.url.pathname === '/';

		return untrack(() => {
			if (!isHome) {
				if (heroMode !== false) {
					heroMode = false;
				}
				return;
			}

			const hero = document.querySelector<HTMLElement>('#hero');
			if (!hero) {
				if (heroMode !== false) {
					heroMode = false;
				}
				return;
			}

			const getNavHeight = () => (window.innerWidth >= 1280 ? 78 : 68);

			// Avoid forced synchronous reflow on initial mount
			if (window.scrollY === 0) {
				heroMode = true;
			} else {
				const navHeight = getNavHeight();
				const heroRect = hero.getBoundingClientRect();
				heroMode = heroRect.bottom > navHeight;
			}

			let observer: IntersectionObserver | undefined;

			const setupObserver = () => {
				observer?.disconnect();
				const currentNavHeight = getNavHeight();
				observer = new IntersectionObserver(
					([entry]) => {
						const isHero = entry.isIntersecting;
						if (heroMode !== isHero) {
							heroMode = isHero;
						}
					},
					{
						rootMargin: `-${currentNavHeight}px 0px 0px 0px`,
						threshold: 0
					}
				);
				observer.observe(hero);
			};

			setupObserver();

			const xlQuery = window.matchMedia('(min-width: 1280px)');
			const onBreakpointChange = () => setupObserver();
			xlQuery.addEventListener('change', onBreakpointChange);

			return () => {
				xlQuery.removeEventListener('change', onBreakpointChange);
				observer?.disconnect();
			};
		});
	});

	onNavigate((navigation) => {
		if (!isTransitionEligible(navigation)) return;

		return new Promise<() => void>((resolve) => {
			pageTransitionController
				.cover()
				.then(() => {
					resolve(() => {
						void pageTransitionController.reveal();
					});
				})
				.catch(() => {
					pageTransitionController.reset();
					resolve(() => {});
				});
		});
	});
</script>

<svelte:head>
	<meta property="og:site_name" content={INSTITUTION_IDENTITY.officialName} />
	<link
		rel="preload"
		as="font"
		type="font/woff2"
		href={notoSansLatinWoff2}
		crossorigin="anonymous"
	/>
</svelte:head>

<a
	href="#main-content"
	class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:items-center focus:rounded-lg focus:bg-[#006FB4] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl focus:ring-2 focus:ring-[#C7942F] focus:ring-offset-2 focus:outline-none"
>
	Lewati ke konten utama
</a>

<Navbar {heroMode} />
<MobileNav {heroMode} />

<main id="main-content" tabindex="-1" class="min-w-0 overflow-x-clip outline-none">
	{@render children()}
</main>

{#if !isErrorPage}
	<Footer onOpenFeedback={() => (feedbackDialogOpen = true)} />
{/if}

<WebsiteFeedbackCTA
	hidden={heroMode || isErrorPage || accessibilityPreferences.panelOpen}
	dialogOpen={feedbackDialogOpen}
	onOpen={() => (feedbackDialogOpen = true)}
/>
<WebsiteFeedbackDialog bind:open={feedbackDialogOpen} />

{#if accessibilityPreferences.panelOpen}
	{#await import('$lib/components/accessibility/AccessibilityPanel.svelte') then { default: AccessibilityPanel }}
		<AccessibilityPanel />
	{/await}
{/if}
{#if transitionMounted}
	{#await import('$lib/components/motion/PageTransitionOverlay.svelte') then { default: PageTransitionOverlay }}
		<PageTransitionOverlay />
	{/await}
{/if}
