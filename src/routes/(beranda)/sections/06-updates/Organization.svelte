<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { UpdatesData } from '../../data/06-updates';
	import { reveal } from '$lib/actions/reveal';

	let { data }: { data: UpdatesData['organization'] } = $props();
</script>

<div use:reveal class="flex min-h-0 min-w-0 flex-col justify-center lg:pr-6 xl:pr-10">
	<!-- Label -->
	<div class="flex items-center gap-3">
		<span class="h-px w-5 bg-[#C7942F]" aria-hidden="true"></span>
		<p class="text-[0.5rem] font-bold tracking-[.2em] text-[#1761A0] uppercase sm:text-[0.5625rem]">
			{data.eyebrow}
		</p>
	</div>

	<!-- Title -->
	<h2
		id="organization-title"
		class="mt-5 max-w-[470px] text-[clamp(2.6rem,10vw,4.5rem)] leading-[.91] font-semibold tracking-[-.055em] text-[#102F46] lg:text-[clamp(2.8rem,3.9vw,4.5rem)]"
	>
		{data.title.first}
		<span class="block text-[#1761A0]">{data.title.second}</span>
	</h2>

	<!-- Copy -->
	<p class="mt-5 max-w-[360px] text-[0.6875rem] leading-[1.65] text-[#607482] sm:text-xs">
		{data.description}
	</p>

	<!-- CTA -->
	<Button
		href={data.action.target.href}
		variant="outline"
		class="group mt-6 min-h-11 w-fit rounded-full border-[#B8C9D4] bg-transparent px-4 text-[0.625rem] font-semibold text-[#123F69] shadow-none hover:bg-white"
	>
		{data.action.label}
		<ArrowRight
			size={13}
			class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
		/>
	</Button>
</div>
