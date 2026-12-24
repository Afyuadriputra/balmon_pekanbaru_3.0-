<script lang="ts">
	import type { HeroBentoData, HeroData, QuickAccessData } from '../../data/01-intro';
	import type { HeroMapData } from '../../data/01-intro-map';
	import { HERO_ROTATE_INTERVAL_MS, createHeroCarousel, scheduleImagePreload } from './hero-carousel.svelte';
	import HeroBentoSlide from './HeroBentoSlide.svelte';
	import HeroControls from './HeroControls.svelte';
	import HeroEditorialSlide from './HeroEditorialSlide.svelte';
	import HeroMapBackdrop from './HeroMapBackdrop.svelte';
	import QuickAccess from './QuickAccess.svelte';

	// 01. PROPS & STATE
	let {
		data, bento, quickAccess, map = null
	}: { data: HeroData; bento: HeroBentoData; quickAccess: QuickAccessData; map?: HeroMapData | null } = $props();
	let sectionEl = $state<HTMLElement | null>(null);
	const carousel = createHeroCarousel(2);

	// 02. PRELOAD & ENVIRONMENT
	const bentoUrls = (s: HeroBentoData): string[] => [
		s.slots.lead.image.source.src,
		s.slots.compactTop.image.source.src,
		...(s.slots.compactBottom.variant === 'leaders'
			? s.slots.compactBottom.leaders.map((l) => l.photoUrl)
			: [s.slots.compactBottom.image.source.src]),
		s.slots.sideFeature.variant === 'video'
			? s.slots.sideFeature.thumbnail.source.src
			: s.slots.sideFeature.image.source.src
	];

	$effect(() => {
		const cleanupEnv = carousel.attachEnvironment();
		const cleanupPreload = scheduleImagePreload(bentoUrls(bento));
		return () => { cleanupEnv(); cleanupPreload(); };
	});

	// 03. HANDLERS
	const onPointer = (state: boolean) => (e: PointerEvent) => { if (e.pointerType === 'mouse') carousel.setHovered(state); };
	const onFocusOut = (e: FocusEvent) => {
		const next = e.relatedTarget as Node | null;
		if (!next || !sectionEl?.contains(next)) carousel.setFocused(false);
	};

	const fadeCls = 'transition-opacity duration-500 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none';
	const panelCls = (active: boolean) =>
		`col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col ${fadeCls} ${active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'}`;
</script>

<section
	bind:this={sectionEl} id="hero" aria-labelledby="hero-title" aria-roledescription="carousel"
	onpointerenter={onPointer(true)} onpointerleave={onPointer(false)}
	onfocusin={() => carousel.setFocused(true)} onfocusout={onFocusOut}
	class="relative isolate -mt-[69px] min-h-svh overflow-x-clip bg-hero-bg pt-[69px] xl:-mt-[79px] xl:pt-[79px]"
>
	<!-- 01. BG SLIDE 1: SVG KARTOGRAFI RIAU -->
	<div aria-hidden="true" class={['pointer-events-none absolute inset-0 overflow-hidden', fadeCls, carousel.activeIndex === 0 ? 'opacity-100' : 'opacity-0']}>
		<HeroMapBackdrop mapData={map} />
	</div>

	<!-- 02. BG SLIDE 2: AMBIENT WASH -->
	<div aria-hidden="true" class={['pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_82%_8%,rgba(1,175,238,0.12),transparent_70%)]', fadeCls, carousel.activeIndex === 1 ? 'opacity-100' : 'opacity-0']}></div>

	<!-- 03. LAYOUT SHELL -->
	<div class="relative z-10 mx-auto flex min-h-[calc(100svh-69px)] w-full max-w-[1760px] flex-col px-4 pt-3 pb-3 sm:px-6 sm:pt-4 sm:pb-4 lg:px-8 xl:min-h-[calc(100svh-79px)] xl:px-10 xl:pt-5 xl:pb-4">
		<!-- 04. SLIDE STACK (ZERO-CLS) -->
		<div class="grid min-h-0 flex-1">
			<div id="hero-slide-0" role="tabpanel" aria-labelledby="hero-tab-0" inert={carousel.activeIndex !== 0} aria-hidden={carousel.activeIndex !== 0} class={panelCls(carousel.activeIndex === 0)}>
				<HeroEditorialSlide {data} />
			</div>
			<div id="hero-slide-1" role="tabpanel" aria-labelledby="hero-tab-1" inert={carousel.activeIndex !== 1} aria-hidden={carousel.activeIndex !== 1} class={panelCls(carousel.activeIndex === 1)}>
				<HeroBentoSlide data={bento} />
			</div>
		</div>

		<!-- 05. CONTROLS & QUICK ACCESS -->
		<div class="mt-2.5 mb-2.5 shrink-0 sm:mt-3 sm:mb-3">
			<HeroControls
				activeIndex={carousel.activeIndex} isAutoPlayAllowed={carousel.isAutoPlayAllowed} isUserPaused={carousel.isUserPaused}
				isPaused={carousel.isPaused} cycleKey={carousel.cycleKey} intervalMs={HERO_ROTATE_INTERVAL_MS} announcement={carousel.announcement}
				onSelect={(index) => carousel.selectSlide(index, true)} onTogglePause={() => carousel.togglePause()} onCycleComplete={() => carousel.handleCycleComplete()}
			/>
		</div>
		<div class="shrink-0"><QuickAccess data={quickAccess} /></div>
	</div>
</section>

<style>
	/* 01. High contrast focus ring */
	:global(html[data-high-contrast='true'] #hero :is(a, button):focus-visible) { outline: 3px solid #fff !important; outline-offset: 2px !important; }
</style>