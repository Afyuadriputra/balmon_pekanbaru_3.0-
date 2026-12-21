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
	class="relative isolate -mt-[130px] min-h-dvh min-h-svh overflow-x-clip bg-hero-bg pt-[130px] min-[360px]:-mt-[115px] min-[360px]:pt-[115px] min-[390px]:-mt-[100px] min-[390px]:pt-[100px] sm:-mt-[88px] sm:pt-[88px] xl:-mt-[79px] xl:min-h-svh xl:pt-[79px]"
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
		class="relative z-10 mx-auto flex min-h-[calc(100dvh-130px)] min-h-[calc(100svh-130px)] w-full max-w-[1760px] flex-col px-4 pt-2 pb-3 min-[360px]:min-h-[calc(100dvh-115px)] min-[360px]:min-h-[calc(100svh-115px)] min-[390px]:min-h-[calc(100dvh-100px)] min-[390px]:min-h-[calc(100svh-100px)] sm:min-h-[calc(100dvh-88px)] sm:min-h-[calc(100svh-88px)] sm:px-6 sm:pt-4 sm:pb-4 lg:px-8 xl:min-h-[calc(100svh-79px)] xl:px-10 xl:pt-6 xl:pb-5"
	>
		<!-- Main -->
		<div
			class="grid min-h-0 flex-1 content-center py-2 sm:py-3 lg:grid-cols-[5fr_8fr] lg:items-center lg:gap-10 xl:py-4"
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
					class="mt-2.5 max-w-[620px] text-[clamp(2rem,8.5vw,3.25rem)] leading-[.95] font-semibold tracking-[-.05em] text-white sm:mt-4 sm:text-[clamp(2.75rem,7vw,4rem)] lg:text-[clamp(3.25rem,4.4vw,5rem)]"
				>
					{data.title.first}

					<span class="block text-[#58C7F4]">
						{data.title.second}
					</span>
				</h1>

				<p
					class="mt-2.5 max-w-[460px] text-xs leading-[1.55] font-medium text-white/80 sm:mt-4 sm:text-sm lg:max-w-[500px] lg:text-base"
				>
					{data.description}
				</p>

				<Button
					href={data.action.target.href}
					size="lg"
					class="group mt-3.5 h-11 rounded-full bg-white px-5 text-xs font-semibold text-komdigi-navy-mid shadow-none hover:bg-[#EAF4F9] sm:mt-5 sm:h-11 sm:px-6 sm:text-sm"
				>
					{data.action.label}

					<ArrowRight
						size={15}
						strokeWidth={1.8}
						class="transition-transform duration-150 group-hover:translate-x-0.5"
					/>
				</Button>
			</div>
		</div>

		<!-- Minimalist Centered 3T KOMDIGI Slogan (Identical across all devices) -->
		<div
			class="mx-auto mb-2.5 flex shrink-0 flex-col items-center text-center sm:mb-3.5"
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
						<span class="text-[#58C7F4]/80" aria-hidden="true">·</span>
					{/if}
				{/each}
			</p>
		</div>

		<!-- Quick access -->
		<div class="mt-auto shrink-0">
			<QuickAccess data={quickAccess} />
		</div>
	</div>
</section>
