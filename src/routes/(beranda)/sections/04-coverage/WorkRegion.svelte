<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import { reveal } from '$lib/actions/reveal';
	import type { CoverageData } from '../../data/04-coverage';

	import StatCard from './StatCard.svelte';
	import SpectrumCard from './SpectrumCard.svelte';

	let { data }: { data: CoverageData } = $props();
</script>

<div class="min-w-0 space-y-12 lg:space-y-16">

	<!-- Region -->
	<div class="grid min-w-0 gap-6 lg:grid-cols-[minmax(300px,.618fr)_minmax(0,1fr)] lg:items-stretch lg:gap-8 xl:gap-10">

		<!-- Intro -->
		<div use:reveal class="flex min-h-0 min-w-0 flex-col justify-center lg:pr-2 xl:pr-6">
			<p class="text-[8px] font-bold tracking-[.2em] text-[#1761A0] uppercase">
				{data.workRegion.eyebrow}
			</p>

			<h2
				id="work-region-title"
				class="mt-3 max-w-[480px] text-[clamp(2.4rem,10vw,4.35rem)] leading-[.92] font-semibold tracking-[-.055em] text-[#102F46] lg:text-[clamp(2.8rem,3.8vw,4.35rem)]"
			>
				{data.workRegion.heading.first}

				<span class="block font-normal text-[#8294A2]">
					{data.workRegion.heading.second}
				</span>
			</h2>

			<p class="mt-4 max-w-[380px] text-[11px] leading-[1.65] text-[#607482] sm:text-[12px]">
				{data.workRegion.description}
			</p>

			<Button
				href={data.workRegion.action.target.href}
				class="mt-5 min-h-10 w-fit max-w-full rounded-full bg-[#101D27] px-4 text-[10px] font-semibold text-white shadow-none hover:bg-[#123F69]"
			>
				<span class="truncate">{data.workRegion.action.label}</span>
				<ArrowRight size={13} class="shrink-0" />
			</Button>

			<!-- Stats -->
			<Card.Root class="mt-6 max-w-[430px] overflow-hidden rounded-[16px] border-[#DFE8EE] bg-white py-0 shadow-none">
				<Card.Content class="grid grid-cols-3 divide-x divide-[#DCE7EE] p-0">
					{#each data.workRegion.statistics as stat}
						<StatCard {stat} />
					{/each}
				</Card.Content>
			</Card.Root>
		</div>

		<!-- Map -->
		<div use:reveal class="min-h-0 min-w-0">
			<Card.Root
				class="
					relative size-full min-h-[260px] overflow-hidden
					rounded-[20px] border-[#DCE7EE] bg-[#E7EFF3] py-0 shadow-none
					aspect-[4/3]
					sm:min-h-[320px] sm:aspect-[16/10]
					lg:min-h-[380px] lg:aspect-[12/5] lg:rounded-[24px]
				"
			>
				<img
					src={data.workRegion.map.image.source.src}
					alt={data.workRegion.map.image.alt}
					width={data.workRegion.map.dimensions.width}
					height={data.workRegion.map.dimensions.height}
					loading="lazy"
					decoding="async"
					class="size-full object-contain object-center"
				/>
			</Card.Root>
		</div>
	</div>

	<!-- Context -->
	<div class="grid min-w-0 gap-7 lg:grid-cols-[minmax(300px,.618fr)_minmax(0,1fr)] lg:items-center lg:gap-8 xl:gap-10">

		<!-- Intro -->
		<div use:reveal class="flex min-h-0 min-w-0 flex-col justify-center lg:pr-6 xl:pr-10">
			<p class="text-[8px] font-bold tracking-[.2em] text-[#1761A0] uppercase">
				{data.spectrumContext.eyebrow}
			</p>

			<h3 class="mt-3 max-w-[460px] text-[clamp(2rem,8vw,3.4rem)] leading-[.95] font-semibold tracking-[-.045em] text-[#102F46] lg:text-[clamp(2.2rem,3vw,3.4rem)]">
				{data.spectrumContext.title}
			</h3>

			<p class="mt-3 text-[11px] font-semibold text-[#526B7A] sm:text-[12px]">
				{data.spectrumContext.summary}
			</p>

			<p class="mt-4 max-w-[390px] text-[10px] leading-[1.65] text-[#71838E] sm:text-[11px]">
				Spektrum frekuensi radio mendukung komunikasi, transportasi, penyiaran, maritim, penerbangan, dan layanan darurat.
			</p>

			<Button
				href={data.spectrumContext.target.href}
				variant="outline"
				class="mt-5 min-h-10 w-fit max-w-full rounded-full border-[#B8C9D4] bg-transparent px-4 text-[10px] font-semibold text-[#123F69] shadow-none hover:bg-white"
			>
				<span class="truncate">Pelajari Selengkapnya</span>
				<ArrowRight size={13} class="shrink-0" />
			</Button>
		</div>

		<!-- Cards -->
		<div class="grid min-h-0 min-w-0 grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 lg:gap-3.5">
			{#each data.spectrumContext.items as item, index}
				<SpectrumCard
					{item}
					target={data.spectrumContext.target}
					number={String(index + 1).padStart(2, '0')}
				/>
			{/each}
		</div>
	</div>
</div>