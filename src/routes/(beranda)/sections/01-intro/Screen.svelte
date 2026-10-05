<script lang="ts">
	import type {
		HeroData,
		QuickAccessData
	} from '../../data/01-intro';

	import Hero from './Hero.svelte';
	import QuickAccess from './QuickAccess.svelte';

	type IntroData = {
		hero: HeroData;
		quickAccess: QuickAccessData;
	};

	let { data }: { data: IntroData } = $props();
</script>

<div class="bg-white">
	<Hero data={data.hero} />
	<QuickAccess data={data.quickAccess} />
</div>