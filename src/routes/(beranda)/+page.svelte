<script lang="ts">
	import type { PageProps } from './$types';

	import IntroSection from './sections/01-intro/IntroSection.svelte';
	import RoleSection from './sections/02-role/RoleSection.svelte';
	import ServicesSection from './sections/03-services/ServicesSection.svelte';
	import CoverageSection from './sections/04-coverage/CoverageSection.svelte';
	import PerformanceSection from './sections/05-performance/PerformanceSection.svelte';
	import UpdatesSection from './sections/06-updates/UpdatesSection.svelte';
	import ConnectSection from './sections/07-connect/ConnectSection.svelte';

	let { data }: PageProps = $props();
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
<RoleSection data={data.role} />
<ServicesSection data={data.services} />
<CoverageSection data={data.coverage} />
<PerformanceSection data={data.performance} />
<UpdatesSection data={data.updates} />
<ConnectSection data={data.connect} />

<style>
	:global(#main-content > section:nth-of-type(n + 2)) {
		content-visibility: auto;
		contain-intrinsic-size: auto 700px;
	}
</style>
