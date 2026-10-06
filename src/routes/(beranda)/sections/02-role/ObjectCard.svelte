<script lang="ts">
	import * as Card from '$lib/components/ui/card/index.js';
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from './MediaPlaceholder.svelte';

	type Item = RoleData['monitoredObjects'][number];

	let {
		item,
		number,
		compact = false
	}: {
		item: Item;
		number: string;
		compact?: boolean;
	} = $props();
</script>

<Card.Root class="group relative size-full min-h-[170px] overflow-hidden rounded-[20px] border-0 bg-[#E6EEF2] py-0 shadow-none">
	{#if item.image?.source.src}
		<img src={item.image.source.src} alt={item.image.alt}
			width={item.image.width} height={item.image.height}
			loading="lazy" decoding="async"
			class="absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.012]" />
	{:else}
		<MediaPlaceholder ratio={item.ratio} label={item.label} />
	{/if}

	<div class="absolute inset-0 bg-gradient-to-t from-[#061E31]/88 via-[#061E31]/5 to-transparent"></div>

	<!-- Index -->
	<div class="absolute top-3.5 left-3.5 flex items-center gap-2 text-white/70">
		<span class="text-[8px] font-semibold tabular-nums">{number}</span>
		<span class="h-px w-5 bg-[#D8AA43]"></span>
	</div>

	<!-- Label -->
	<div class="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
		<p class={[
			'line-clamp-2 max-w-[90%] font-semibold tracking-[-.025em] text-white',
			compact ? 'text-[11px] leading-[1.1] sm:text-[13px]' : 'text-[13px] leading-[1.08] sm:text-[15px]'
		]}>
			{item.label}
		</p>
	</div>
</Card.Root>