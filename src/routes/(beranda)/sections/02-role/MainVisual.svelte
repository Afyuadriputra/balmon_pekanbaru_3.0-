<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';
	import type { RoleData } from '../../data/02-role';

	let { data, fill = false }: { data: RoleData['functions']; fill?: boolean } = $props();
	let imgFailed = $state(false);
	const hasImage = $derived(Boolean(data.image?.source.src) && !imgFailed);
</script>

<!-- 02. EDITORIAL VISUAL LAYER (mode background bento `fill` atau frame 4:3) -->
{#if fill}
	<div class="pointer-events-none absolute inset-0 size-full overflow-hidden bg-[#0A1F30]" aria-hidden="true">
		{#if hasImage && data.image}
			<img
				src={data.image.source.src} alt="" width={data.image.width ?? 800} height={data.image.height ?? 600}
				loading="lazy" decoding="async" onerror={() => (imgFailed = true)}
				class="absolute inset-0 size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
			/>
			<div class="absolute inset-0 bg-linear-to-t from-[#081927]/96 via-[#081927]/56 via-[56%] to-[#081927]/18"></div>
		{:else}
			<div class="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,#1E608F_0%,#102F46_58%,#081927_100%)]"></div>
		{/if}
	</div>
{:else}
	<figure class="group relative isolate aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-soft ring-1 ring-inset ring-border-light/70">
		{#if hasImage && data.image}
			<img src={data.image.source.src} alt={data.image.alt} width={data.image.width ?? 800} height={data.image.height ?? 600} loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="absolute inset-0 size-full object-cover object-center" />
			<div class="pointer-events-none absolute inset-0 bg-linear-to-t from-[#041B35]/95 via-[#041B35]/62 via-[56%] to-transparent" aria-hidden="true"></div>
			<figcaption class="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
				<p class="max-w-[28ch] text-[clamp(1rem,2.1vw,1.25rem)] leading-[1.22] font-semibold tracking-[-.02em]">{data.captionTitle}</p>
				<p class="mt-1.5 text-xs leading-snug text-white/85">{data.caption}</p>
			</figcaption>
		{:else}
			<MediaPlaceholder ratio={data.imageRatio} label="Visual tugas Balmon" />
		{/if}
	</figure>
{/if}