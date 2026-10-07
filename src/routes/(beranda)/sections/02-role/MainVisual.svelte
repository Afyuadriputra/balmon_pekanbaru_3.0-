<script lang="ts">
	import type { RoleData } from '../../data/02-role';
	import MediaCard from './MediaCard.svelte';

	let { data }: { data: RoleData['functions'] } = $props();
	let caption = $derived(data.caption.split(' Â· '));
</script>

<MediaCard
	image={data.image}
	ratio={data.imageRatio}
	label="Main visual"
	index="01"
	class="aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]"
	captionClass="p-5 sm:p-6 lg:p-7">
	<p class="max-w-[80%] text-[clamp(1.6rem,3vw,2.8rem)] leading-[.96] font-semibold tracking-[-.04em] text-white">
		{#each caption as line}
			<span class="block">{line}</span>
		{/each}
	</p>
</MediaCard>