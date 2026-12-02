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
		<span class="h-px w-6 bg-institutional-gold" aria-hidden="true"></span>
		<p class="text-xs font-bold tracking-[.16em] text-komdigi-link uppercase">
			{data.eyebrow}
		</p>
	</div>

	<!-- Title -->
	<h2
		id="education-contact-title"
		class="mt-5 max-w-[520px] text-[clamp(2.25rem,8.5vw,3.5rem)] leading-[.95] font-semibold tracking-[-.05em] text-primary-navy lg:text-[clamp(2.75rem,4vw,4.25rem)]"
	>
		{data.title.first}
		<span class="block text-komdigi-link">{data.title.second}</span>
	</h2>

	<!-- Copy -->
	<p class="mt-5 max-w-[420px] text-sm leading-[1.7] text-ink-muted sm:text-base">
		{data.description}
	</p>

	<!-- CTA -->
	<Button
		href={data.action.target.href}
		variant="outline"
		class="group mt-6 min-h-11 w-fit rounded-full border-[#B8C9D4] bg-white px-5 text-xs font-semibold text-komdigi-navy-mid shadow-none hover:bg-komdigi-navy-mid hover:text-white sm:text-sm"
	>
		{data.action.label}
		<ArrowRight
			size={13}
			class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
		/>
	</Button>
</div>
