<script lang="ts">
	import type {
		IntroData
	} from '../../data/01-intro';

	import Hero from './Hero.svelte';

	let { data }: { data: IntroData } = $props();
</script>

<div class="intro-section">
	<Hero
		data={data.hero}
		bento={data.bento}
		quickAccess={data.quickAccess}
	/>
</div>

<style>
	.intro-section {
		width: 100%;
		min-width: 0;
	}
</style>