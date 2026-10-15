<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { ConnectData } from '../../data/07-connect';

	let { data }: { data: ConnectData['education'] } = $props();
</script>

<div use:reveal class="flex min-h-0 min-w-0 flex-col justify-center lg:pr-6 xl:pr-10">
	<!-- Label -->
	<div class="flex items-center gap-3">
		<span class="h-px w-6 bg-[#C7942F]" aria-hidden="true"></span>
		<p class="text-[0.5rem] font-bold tracking-[.2em] text-[#1761A0] uppercase sm:text-[0.5625rem]">
			{data.eyebrow}
		</p>
	</div>

	<!-- Title -->
	<h2
		id="education-contact-title"
		class="mt-5 max-w-[520px] text-[clamp(2.7rem,11vw,4.8rem)] leading-[.9] font-semibold tracking-[-.06em] text-[#102F46] lg:text-[clamp(3rem,4.2vw,4.8rem)]"
	>
		{data.title.first}
		<span class="block text-[#1761A0]">{data.title.second}</span>
	</h2>

	<!-- Copy -->
	<p
		class="mt-5 max-w-[390px] text-[0.6875rem] leading-[1.7] text-[#607482] sm:text-xs lg:text-[0.8125rem]"
	>
		{data.description}
	</p>

	<!-- CTA -->
	<Button
		href={data.action.target.href}
		variant="outline"
		class="group mt-6 min-h-11 w-fit rounded-full border-[#B8C9D4] bg-white px-5 text-[0.625rem] font-semibold text-[#123F69] shadow-none hover:bg-[#123F69] hover:text-white"
	>
		{data.action.label}
		<ArrowRight
			size={13}
			class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
		/>
	</Button>
</div>
