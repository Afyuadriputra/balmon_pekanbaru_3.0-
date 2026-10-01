<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import { reveal } from '$lib/actions/reveal';

	let { data }: { data: RoleData['functions'] } = $props();

	let caption = $derived(data.caption.split(' · '));
</script>

<div
	use:reveal
	class="group relative size-full min-h-[320px] overflow-hidden rounded-[28px] bg-[#DFEAF0] shadow-[0_14px_40px_rgba(16,47,70,.09)] ring-1 ring-[#DCE7EE]/90 lg:min-h-0"
>
	<img
		src={data.image.source.src}
		alt={data.image.alt}
		loading="lazy"
		decoding="async"
		class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.018]"
	/>

	<!-- Overlay -->
	<div
		class="absolute inset-0 bg-gradient-to-t from-[#052947]/88 via-[#052947]/5 to-transparent"
	></div>

	<!-- Index -->
	<div class="absolute top-6 left-6 flex items-center gap-3 text-white/90">
		<span class="text-[10px] font-bold">01</span>
		<span class="h-px w-8 bg-white/45"></span>
	</div>

	<!-- Caption -->
	<div class="absolute bottom-7 left-7 sm:bottom-8 sm:left-8">
		<p
			class="text-[clamp(1.8rem,2.6vw,3.2rem)] leading-[0.88] font-bold tracking-[-0.055em] text-white"
		>
			{#each caption as line}
				<span class="block">{line}</span>
			{/each}
		</p>
	</div>

	<!-- Action -->
	<span
		class="absolute right-7 bottom-7 grid size-12 place-items-center rounded-full border border-white/40 bg-[#123F69]/35 text-white backdrop-blur-md transition duration-200 group-hover:bg-[#0874D1] sm:size-14"
		aria-hidden="true"
	>
		<ArrowRight size={21} strokeWidth={1.6} />
	</span>
</div>