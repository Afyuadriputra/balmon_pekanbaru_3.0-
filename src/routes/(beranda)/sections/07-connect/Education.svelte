<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { ConnectData } from '../../data/07-connect';

	let { data }: { data: ConnectData['education'] } = $props();
</script>

<!-- 02. ZONE 1: HORIZONTAL EDUCATION MASTHEAD -->
<header use:reveal class="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
	<div class="min-w-0 space-y-3.5 sm:space-y-4 lg:col-span-8">
		<p class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] text-gold-accessible uppercase sm:text-[0.8125rem]">
			<span class="h-0.5 w-5 shrink-0 rounded-full bg-institutional-gold sm:w-6" aria-hidden="true"></span>
			{data.eyebrow}
		</p>
		<h2 id="education-contact-title" class="text-[clamp(2rem,6vw,4.5rem)] leading-[1.03] font-bold tracking-[-0.045em] text-balance text-primary-navy">
			{data.title.first} <span class="text-komdigi-blue">{data.title.second}</span>
		</h2>
		<p class="max-w-[60ch] text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">{data.description}</p>
	</div>

	<div class="lg:col-span-4 lg:flex lg:justify-end">
		<Button href={data.action.target.href} variant="outline" class="group active-press min-h-12 w-full rounded-full border-primary-navy bg-transparent px-6 text-[0.8125rem] font-semibold text-primary-navy shadow-none transition-colors duration-160 hover:bg-primary-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue motion-reduce:transition-none sm:w-fit">
			<span>{data.action.label}</span>
			<ArrowRight size={16} strokeWidth={1.75} class="shrink-0 transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
		</Button>
	</div>
</header>