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

	onMount(() => carousel.attachEnvironment());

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

	<div class="hero-ambient" aria-hidden="true"></div>

	<div class="hero-shell">
		<div class="hero-stage">
			<div
				id="hero-slide-0"
				role="tabpanel"
				aria-labelledby="hero-tab-0"
				aria-hidden={carousel.activeIndex !== 0}
				inert={carousel.activeIndex !== 0}
				class="hero-panel"
				class:active={carousel.activeIndex === 0}
			>
				<HeroEditorialSlide {data} />
			</div>

			<div
				id="hero-slide-1"
				role="tabpanel"
				aria-labelledby="hero-tab-1"
				aria-hidden={carousel.activeIndex !== 1}
				inert={carousel.activeIndex !== 1}
				class="hero-panel"
				class:active={carousel.activeIndex === 1}
			>
				<HeroBentoSlide data={bento} />
			</div>
		</div>

		<div class="hero-controls">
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

		<div class="hero-quick-access">
			<QuickAccess data={quickAccess} />
		</div>
	</div>
</section>

<style>
	.hero-section {
		--header-offset: 69px;
		--hero-cyan: #58c7f4;
		--hero-gold: #d8aa43;

		position: relative;
		isolation: isolate;

		min-height: 100svh;

		margin-top: calc(0px - var(--header-offset));
		padding-top: var(--header-offset);

		overflow: clip;

		background: #041b35;
		color: #ffffff;
	}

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
	}

	.hero-shell {
		position: relative;

		display: flex;
		flex-direction: column;

		width: min(100%, 1600px);
		min-height: calc(100svh - var(--header-offset));

		margin-inline: auto;
		padding: 16px clamp(20px, 3.6vw, 72px);
	}

	.hero-stage {
		display: grid;

		flex: 1;
		min-width: 0;
		min-height: 0;
	}

	.hero-panel {
		grid-area: 1 / 1;

		display: flex;
		flex-direction: column;

		min-width: 0;
		min-height: 0;

		opacity: 0;
		pointer-events: none;

		transition: opacity 700ms cubic-bezier(.2, 0, 0, 1);
	}

	.hero-panel.active {
		opacity: 1;
		pointer-events: auto;
		z-index: 1;
	}

	.hero-controls {
		padding-block: 16px;
	}

	.hero-quick-access {
		flex-shrink: 0;
		padding-bottom: 4px;
	}

	@media (min-width: 1280px) {
		.hero-section {
			--header-offset: 79px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-panel {
			transition: none;
		}
	}

	:global(html[data-high-contrast='true'] #hero :is(a, button):focus-visible) {
		outline: 3px solid #fff !important;
		outline-offset: 3px !important;
	}
</style>