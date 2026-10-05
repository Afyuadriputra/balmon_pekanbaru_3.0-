<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { RoleData } from '../../data/02-role';

	let { data }: { data: RoleData['about'] } = $props();
</script>

<div use:reveal class="flex size-full min-h-0 flex-col justify-center lg:pr-5">
	<div class="flex items-center gap-3">
		<span class="h-5 w-0.5 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
		<p class="text-[9px] font-bold tracking-[.18em] text-[#1761A0] uppercase">{data.eyebrow}</p>
	</div>

	<h2 id="about-title" class="mt-4 max-w-[430px] text-[clamp(2rem,3.25vw,3.8rem)] leading-[.94] font-semibold tracking-[-.055em] text-[#102F46]">
		{data.title.first}<span class="block text-[#1761A0]">{data.title.second}</span>
	</h2>

	<p class="mt-4 max-w-[370px] text-[11px] leading-[1.65] text-[#607482] sm:text-[12px]">
		{data.description}
	</p>

	<Button
		href={data.action.target.href}
		variant="default"
		size="sm"
		class="group mt-5 h-10 w-fit rounded-lg bg-[#123F69] px-4 text-[10px] font-semibold text-white shadow-none hover:bg-[#0B3154]"
	>
		{data.action.label}
		<ArrowRight size={13} class="transition-transform group-hover:translate-x-0.5" />
	</Button>
</div>