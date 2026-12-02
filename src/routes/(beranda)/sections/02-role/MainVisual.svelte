<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';

	interface MainVisualProps {
		data: RoleData['functions'];
	}

	// 02. PROPS
	let { data }: MainVisualProps = $props();
</script>

<figure
	class="group relative isolate min-h-[185px] overflow-hidden rounded-xl bg-[#EAF2F8] sm:min-h-[230px] lg:aspect-[4/3] lg:min-h-0"
>
	<!-- 03. Visual rendering -->
	{#if data.image?.source.src}
		<img
			src={data.image.source.src}
			alt={data.image.alt}
			width={data.image.width ?? 800}
			height={data.image.height ?? 600}
			loading="lazy"
			decoding="async"
			class="absolute inset-0 size-full object-cover object-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.015]"
		/>
	{:else}
		<MediaPlaceholder ratio={data.imageRatio} label="Visual tugas Balmon" />
	{/if}

	<!-- Contrast overlay -->
	<div
		class="pointer-events-none absolute inset-0 bg-linear-to-t from-[#071B2D]/90 via-[#071B2D]/20 to-transparent"
		aria-hidden="true"
	></div>

	<!-- Caption -->
	<figcaption class="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5 lg:p-6">
		<p
			class="max-w-[35ch] text-[clamp(1rem,2.5vw,1.35rem)] leading-[1.2] font-semibold tracking-[-.025em]"
		>
			{data.image?.alt ?? 'Pengawasan Spektrum Frekuensi Radio'}
		</p>

		<p class="mt-1.5 text-xs leading-snug text-white/85 sm:text-xs">
			{data.caption}
		</p>
	</figcaption>
</figure>
