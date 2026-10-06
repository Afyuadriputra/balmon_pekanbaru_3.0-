<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { RoleData } from '../../data/02-role';

	let { data }: { data: RoleData['about'] } = $props();
</script>

<div class="flex size-full min-h-0 min-w-0 flex-col justify-center lg:pr-5 xl:pr-8">
	<!-- Label -->
	<div class="flex items-center gap-3">
		<span class="h-px w-6 bg-[#C7942F]" aria-hidden="true"></span>
		<p class="text-[8px] font-bold tracking-[.2em] text-[#1761A0] uppercase sm:text-[9px]">{data.eyebrow}</p>
	</div>

	<!-- Title -->
	<h2 id="about-title"
		class="mt-5 max-w-[480px] text-[clamp(2.45rem,10vw,4.35rem)] leading-[.91] font-semibold tracking-[-.055em] text-[#102F46] lg:text-[clamp(2.7rem,3.55vw,4.35rem)]">
		{data.title.first}
		<span class="block text-[#1761A0]">{data.title.second}</span>
	</h2>

	<!-- Copy -->
	<p class="mt-5 max-w-[390px] text-[11px] leading-[1.65] text-[#607482] sm:text-[12px] lg:text-[13px]">
		{data.description}
	</p>

	<!-- CTA -->
	<Button href={data.action.target.href}
		class="mt-6 min-h-10 w-fit rounded-full bg-[#123F69] px-4 text-[10px] font-semibold text-white shadow-none hover:bg-[#0B3154]">
		{data.action.label}
		<ArrowRight size={13} />
	</Button>
</div>