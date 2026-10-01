<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { CoverageData } from '../../data/04-coverage';
	import { reveal } from '$lib/actions/reveal';

	import StatCard from './StatCard.svelte';
	import SpectrumCard from './SpectrumCard.svelte';

	let { data }: { data: CoverageData } = $props();
</script>

<div
	class="
		grid w-full
		grid-cols-4
		auto-rows-[68px]
		gap-3

		sm:auto-rows-[76px]
		sm:gap-4

		lg:grid-cols-7
		lg:grid-rows-[repeat(11,72px)]
		lg:auto-rows-auto
		lg:gap-5

		xl:grid-rows-[repeat(11,78px)]
		xl:gap-6
	"
>
	<!-- 01 Intro -->
	<div
		class="
			col-span-4 row-span-4
			col-start-1 row-start-1

			lg:col-span-2
			lg:row-span-4
			lg:col-start-1
			lg:row-start-3
		"
	>
		<div
			use:reveal
			class="flex size-full min-h-0 flex-col justify-center lg:pr-7 xl:pr-10"
		>
			<div class="flex items-center gap-3">
				<span
					class="h-6 w-[2px] rounded-full bg-[#0874D1]"
					aria-hidden="true"
				></span>

				<p
					class="text-[8px] font-bold tracking-[0.25em] text-[#1761A0] uppercase sm:text-[9px]"
				>
					{data.workRegion.eyebrow}
				</p>
			</div>

			<h2
				id="work-region-title"
				class="mt-5 max-w-[450px] text-[clamp(2.6rem,10vw,4rem)] leading-[0.86] font-bold tracking-[-0.07em] text-[#102F46] lg:text-[clamp(2.5rem,3.5vw,4rem)]"
			>
				{data.workRegion.heading.first}

				<span class="block text-[#1761A0]">
					{data.workRegion.heading.second}
				</span>
			</h2>

			<p
				class="mt-5 max-w-[360px] text-[11px] leading-[1.7] text-[#607482] sm:text-[12px]"
			>
				{data.workRegion.description}
			</p>

			<a
				href={data.workRegion.action.target.href}
				target={data.workRegion.action.target.type === 'external'
					? '_blank'
					: undefined}
				rel={data.workRegion.action.target.type === 'external'
					? 'noopener noreferrer'
					: undefined}
				download={data.workRegion.action.target.type === 'file' &&
				data.workRegion.action.target.download
					? true
					: undefined}
				class="group mt-6 inline-flex min-h-11 w-fit items-center gap-4 rounded-full bg-[#123F69] px-5 text-[9px] font-semibold text-white transition-colors duration-200 hover:bg-[#1761A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761A0]/30 focus-visible:ring-offset-2"
			>
				<span>{data.workRegion.action.label}</span>

				<ArrowRight
					size={13}
					strokeWidth={1.8}
					class="transition-transform duration-200 group-hover:translate-x-0.5"
				/>
			</a>
		</div>
	</div>

	<!-- 02 Map -->
	<div
		class="
			col-span-4 row-span-3
			col-start-1 row-start-5

			lg:col-span-4
			lg:row-span-4
			lg:col-start-3
			lg:row-start-3
		"
	>
		<div
			use:reveal
			class="flex size-full min-h-0 items-center justify-center"
		>
			<img
				src={data.workRegion.map.image.source.src}
				alt={data.workRegion.map.image.alt}
				width={data.workRegion.map.dimensions.width}
				height={data.workRegion.map.dimensions.height}
				loading="lazy"
				decoding="async"
				class="h-auto max-h-full w-full object-contain object-center"
			/>
		</div>
	</div>

	<!-- 03 Kabupaten -->
	<div
		class="
			col-span-2 row-span-2
			col-start-1 row-start-8

			lg:col-span-1
			lg:row-span-1
			lg:col-start-7
			lg:row-start-3
		"
	>
		<StatCard
			stat={data.workRegion.statistics[0]}
			number="03"
			compact
		/>
	</div>

	<!-- 04 Kota -->
	<div
		class="
			col-span-2 row-span-2
			col-start-3 row-start-8

			lg:col-span-1
			lg:row-span-2
			lg:col-start-7
			lg:row-start-4
		"
	>
		<StatCard
			stat={data.workRegion.statistics[1]}
			number="04"
		/>
	</div>

	<!-- 05 Titik Monitor -->
	<div
		class="
			col-span-4 row-span-2
			col-start-1 row-start-10

			lg:col-span-1
			lg:row-span-1
			lg:col-start-7
			lg:row-start-6
		"
	>
		<StatCard
			stat={data.workRegion.statistics[2]}
			number="05"
			compact
			accent
		/>
	</div>

	<!-- 06 Komunikasi Seluler -->
	<div
		class="
			col-span-2 row-span-4
			col-start-1 row-start-12

			lg:col-span-1
			lg:row-span-3
			lg:col-start-7
			lg:row-start-7
		"
	>
		<SpectrumCard
			item={data.spectrumContext.items[0]}
			target={data.spectrumContext.target}
			number="06"
			tall
		/>
	</div>

	<!-- 07 Radio & TV -->
	<div
		class="
			col-span-2 row-span-3
			col-start-3 row-start-12

			lg:col-span-2
			lg:row-span-1
			lg:col-start-5
			lg:row-start-7
		"
	>
		<SpectrumCard
			item={data.spectrumContext.items[1]}
			target={data.spectrumContext.target}
			number="07"
		/>
	</div>

	<!-- 08 Transportasi -->
	<div
		class="
			col-span-2 row-span-3
			col-start-3 row-start-15

			lg:col-span-2
			lg:row-span-2
			lg:col-start-5
			lg:row-start-8
		"
	>
		<SpectrumCard
			item={data.spectrumContext.items[2]}
			target={data.spectrumContext.target}
			number="08"
		/>
	</div>

	<!-- 09 Maritim -->
	<div
		class="
			col-span-2 row-span-4
			col-start-1 row-start-16

			lg:col-span-2
			lg:row-span-3
			lg:col-start-3
			lg:row-start-7
		"
	>
		<SpectrumCard
			item={data.spectrumContext.items[3]}
			target={data.spectrumContext.target}
			number="09"
			tall
		/>
	</div>

	<!-- 10 Penerbangan -->
	<div
		class="
			col-span-2 row-span-4
			col-start-3 row-start-18

			lg:col-span-1
			lg:row-span-3
			lg:col-start-2
			lg:row-start-7
		"
	>
		<SpectrumCard
			item={data.spectrumContext.items[4]}
			target={data.spectrumContext.target}
			number="10"
			tall
		/>
	</div>

	<!-- 11 Layanan Darurat -->
	<div
		class="
			col-span-2 row-span-3
			col-start-1 row-start-20

			lg:col-span-2
			lg:row-span-2
			lg:col-start-4
			lg:row-start-10
		"
	>
		<SpectrumCard
			item={data.spectrumContext.items[5]}
			target={data.spectrumContext.target}
			number="11"
		/>
	</div>
</div>