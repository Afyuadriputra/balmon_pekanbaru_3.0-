<script lang="ts">
	import type { PageProps } from './$types';

	import IntroScreen from './sections/01-intro/Screen.svelte';
	import RoleScreen from './sections/02-role/Screen.svelte';
	import ServicesScreen from './sections/03-services/Screen.svelte';
	import CoverageScreen from './sections/04-coverage/Screen.svelte';
	import PerformanceScreen from './sections/05-performance/Screen.svelte';
	import UpdatesScreen from './sections/06-updates/Screen.svelte';
	import ConnectScreen from './sections/07-connect/Screen.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta name="description" content={data.meta.description} />
</svelte:head>

<IntroScreen hero={data.hero} />
<RoleScreen />
<ServicesScreen />
<CoverageScreen />
<PerformanceScreen />
<UpdatesScreen />
<ConnectScreen />