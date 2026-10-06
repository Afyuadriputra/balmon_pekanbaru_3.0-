<script lang="ts">
	import type { HeroData, QuickAccessData } from '../../data/01-intro';
	import Hero from './Hero.svelte';

	let {
		data
	}: {
		data: {
			hero: HeroData;
			quickAccess: QuickAccessData;
		};
	} = $props();
</script>

<div class="min-w-0 bg-[#F8FBFD]">
	<Hero
		data={data.hero}
		quickAccess={data.quickAccess}
	/>
</div>