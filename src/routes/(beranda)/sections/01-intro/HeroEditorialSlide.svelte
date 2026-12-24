<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { HeroData } from '../../data/01-intro';

	let { data }: { data: HeroData } = $props();
</script>

<div class="flex min-h-0 flex-1 flex-col">
	<div
		class="grid min-h-0 flex-1 content-center py-3 sm:py-4 lg:grid-cols-[5fr_8fr] lg:items-center lg:gap-10"
	>
		<div class="max-w-[690px] min-w-0">
			<div class="flex items-center gap-2.5 sm:gap-3">
				<span class="h-px w-5 shrink-0 bg-[#D8AA43] sm:w-6" aria-hidden="true"></span>

				<p
					class="text-xs leading-snug font-bold tracking-[.14em] text-white/85 uppercase sm:tracking-[.18em]"
				>
					{data.eyebrow}
				</p>
			</div>

			<h1
				id="hero-title"
				class="mt-3 max-w-[620px] text-[clamp(2rem,8.5vw,3.25rem)] leading-[.96] font-semibold tracking-[-.045em] text-white sm:mt-4 sm:text-[clamp(2.75rem,7vw,4rem)] lg:text-[clamp(3.25rem,4.4vw,5rem)]"
			>
				{data.title.first}

				<span class="block text-[#58C7F4]">
					{data.title.second}
				</span>
			</h1>

			<p
				class="mt-3 max-w-[46ch] text-xs leading-[1.6] font-medium text-white/85 sm:mt-4 sm:text-sm lg:max-w-[48ch] lg:text-base"
			>
				{data.description}
			</p>

			<Button
				href={data.action.target.href}
				size="lg"
				class="group mt-4 h-11 cursor-pointer rounded-lg bg-white px-5 text-xs font-semibold tracking-normal text-komdigi-navy-mid normal-case shadow-none hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-white/80 sm:mt-5 sm:px-6 sm:text-sm"
			>
				{data.action.label}

				<ArrowRight
					size={15}
					strokeWidth={1.8}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</Button>
		</div>
	</div>

	<!-- Minimalist Centered 3T KOMDIGI Slogan -->
	<div
		class="mx-auto mt-auto flex shrink-0 flex-col items-center pt-2 text-center"
		aria-label={data.slogan.label}
	>
		<div class="flex items-center gap-2">
			<span class="h-px w-4 bg-[#D8AA43]" aria-hidden="true"></span>
			<span
				class="text-xs font-bold tracking-[0.18em] text-[#D8AA43] uppercase drop-shadow-[0_1px_6px_rgba(2,20,40,0.8)]"
			>
				{data.slogan.label}
			</span>
			<span class="h-px w-4 bg-[#D8AA43]" aria-hidden="true"></span>
		</div>

		<p
			class="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold tracking-[-0.015em] text-white/95 drop-shadow-[0_2px_10px_rgba(2,20,40,0.85)] sm:text-base lg:text-lg"
		>
			{#each data.slogan.items as item, index (item)}
				<span>{item}</span>
				{#if index < data.slogan.items.length - 1}
					<span class="text-[#58C7F4]/85" aria-hidden="true">·</span>
				{/if}
			{/each}
		</p>
	</div>
</div>