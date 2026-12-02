<script lang="ts">
	import { ImageIcon } from '@lucide/svelte';
	import type { ImageMedia } from '$lib/content/media';

	let {
		image,
		ratio,
		label = 'Foto',
		fill = false,
		imgClass = 'size-full object-cover object-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.015]'
	}: {
		image?: ImageMedia | null;
		ratio: string;
		label?: string;
		fill?: boolean;
		imgClass?: string;
	} = $props();

	let failed = $state(false);
</script>

<div
	class={fill
		? 'absolute inset-0 overflow-hidden bg-[#EAF1F5]'
		: 'relative size-full overflow-hidden bg-[#EAF1F5]'}
>
	{#if !failed && image?.source.src}
		<img
			src={image.source.src}
			alt={image.alt}
			width={image.width ?? 800}
			height={image.height ?? 600}
			loading="lazy"
			decoding="async"
			onerror={() => (failed = true)}
			class={imgClass}
		/>
	{:else}
		<div class="grid size-full min-h-[110px] place-items-center">
			<div class="text-center text-ink-muted">
				<ImageIcon size={22} strokeWidth={1.5} class="mx-auto opacity-60" aria-hidden="true" />
				<p class="mt-2 text-xs font-semibold">{label}</p>
				<p class="mt-1 text-xs">{ratio}</p>
			</div>
		</div>
	{/if}
</div>
