<script lang="ts">
	import type { HeroData, QuickAccessData } from '../../data/01-intro';
	import Hero from './Hero.svelte';
	import QuickAccess from './QuickAccess.svelte';

	let { data }: { data: { hero: HeroData; quickAccess: QuickAccessData } } = $props();
</script>

<div class="bg-white">
	<Hero data={data.hero} />
	<QuickAccess data={data.quickAccess} />
</div>