<script lang="ts">
	import type { IntroData } from '../../data/01-intro';

	import Hero from './Hero.svelte';

	let {
		data
	}: {
		data: IntroData;
	} = $props();
</script>

<div class="min-w-0 bg-[#041B35]">
	<Hero
		data={data.hero}
		bento={data.bento}
		quickAccess={data.quickAccess}
	/>
</div>