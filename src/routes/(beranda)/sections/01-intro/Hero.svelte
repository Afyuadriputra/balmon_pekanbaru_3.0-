
<script lang="ts">
	import { onMount } from 'svelte';

	import type {
		HeroBentoData,
		HeroData,
		QuickAccessData
	} from '../../data/01-intro';

	import {
		createHeroCarousel,
		scheduleImagePreload
	} from './hero-carousel.svelte';

	import HeroBentoSlide from './HeroBentoSlide.svelte';
	import HeroControls from './HeroControls.svelte';
	import HeroEditorialSlide from './HeroEditorialSlide.svelte';
	import QuickAccess from './QuickAccess.svelte';

	let {
		data,
		bento,
		quickAccess
	}: {
		data: HeroData;
		bento: HeroBentoData;
		quickAccess: QuickAccessData;
	} = $props();

	let sectionEl = $state<HTMLElement | null>(null);

	const carousel = createHeroCarousel(2);

	const isSorotan = $derived(
		carousel.activeIndex === 1
	);

	/* =========================================
	   01. CAROUSEL ENVIRONMENT
	========================================= */

	onMount(() => carousel.attachEnvironment());

	/* =========================================
	   02. PRELOAD HERO MEDIA
	========================================= */

	$effect(() => {
		const urls = [
			bento.slots.lead.image.source.src,

			bento.slots.compactTop.image.source.src,

			...(bento.slots.compactBottom.variant === 'leaders'
				? bento.slots.compactBottom.leaders.map(
						(leader) => leader.photoUrl
					)
				: [
						bento.slots.compactBottom.image.source.src
					]),

			bento.slots.sideFeature.variant === 'video'
				? bento.slots.sideFeature.thumbnail.source.src
				: bento.slots.sideFeature.image.source.src
		];

		return scheduleImagePreload(urls);
	});

	/* =========================================
	   03. FOCUS MANAGEMENT
	========================================= */

	function handleFocusOut(event: FocusEvent) {
		const target = event.relatedTarget as Node | null;

		if (!target || !sectionEl?.contains(target)) {
			carousel.setFocused(false);
		}
	}
</script>

<section
	id="hero"
	bind:this={sectionEl}
	aria-labelledby="hero-heading"
	aria-roledescription="carousel"
	class="hero-section"
	class:sorotan={isSorotan}
	data-hero-theme={isSorotan ? 'light' : 'dark'}
	onpointerenter={(event) => {
		if (event.pointerType === 'mouse') {
			carousel.setHovered(true);
		}
	}}
	onpointerleave={() => carousel.setHovered(false)}
	onfocusin={() => carousel.setFocused(true)}
	onfocusout={handleFocusOut}
>
	<h1 id="hero-heading" class="sr-only">
		Balmon Pekanbaru
	</h1>

	<!-- Adaptive Background -->
	<div class="hero-ambient" aria-hidden="true"></div>

	<!-- Shared Hero Container -->
	<div class="hero-shell">

		<!-- Equal-size Slide Stage -->
		<div class="hero-stage">

			<!-- Slide 01: Profil -->
			<div
				id="hero-slide-0"
				role="tabpanel"
				aria-labelledby="hero-tab-0"
				aria-hidden={isSorotan}
				inert={isSorotan}
				class="hero-panel"
				class:active={!isSorotan}
			>
				<HeroEditorialSlide {data} />
			</div>

			<!-- Slide 02: Sorotan -->
			<div
				id="hero-slide-1"
				role="tabpanel"
				aria-labelledby="hero-tab-1"
				aria-hidden={!isSorotan}
				inert={!isSorotan}
				class="hero-panel"
				class:active={isSorotan}
			>
				<HeroBentoSlide data={bento} />
			</div>

		</div>

		<!-- Persistent Carousel Controls -->
		<div class="hero-controls-wrapper">
			<HeroControls
				activeIndex={carousel.activeIndex}
				progress={carousel.progress}
				isAutoPlayAllowed={carousel.isAutoPlayAllowed}
				isUserPaused={carousel.isUserPaused}
				isPaused={carousel.isPaused}
				announcement={carousel.announcement}
				onSelect={(index) => carousel.selectSlide(index)}
				onTogglePause={() => carousel.togglePause()}
			/>
		</div>

		<!-- Persistent Service Dock -->
		<div class="hero-dock">
			<QuickAccess
				data={quickAccess}
				light={isSorotan}
			/>
		</div>

	</div>
</section>

<style>
	/* =========================================
	   01. SHARED HERO DESIGN TOKENS
	========================================= */

	.hero-section {
		/* Shared dimensions */
		--header-offset: 69px;
		--hero-content-width: 1320px;
		--hero-inline-padding: clamp(16px, 3.6vw, 48px);
		--hero-top-padding: 16px;
		--hero-controls-height: 92px;

		/* Profil theme */
		--hero-background: #041b35;
		--hero-foreground: #ffffff;
		--hero-muted: #b9ccdf;
		--hero-accent: #58c7f4;
		--hero-focus: #58c7f4;
		--hero-border: rgba(255, 255, 255, 0.14);

		/* Carousel controls */
		--control-surface: rgba(255, 255, 255, 0.06);
		--control-active: rgba(255, 255, 255, 0.12);
		--control-hover: rgba(255, 255, 255, 0.09);
		--control-text: #ffffff;
		--control-muted: #b9ccdf;
		--control-progress: #58c7f4;

		/* Quick access */
		--dock-surface: transparent;
		--dock-hover: rgba(255, 255, 255, 0.05);
		--dock-text: #ffffff;
		--dock-muted: #b9ccdf;
		--dock-border: rgba(255, 255, 255, 0.14);
		--dock-icon: #58c7f4;
		--dock-priority: #fca5a5;
		--dock-priority-bg: rgba(239, 68, 68, 0.08);

		position: relative;
		isolation: isolate;

		width: 100%;
		min-width: 0;
		min-height: 100svh;

		box-sizing: border-box;

		margin-top: calc(0px - var(--header-offset));
		padding-top: var(--header-offset);

		overflow: clip;

		font-family: inherit;

		background: var(--hero-background);
		color: var(--hero-foreground);

		transition:
			background-color 300ms ease,
			color 150ms ease;
	}

	/* =========================================
	   02. SOROTAN PORCELAIN THEME

	   Only colors change.
	   Sizes remain identical to Profil.
	========================================= */

	.hero-section.sorotan {
		--hero-background: #f5f5f7;
		--hero-foreground: #0a0a0b;
		--hero-muted: #52525b;
		--hero-accent: #0052cc;
		--hero-focus: #0052cc;
		--hero-border: #e2e2e7;

		/* Carousel controls */
		--control-surface: rgba(255, 255, 255, 0.88);
		--control-active: #f5f5f7;
		--control-hover: #e5e5ea;
		--control-text: #0a0a0b;
		--control-muted: #52525b;
		--control-progress: #0a0a0b;

		/* Quick access */
		--dock-surface: #ffffff;
		--dock-hover: #f5f5f7;
		--dock-text: #0a0a0b;
		--dock-muted: #52525b;
		--dock-border: #e5e5ea;
		--dock-icon: #0a0a0b;
		--dock-priority: #9b0010;
		--dock-priority-bg: #fff6f5;
	}

	/* =========================================
	   03. ADAPTIVE BACKGROUND
	========================================= */

	.hero-ambient {
		position: absolute;
		inset: 0;
		z-index: -1;

		pointer-events: none;

		background:
			radial-gradient(
				ellipse at 76% 43%,
				rgba(12, 65, 112, 0.7),
				transparent 58%
			),
			linear-gradient(
				145deg,
				#04172d,
				#052747
			);

		opacity: 1;

		transition: opacity 300ms ease;
	}

	.sorotan .hero-ambient {
		opacity: 0;
	}

	/* =========================================
	   04. SHARED HERO CONTAINER

	   Both slides:
	   - Same width
	   - Same padding
	   - Same minimum height
	========================================= */

	.hero-shell {
		position: relative;

		display: flex;
		flex-direction: column;

		width: min(100%, var(--hero-content-width));
		min-width: 0;

		min-height: calc(
			100svh - var(--header-offset)
		);

		margin-inline: auto;

		padding:
			var(--hero-top-padding)
			var(--hero-inline-padding)
			0;

		box-sizing: border-box;
	}

	/* =========================================
	   05. EQUAL-SIZE CAROUSEL STAGE

	   Both panels occupy the same grid area.
	   The largest panel determines stage height.
	========================================= */

	.hero-stage {
		position: relative;

		display: grid;
		flex: 1 1 auto;

		grid-template-columns: minmax(0, 1fr);

		align-items: stretch;

		width: 100%;
		min-width: 0;
		min-height: 0;
	}

	/* Inactive panels retain layout dimensions */

	.hero-panel {
		grid-area: 1 / 1;

		display: flex;
		flex-direction: column;

		align-self: stretch;

		width: 100%;
		min-width: 0;
		min-height: 0;

		visibility: hidden;
		opacity: 0;

		pointer-events: none;
		z-index: 0;
	}

	/* Only the active panel is interactive */

	.hero-panel.active {
		visibility: visible;
		opacity: 1;

		pointer-events: auto;
		z-index: 1;

		animation: hero-enter 300ms
			cubic-bezier(.2, 0, 0, 1) both;
	}

	@keyframes hero-enter {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	/* =========================================
	   06. PERSISTENT CAROUSEL CONTROLS
	========================================= */

	.hero-controls-wrapper {
		display: flex;
		flex-shrink: 0;

		align-items: center;
		justify-content: flex-end;

		width: 100%;
		min-width: 0;

		min-height: var(--hero-controls-height);

		padding-block: 16px 20px;

		box-sizing: border-box;
	}

	/* =========================================
	   07. PERSISTENT SERVICE DOCK
	========================================= */

	.hero-dock {
		position: relative;
		isolation: isolate;

		flex-shrink: 0;

		width: 100%;
		min-width: 0;
	}

	/* Full-bleed background without layout shift */

	.hero-dock::before {
		content: '';

		position: absolute;
		inset: 0 -100vw;
		z-index: -1;

		pointer-events: none;

		background: var(--dock-surface);

		transition: background-color 300ms ease;
	}

	/* =========================================
	   08. LARGE DESKTOP
	========================================= */

	@media (min-width: 1280px) {
		.hero-section {
			--header-offset: 79px;
		}
	}

	/* =========================================
	   09. TABLET
	========================================= */

	@media (max-width: 1023px) {
		.hero-section {
			--hero-inline-padding: 24px;
		}
	}

	/* =========================================
	   10. MOBILE
	========================================= */

	@media (max-width: 640px) {
		.hero-section {
			--hero-inline-padding: 16px;
			--hero-top-padding: 16px;
			--hero-controls-height: 80px;
		}

		.hero-controls-wrapper {
			justify-content: stretch;
			padding-block: 12px 16px;
		}

		.hero-dock {
			width: calc(
				100% + var(--hero-inline-padding) * 2
			);

			margin-inline: calc(
				0px - var(--hero-inline-padding)
			);
		}
	}

	/* =========================================
	   11. REDUCED MOTION
	========================================= */

	@media (prefers-reduced-motion: reduce) {
		.hero-section,
		.hero-ambient,
		.hero-dock::before {
			transition: none;
		}

		.hero-panel.active {
			animation: none;
		}
	}

	/* =========================================
	   12. HIGH CONTRAST
	========================================= */

	:global(html[data-high-contrast='true'] #hero :is(a, button):focus-visible) {
		outline: 3px solid var(--hero-focus) !important;
		outline-offset: 3px !important;
	}
</style>
