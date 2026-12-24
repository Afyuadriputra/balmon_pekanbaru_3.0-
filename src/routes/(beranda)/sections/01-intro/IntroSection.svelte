<script lang="ts">
	import type { IntroData } from '../../data/01-intro';
	import Hero from './Hero.svelte';

	let { data }: { data: IntroData } = $props();
</script>

<div class="min-w-0 bg-section-bg">
	<Hero data={data.hero} bento={data.bento} quickAccess={data.quickAccess} map={data.map ?? null} />
</div>