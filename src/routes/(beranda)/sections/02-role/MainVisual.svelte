<script lang="ts">
	import * as Card from '$lib/components/ui/card/index.js';
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from './MediaPlaceholder.svelte';

	let { data }: { data: RoleData['functions'] } = $props();
	let caption = $derived(data.caption.split(' · '));
</script>

<Card.Root class="group relative size-full aspect-[4/3] overflow-hidden rounded-[22px] border-0 bg-[#E6EEF2] py-0 shadow-none lg:rounded-[24px]">
	{#if data.image?.source.src}
		<img src={data.image.source.src} alt={data.image.alt} loading="lazy" decoding="async"
			class="absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.012]" />
	{:else}
		<MediaPlaceholder ratio={data.imageRatio} label="Main visual" />
	{/if}

	<div class="absolute inset-0 bg-gradient-to-t from-[#061E31]/88 via-[#061E31]/5 to-transparent"></div>

	<!-- Index -->
	<div class="absolute top-5 left-5 flex items-center gap-2 text-white/75">
		<span class="text-[8px] font-semibold tabular-nums">01</span>
		<span class="h-px w-6 bg-[#D8AA43]"></span>
	</div>

	<!-- Caption -->
	<div class="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7">
		<p class="max-w-[75%] text-[clamp(1.6rem,3vw,2.8rem)] leading-[.94] font-semibold tracking-[-.045em] text-white">
			{#each caption as line}
				<span class="block">{line}</span>
			{/each}
		</p>
	</div>
</Card.Root>