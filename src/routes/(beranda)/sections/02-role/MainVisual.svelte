<script lang="ts">
	// 01. DEPENDENCIES & STATE
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';

	let { data }: { data: RoleData['functions'] } = $props();
	let imgFailed = $state(false);
	const hasImage = $derived(Boolean(data.image?.source.src) && !imgFailed);
</script>

<!-- 02. EDITORIAL VISUAL FRAME (4:3) -->
<figure class="group relative isolate aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-soft ring-1 ring-inset ring-border-light/70">
	{#if hasImage && data.image}
		<img
			src={data.image.source.src} alt={data.image.alt} width={data.image.width ?? 800} height={data.image.height ?? 600}
			loading="lazy" decoding="async" onerror={() => (imgFailed = true)}
			class="absolute inset-0 size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
		/>

		<!-- Scrim kuat agar caption putih AA+ di atas area foto terang -->
		<div class="pointer-events-none absolute inset-0 bg-linear-to-t from-[#041B35]/95 via-[#041B35]/62 via-[56%] to-transparent" aria-hidden="true"></div>

		<figcaption class="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
			<p class="max-w-[28ch] text-[clamp(1rem,2.1vw,1.25rem)] leading-[1.22] font-semibold tracking-[-.02em]">
				{data.captionTitle}
			</p>
			<p class="mt-1.5 text-xs leading-snug text-white/85">{data.caption}</p>
		</figcaption>
	{:else}
		<MediaPlaceholder ratio={data.imageRatio} label="Visual tugas Balmon" />
	{/if}
</figure>