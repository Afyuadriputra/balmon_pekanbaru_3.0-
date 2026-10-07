<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { RoleData } from '../../data/02-role';
	import Eyebrow from './Eyebrow.svelte';

	let { data }: { data: RoleData['about'] } = $props();
</script>

<div class="flex size-full min-h-0 min-w-0 flex-col justify-center py-1 lg:py-0 lg:pr-5 xl:pr-8">
	<Eyebrow text={data.eyebrow} />

	<h2
		id="about-title"
		class="mt-5 max-w-[480px] text-[clamp(2.45rem,10vw,4.35rem)] leading-[.95] font-semibold tracking-[-.05em] text-balance text-[#102F46] lg:text-[clamp(2.7rem,3.55vw,4.35rem)]">
		{data.title.first}
		<span class="block text-[#1761A0]">{data.title.second}</span>
	</h2>

	<p class="mt-5 max-w-[42ch] text-sm leading-relaxed text-[#53677A] lg:text-[15px]">
		{data.description}
	</p>

	<Button
		href={data.action.target.href}
		class="mt-6 min-h-11 w-fit rounded-full bg-[#123F69] px-5 text-[13px] font-semibold text-white shadow-none hover:bg-[#0B3154] focus-visible:ring-2 focus-visible:ring-[#1761A0] focus-visible:ring-offset-2">
		{data.action.label}
		<ArrowRight size={14} aria-hidden="true" />
	</Button>
</div>