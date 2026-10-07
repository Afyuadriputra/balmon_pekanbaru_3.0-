<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import MediaPlaceholder from './MediaPlaceholder.svelte';

	let {
		image,
		ratio,
		label,
		index,
		class: className = '',
		captionClass = 'p-4 sm:p-5',
		children
	}: {
		image?: { source: { src?: string }; alt: string; width?: number; height?: number } | null;
		ratio: string;
		label: string;
		index: string;
		class?: string;
		captionClass?: string;
		children?: Snippet;
	} = $props();
</script>

<Card.Root
	class="group relative size-full min-w-0 overflow-hidden rounded-[20px] border-0 bg-[#E6EEF2] py-0 shadow-none lg:rounded-[24px] {className}">
	{#if image?.source.src}
		<img
			src={image.source.src}
			alt={image.alt}
			width={image.width}
			height={image.height}
			loading="lazy"
			decoding="async"
			class="absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.012]" />
	{:else}
		<MediaPlaceholder {ratio} {label} />
	{/if}

	<div class="absolute inset-0 bg-linear-to-t from-[#061E31]/88 via-[#061E31]/5 to-transparent" aria-hidden="true"></div>

	<div class="absolute top-4 left-4 flex items-center gap-2 text-white/80 sm:top-5 sm:left-5" aria-hidden="true">
		<span class="text-[11px] font-semibold tabular-nums">{index}</span>
		<span class="h-px w-6 bg-[#D8AA43]"></span>
	</div>

	<div class="absolute inset-x-0 bottom-0 {captionClass}">
		{@render children?.()}
	</div>
</Card.Root>