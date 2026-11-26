<script lang="ts">
	import { ArrowRight, ChevronDown, FileText, MapPinned, ShieldAlert } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { CoverageData } from '../../data/04-coverage';
	import RiauMap from './RiauMap.svelte';
	import MetricCard from '$lib/components/molecules/MetricCard.svelte';
	import SpectrumCard from './SpectrumCard.svelte';

	let { data }: { data: CoverageData } = $props();
	let mapMode = $state<'geojson' | 'infographic'>('geojson');

	type District = CoverageData['workRegion']['districts'][number];
	const format = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
	const percent = (d: District) =>
		d.totalIsr > 0 ? Math.round((d.monitoredIsr / d.totalIsr) * 100) : 0;
</script>

<div class="min-w-0 space-y-8 lg:space-y-12">
	<!-- 01. INTRODUCTION + MAP -->
	<div
		class="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-stretch lg:gap-6"
	>
		<div class="flex min-w-0 flex-col justify-center">
			<p class="flex items-center gap-2 text-[0.6875rem] font-semibold text-[#006FB4]">
				<span class="h-3 w-1 rounded-full bg-[#006FB4]" aria-hidden="true"></span>
				{data.workRegion.eyebrow}
			</p>

			<h2
				id="work-region-title"
				class="mt-3 text-[clamp(2.1rem,8vw,3.6rem)] leading-[1.06] font-bold tracking-[-.05em] text-[#102F46]"
			>
				{data.workRegion.heading.first}
				<span class="block text-[#006FB4]">{data.workRegion.heading.second}</span>
			</h2>

			<p class="mt-4 max-w-[57ch] text-[0.8125rem] leading-relaxed text-[#526977] sm:text-sm">
				{data.workRegion.description}
			</p>

			<div
				class="mt-5 flex items-start gap-3 rounded-xl border border-[#F3E4BE] bg-[#FFFAEF] p-3.5"
			>
				<ShieldAlert size={19} class="mt-0.5 shrink-0 text-[#A87313]" aria-hidden="true" />
				<p class="text-xs leading-[1.6] font-medium text-[#76551D]">
					{data.workRegion.borderlandNotice}
				</p>
			</div>

			<div class="mt-4 grid grid-cols-2 gap-2">
				{#each data.workRegion.statistics as stat (stat.label)}
					<MetricCard value={stat.value} label={stat.label} description={stat.description} />
				{/each}
			</div>

			<Button
				href={data.workRegion.action.target.href}
				class="group mt-4 min-h-11 w-full rounded-lg bg-[#006FB4] px-5 text-xs font-semibold text-white shadow-none hover:bg-[#005A94] sm:w-fit"
			>
				{data.workRegion.action.label}
				<ArrowRight
					size={16}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</Button>
		</div>

		<!-- INTERACTIVE MAP + INFOGRAPHIC FALLBACK -->
		<Card.Root
			class="min-w-0 gap-0 overflow-hidden rounded-2xl border-[#DCE7EE] bg-white py-0 shadow-none"
		>
			<Card.Content class="p-0">
				<div
					class="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE7EE] p-3.5 sm:px-4"
				>
					<div class="flex min-w-0 items-center gap-2">
						<MapPinned size={18} class="shrink-0 text-[#006FB4]" aria-hidden="true" />
						<div class="min-w-0">
							<p class="text-xs font-semibold text-[#102F46]">{data.workRegion.map.regionLabel}</p>
							<p class="mt-0.5 text-[0.625rem] text-[#607482]">
								{mapMode === 'geojson'
									? 'Peta administratif interaktif'
									: 'Infografis wilayah kerja'}
							</p>
						</div>
					</div>

					<Button
						type="button"
						variant="outline"
						onclick={() => (mapMode = mapMode === 'geojson' ? 'infographic' : 'geojson')}
						class="min-h-11 rounded-lg border-[#DCE7EE] bg-white px-3 text-[0.6875rem] font-semibold text-[#006FB4] shadow-none hover:bg-[#EAF3FA]"
					>
						{mapMode === 'geojson' ? 'Lihat Infografis' : 'Peta Interaktif'}
					</Button>
				</div>

				{#if mapMode === 'geojson'}
					<RiauMap districts={data.workRegion.districts} />
				{:else}
					<div class="bg-[#EAF3FA] p-3 sm:p-4">
						<img
							src={data.workRegion.map.image.source.src}
							alt={data.workRegion.map.image.alt}
							width={data.workRegion.map.dimensions.width}
							height={data.workRegion.map.dimensions.height}
							loading="lazy"
							decoding="async"
							class="mx-auto block h-auto max-h-[520px] w-full object-contain"
						/>
					</div>
				{/if}
			</Card.Content>
		</Card.Root>
	</div>

	<!-- 02. ADMINISTRATIVE COVERAGE -->
	<Card.Root
		id="work-region-districts"
		class="min-w-0 scroll-mt-28 gap-0 rounded-2xl border-[#DCE7EE] bg-white py-0 shadow-none"
	>
		<Card.Content class="p-4 sm:p-5">
			<div class="mb-4 flex flex-wrap items-end justify-between gap-2">
				<div>
					<p class="text-[0.6875rem] font-semibold text-[#006FB4]">Wilayah Pengawasan</p>
					<h3 class="mt-1 text-base font-bold tracking-[-.025em] text-[#102F46]">
						Daftar Kabupaten/Kota ({data.workRegion.districts.length})
					</h3>
				</div>
				<p class="text-[0.6875rem] text-[#607482]">Pilih wilayah untuk melihat rincian</p>
			</div>

			<div class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
				{#each data.workRegion.districts as district (district.name)}
					<details
						class="group min-w-0 rounded-lg border border-[#DCE7EE] bg-[#FAFCFE] open:bg-white"
					>
						<summary
							class="flex min-h-[82px] cursor-pointer list-none flex-col justify-center gap-2 px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FB4] [&::-webkit-details-marker]:hidden"
						>
							<div class="flex items-start justify-between gap-1">
								<span class="text-[0.6875rem] leading-snug font-semibold text-[#102F46]"
									>{district.name}</span
								>
								<ChevronDown
									size={15}
									class="shrink-0 text-[#006FB4] transition-transform group-open:rotate-180"
									aria-hidden="true"
								/>
							</div>
							<div class="flex flex-wrap items-center gap-1.5 text-[0.625rem] text-[#526977]">
								<span>{district.monitoredIsr}/{district.totalIsr} ISR</span>
								<span class="rounded bg-[#E6F1FC] px-1.5 py-0.5 font-semibold text-[#006FB4]"
									>{percent(district)}%</span
								>
							</div>
						</summary>

						<div
							class="space-y-1 border-t border-[#E6EDF3] px-3 py-3 text-[0.6875rem] leading-relaxed text-[#526977]"
						>
							<p>Jenis: {district.type}</p>
							<p>Luas: {format.format(district.areaKm2)} km²</p>
							<p>Penduduk: {format.format(district.population)}</p>
							<p>ISR termonitor: {district.monitoredIsr} dari {district.totalIsr}</p>
						</div>
					</details>
				{/each}
			</div>
		</Card.Content>
	</Card.Root>

	<!-- 03. SPECTRUM CONTEXT -->
	<div class="min-w-0">
		<div class="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div class="max-w-[780px]">
				<p class="flex items-center gap-2 text-[0.6875rem] font-semibold text-[#006FB4]">
					<span class="h-3 w-1 rounded-full bg-[#006FB4]" aria-hidden="true"></span>
					{data.spectrumContext.eyebrow}
				</p>
				<h3
					class="mt-2 text-[clamp(1.65rem,5vw,2.5rem)] leading-[1.15] font-bold tracking-[-.045em] text-[#102F46]"
				>
					{data.spectrumContext.title}
				</h3>
				<p class="mt-2 max-w-[80ch] text-[0.8125rem] leading-[1.7] text-[#526977]">
					{data.spectrumContext.summary}
				</p>
			</div>

			<Button
				href={data.spectrumContext.target.href}
				variant="outline"
				class="min-h-11 w-fit shrink-0 rounded-lg border-[#B8D3E5] bg-white px-4 text-xs font-semibold text-[#006FB4] shadow-none hover:bg-[#EAF3FA]"
			>
				Pelajari Selengkapnya
				<ArrowRight size={16} aria-hidden="true" />
			</Button>
		</div>

		<div
			class="grid min-w-0 grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
		>
			{#each data.spectrumContext.items as item, index (item.id)}
				<SpectrumCard
					{item}
					target={data.spectrumContext.target}
					number={String(index + 1).padStart(2, '0')}
				/>
			{/each}
		</div>
	</div>

	<!-- 04. OFFICIAL SOURCE -->
	<div
		class="relative isolate flex items-start gap-3 rounded-xl border border-[#DCE7EE] bg-white p-4"
	>
		<FileText size={20} class="mt-0.5 shrink-0 text-[#006FB4]" aria-hidden="true" />
		<div class="min-w-0 text-[0.6875rem] leading-[1.6] text-[#526977]">
			<p>
				<strong>Sumber data: </strong>
				<a
					href={data.dataSource.url}
					target="_blank"
					rel="noopener noreferrer"
					class="font-medium text-[#174F82] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
				>
					{data.dataSource.documentName}
				</a>
			</p>
			<p class="mt-1">{data.dataSource.publisher} · {data.dataSource.year}</p>
		</div>
	</div>
</div>
