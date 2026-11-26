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
	class="relative isolate -mt-[68px] min-h-svh overflow-hidden bg-[#052F5A] pt-[68px] xl:-mt-[78px] xl:min-h-[720px] xl:min-h-svh xl:pt-[78px]"
>
	<!-- Bg -->
	<picture class="pointer-events-none absolute inset-0 block size-full">
		<source media="(min-width: 768px)" srcset={data.background.desktop.source.src} />

		<img
			src={data.background.mobile.source.src}
			alt=""
			aria-hidden="true"
			loading="eager"
			fetchpriority="high"
			decoding="async"
			class="size-full object-cover object-center"
		/>
	</picture>

	<!-- Mobile overlay -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,24,48,.88)_0%,rgba(3,37,71,.58)_42%,rgba(3,39,75,.34)_68%,rgba(2,28,54,.82)_100%)] md:hidden"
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
		class="relative z-10 mx-auto flex min-h-[calc(100svh-68px)] w-full max-w-[1760px] flex-col px-4 pt-7 pb-4 sm:px-6 sm:pt-9 sm:pb-5 lg:px-8 xl:min-h-[calc(100svh-78px)] xl:px-10 xl:pt-12 xl:pb-7"
	>
		<!-- Main -->
		<div
			class="grid min-h-0 flex-1 content-center py-5 sm:py-7 lg:grid-cols-[5fr_8fr] lg:items-center lg:gap-10 xl:py-8"
		>
			<!-- Editorial -->
			<div class="max-w-[690px] min-w-0">
				<div class="flex items-center gap-2.5 sm:gap-3">
					<span class="h-px w-5 shrink-0 bg-[#D8AA43] sm:w-6" aria-hidden="true"></span>

					<p
						class="truncate text-[0.4375rem] font-bold tracking-[.18em] text-white/70 uppercase sm:text-[0.5625rem] sm:tracking-[.21em]"
					>
						{data.eyebrow}
					</p>
				</div>

				<h1
					id="hero-title"
					class="mt-5 max-w-[620px] text-[clamp(2.75rem,13vw,5rem)] leading-[.9] font-semibold tracking-[-.06em] text-white sm:mt-6 sm:text-[clamp(3.2rem,10vw,5.4rem)] lg:text-[clamp(4rem,5vw,6.3rem)]"
				>
					{data.title.first}

					<span class="block text-[#58C7F4]">
						{data.title.second}
					</span>
				</h1>

				<p
					class="mt-5 max-w-[440px] text-[0.6875rem] leading-[1.65] font-medium text-white/72 sm:mt-6 sm:text-[0.8125rem] lg:max-w-[480px] lg:text-sm"
				>
					{data.description}
				</p>

				<Button
					href={data.action.target.href}
					size="lg"
					class="group mt-6 h-11 rounded-full bg-white px-5 text-[0.625rem] font-semibold text-[#123F69] shadow-none hover:bg-[#EAF4F9] sm:h-12 sm:px-6 sm:text-[0.6875rem]"
				>
					{data.action.label}

					<ArrowRight
						size={14}
						strokeWidth={1.8}
						class="transition-transform duration-150 group-hover:translate-x-0.5"
					/>
				</Button>
			</div>

			<!-- Desktop 3T -->
			<div class="hidden justify-self-end xl:block">
				<div class="border-l border-white/20 pl-7">
					<p class="text-[0.5rem] font-bold tracking-[.21em] text-[#D8AA43] uppercase">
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
			<span class="shrink-0 text-[0.4375rem] font-bold tracking-[.17em] text-[#D8AA43] uppercase">
				{data.slogan.label}
			</span>

			<span
				class="min-w-0 text-right text-[0.5rem] leading-snug font-medium text-white/70 sm:text-[0.5625rem]"
			>
				{data.slogan.items.join(' · ')}
			</span>
		</div>

		<!-- Quick access -->
		<QuickAccess data={quickAccess} />
	</div>
</section>
