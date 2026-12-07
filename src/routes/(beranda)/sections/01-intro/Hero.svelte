<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';

	import type { HeroData, QuickAccessData } from '../../data/01-intro';
	import QuickAccess from './QuickAccess.svelte';

	let {
		data,
		quickAccess
	}: {
		data: HeroData;
		quickAccess: QuickAccessData;
	} = $props();
</script>

<section
	id="hero"
	aria-labelledby="hero-title"
	class="relative isolate -mt-[100px] min-h-dvh min-h-svh overflow-x-clip bg-hero-bg pt-[100px] min-[420px]:-mt-[85px] min-[420px]:pt-[85px] xl:-mt-[78px] xl:min-h-svh xl:pt-[78px]"
>
	<!-- Bg -->
	<div
		class="pointer-events-none absolute inset-x-0 -top-16 bottom-0 overflow-hidden"
		aria-hidden="true"
	>
		<picture class="block size-full">
			<source media="(min-width: 768px)" srcset={data.background.desktop.source.src} />

			<img
				src={data.background.mobile.source.src}
				alt=""
				width="1200"
				height="800"
				aria-hidden="true"
				loading="eager"
				fetchpriority="high"
				decoding="async"
				class="size-full object-cover object-center"
			/>
		</picture>
	</div>

	<!-- Mobile overlay -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-x-0 -top-16 bottom-0 bg-[linear-gradient(180deg,rgba(2,24,48,.88)_0%,rgba(3,37,71,.58)_42%,rgba(3,39,75,.34)_68%,rgba(2,28,54,.82)_100%)] md:hidden"
	></div>

	<!-- Desktop overlay -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(2,25,51,.87)_0%,rgba(3,37,72,.62)_32%,rgba(3,39,75,.15)_60%,rgba(3,39,75,.03)_100%)] md:block"
	></div>

	<!-- Bottom shade -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[#032746]/85 to-transparent"
	></div>

	<!-- Layout -->
	<div
		class="relative z-10 mx-auto flex min-h-[calc(100dvh-100px)] min-h-[calc(100svh-100px)] w-full max-w-[1760px] flex-col px-4 pt-3 pb-4 min-[420px]:min-h-[calc(100dvh-85px)] min-[420px]:min-h-[calc(100svh-85px)] sm:px-6 sm:pt-6 sm:pb-5 lg:px-8 xl:min-h-[calc(100svh-78px)] xl:px-10 xl:pt-12 xl:pb-7"
	>
		<!-- Main -->
		<div
			class="grid min-h-0 flex-1 content-center py-3 sm:py-6 lg:grid-cols-[5fr_8fr] lg:items-center lg:gap-10 xl:py-8"
		>
			<!-- Editorial -->
			<div class="max-w-[690px] min-w-0">
				<div class="flex items-center gap-2.5 sm:gap-3">
					<span class="h-px w-5 shrink-0 bg-[#D8AA43] sm:w-6" aria-hidden="true"></span>

					<p
						class="truncate text-xs font-bold tracking-[.14em] text-white/80 uppercase sm:tracking-[.18em]"
					>
						{data.eyebrow}
					</p>
				</div>

				<h1
					id="hero-title"
					class="mt-4 max-w-[620px] text-[clamp(2.25rem,9.5vw,3.5rem)] leading-[.95] font-semibold tracking-[-.05em] text-white sm:mt-6 sm:text-[clamp(3rem,8vw,4.5rem)] lg:text-[clamp(3.75rem,4.8vw,5.5rem)]"
				>
					{data.title.first}

					<span class="block text-[#58C7F4]">
						{data.title.second}
					</span>
				</h1>

				<p
					class="mt-4 max-w-[460px] text-sm leading-[1.6] font-medium text-white/80 sm:mt-6 sm:text-base lg:max-w-[500px]"
				>
					{data.description}
				</p>

				<Button
					href={data.action.target.href}
					size="lg"
					class="group mt-5 h-11 rounded-full bg-white px-5 text-xs font-semibold text-komdigi-navy-mid shadow-none hover:bg-[#EAF4F9] sm:mt-6 sm:h-12 sm:px-6 sm:text-sm"
				>
					{data.action.label}

					<ArrowRight
						size={15}
						strokeWidth={1.8}
						class="transition-transform duration-150 group-hover:translate-x-0.5"
					/>
				</Button>
			</div>

			<!-- Desktop 3T -->
			<div class="hidden justify-self-end xl:block">
				<div class="border-l border-white/20 pl-7">
					<p class="text-xs font-bold tracking-[.18em] text-[#D8AA43] uppercase">
						{data.slogan.label}
					</p>

					<div class="mt-4 space-y-1">
						{#each data.slogan.items as item (item)}
							<p
								class="text-[clamp(1.35rem,1.8vw,2rem)] leading-none font-semibold tracking-[-.04em] text-white/90"
							>
								{item}
							</p>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<!-- Mobile 3T -->
		<div
			class="mb-3 flex shrink-0 items-center justify-between gap-4 border-t border-white/15 pt-3 sm:mb-4 sm:pt-4 xl:hidden"
		>
			<span class="shrink-0 text-xs font-bold tracking-[.14em] text-[#D8AA43] uppercase">
				{data.slogan.label}
			</span>

			<span class="min-w-0 text-right text-xs leading-snug font-medium text-white/80">
				{data.slogan.items.join(' · ')}
			</span>
		</div>

		<!-- Quick access -->
		<div class="mt-auto shrink-0">
			<QuickAccess data={quickAccess} />
		</div>
	</div>
</section>
