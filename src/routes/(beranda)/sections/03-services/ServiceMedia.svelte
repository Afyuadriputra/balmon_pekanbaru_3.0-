<script lang="ts">
	import { ImageIcon } from '@lucide/svelte';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import type { ImageMedia } from '$lib/content/media';

	let {
		image, ratio, label = 'Foto', fill = false
	}: {
		image?: ImageMedia | null;
		ratio: string;
		label?: string;
		fill?: boolean;
	} = $props();
</script>

<div class={[fill ? 'absolute inset-0' : 'relative size-full', 'overflow-hidden bg-[#EAF1F5]']}>
	{#if image?.source.src}
		<img
			src={image.source.src}
			alt={image.alt}
			loading="lazy"
			decoding="async"
			class="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
		/>
	{:else}
		<div class="grid size-full place-items-center">
			<div class="text-center text-[#607482]">
				<ImageIcon size={20} strokeWidth={1.5} class="mx-auto opacity-55" />
				<p class="mt-2 text-[8px] font-bold tracking-[.14em] uppercase">{label}</p>
				<p class="mt-1 text-lg font-semibold text-[#123F69]">{ratio}</p>
			</div>
		</div>
	{/if}

	<Badge
		variant="secondary"
		class="absolute top-3 right-3 border-0 bg-white/85 px-2.5 py-1 text-[8px] font-semibold text-[#526775] shadow-none backdrop-blur-md"
	>
		{ratio}
	</Badge>
</div>