<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';

	import IntroSection from './sections/01-intro/IntroSection.svelte';

	let { data }: PageProps = $props();

	let belowFoldSentinel: HTMLDivElement | undefined = $state();
	let loadBelowFold = $state(false);

	onMount(() => {
		if (window.location.hash && window.location.hash !== '#hero') {
			loadBelowFold = true;
			return;
		}

		const activate = () => {
			loadBelowFold = true;
		};

		const onAnchorClick = (e: MouseEvent) => {
			const link = (e.target as HTMLElement | null)?.closest?.('a[href*="#"]');
			if (link) activate();
		};
		window.addEventListener('hashchange', activate, { passive: true });
		window.addEventListener('scroll', activate, { passive: true, once: true });
		window.addEventListener('click', onAnchorClick, { capture: true, passive: true });

		if (!belowFoldSentinel || typeof IntersectionObserver === 'undefined') {
			activate();
			return () => {
				window.removeEventListener('hashchange', activate);
				window.removeEventListener('scroll', activate);
				window.removeEventListener('click', onAnchorClick, { capture: true });
			};
		}

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					activate();
					observer.disconnect();
				}
			},
			{ rootMargin: '0px' }
		);
		observer.observe(belowFoldSentinel);

		return () => {
			observer.disconnect();
			window.removeEventListener('hashchange', activate);
			window.removeEventListener('scroll', activate);
			window.removeEventListener('click', onAnchorClick, { capture: true });
		};
	});
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta name="description" content={data.meta.description} />
	<link
		rel="preload"
		as="image"
		type="image/webp"
		href={data.intro.hero.background.mobile.source.src}
		media="(max-width: 767px)"
		fetchpriority="high"
	/>
	<link
		rel="preload"
		as="image"
		type="image/webp"
		href={data.intro.hero.background.desktop.source.src}
		media="(min-width: 768px)"
		fetchpriority="high"
	/>
</svelte:head>

<IntroSection data={data.intro} />

<div bind:this={belowFoldSentinel} aria-hidden="true" class="h-px w-full"></div>

{#if loadBelowFold}
	{#await Promise.all([
		import('./sections/02-role/RoleSection.svelte'),
		import('./sections/03-services/ServicesSection.svelte'),
		import('./sections/04-coverage/CoverageSection.svelte'),
		import('./sections/05-performance/PerformanceSection.svelte'),
		import('./sections/06-updates/UpdatesSection.svelte'),
		import('./sections/07-connect/ConnectSection.svelte')
	]) then [
		{ default: RoleSection },
		{ default: ServicesSection },
		{ default: CoverageSection },
		{ default: PerformanceSection },
		{ default: UpdatesSection },
		{ default: ConnectSection }
	]}
		<RoleSection data={data.role} />
		<ServicesSection data={data.services} />
		<CoverageSection data={data.coverage} />
		<PerformanceSection data={data.performance} />
		<UpdatesSection data={data.updates} />
		<ConnectSection data={data.connect} />
	{/await}
{:else}
	<section id="about" aria-hidden="true" class="min-h-[400px]"></section>
	<section id="services" aria-hidden="true" class="min-h-[400px]"></section>
	<section id="work-region" aria-hidden="true" class="min-h-[400px]"></section>
	<section id="performance" aria-hidden="true" class="min-h-[400px]"></section>
	<section id="updates" aria-hidden="true" class="min-h-[400px]"></section>
	<section id="education-contact" aria-hidden="true" class="min-h-[400px]"></section>
{/if}
