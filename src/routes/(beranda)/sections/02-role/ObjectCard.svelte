<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from './MediaPlaceholder.svelte';

	interface ObjectCardProps {
		item: RoleData['monitoredObjects'][number];
	}

	// 02. PROPS
	let { item }: ObjectCardProps = $props();

	// 03. DERIVED STATE
	// Normalize ratio string format for badge presentation (e.g. "16 : 9" -> "16:9")
	let ratioLabel = $derived(item.ratio.replace(/\s/g, ''));
</script>

<article
	class="group flex min-w-0 gap-3 rounded-xl border border-[#E1EAF2] bg-white p-2 shadow-[0_2px_12px_rgba(16,47,70,0.035)] transition-colors duration-200 hover:border-[#B7D6EC] sm:gap-3 lg:block lg:p-2"
>
	<!-- 04. Object visual & ratio badge -->
	<div
		class="relative w-[92px] shrink-0 self-stretch overflow-hidden rounded-lg bg-[#EAF2F8] sm:w-[115px] lg:aspect-[16/9] lg:w-full"
	>
		{#if item.image?.source.src}
			<img
				src={item.image.source.src}
				alt={item.image.alt}
				loading="lazy"
				decoding="async"
				class="absolute inset-0 size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
			/>
		{:else}
			<MediaPlaceholder ratio={item.ratio} label={item.label} />
		{/if}

		<span
			class="absolute top-1.5 right-1.5 hidden rounded bg-white/95 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-[#21527B] lg:inline-block"
		>
			{ratioLabel}
		</span>
	</div>

	<!-- 05. Object specifications & metadata -->
	<div
		class="flex min-w-0 flex-1 flex-col justify-center py-0.5 lg:min-h-[131px] lg:justify-start lg:px-1 lg:pt-2"
	>
		<h4
			class="text-[12px] leading-[1.3] font-bold tracking-[-.015em] text-[#102F46] sm:text-[13px] lg:min-h-[34px]"
		>
			{item.label}
		</h4>

		<p class="mt-0.5 text-[11px] leading-[1.4] text-[#536779] sm:text-xs lg:mt-1">
			{item.subservice}
		</p>

		<p
			class="mt-1.5 text-[11px] leading-[1.35] font-medium text-[#2D6396] sm:text-xs lg:mt-auto lg:rounded-md lg:bg-[#EDF5FD] lg:px-2 lg:py-2"
		>
			{item.frequencyBand}
		</p>
	</div>
</article>
