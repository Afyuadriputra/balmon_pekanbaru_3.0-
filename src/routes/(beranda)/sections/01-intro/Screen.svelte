<script lang="ts">
	import Hero from './Hero.svelte';
	import QuickAccess from './QuickAccess.svelte';

	type HeroData = {
		eyebrow: string;
		title: string;
		description: string;
		primaryAction: {
			label: string;
			href: string;
		};
		secondaryAction: {
			label: string;
			href: string;
		};
	};

	let { hero }: { hero: HeroData } = $props();
</script>

<div>
	<Hero data={hero} />
	<QuickAccess />
</div>