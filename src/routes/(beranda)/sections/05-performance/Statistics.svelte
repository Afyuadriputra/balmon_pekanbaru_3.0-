<script lang="ts">
	import { ArrowUpRight, BarChart3, FileCheck2, RadioTower, TriangleAlert } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { PerformanceData } from '../../data/05-performance';
	import MetricCard from '$lib/components/molecules/MetricCard.svelte';
	import SlaChart from './SlaChart.svelte';
	import DistributionChart from './DistributionChart.svelte';

	let { data }: { data: PerformanceData['statistics'] } = $props();

	const icons = {
		'radio-tower': RadioTower,
		'bar-chart-3': BarChart3,
		'triangle-alert': TriangleAlert,
		'file-check-2': FileCheck2
	} as const;
</script>

<div class="min-w-0 space-y-5 lg:space-y-6">
	<!-- INTRO + KPI: GOLDEN RATIO -->
	<div class="grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-8">
		<header class="min-w-0">
			<p class="flex items-center gap-2 text-[0.6875rem] font-semibold text-[#006FB4]">
				<span class="h-3 w-1 rounded-full bg-[#006FB4]" aria-hidden="true"></span>
				{data.eyebrow}
			</p>

			<h2
				id="statistics-title"
				class="mt-3 max-w-[13ch] text-[clamp(2.3rem,8vw,4rem)] leading-[1.05] font-bold tracking-[-.055em] text-[#102F46]"
			>
				{data.title.first}
				<span class="block text-[#006FB4]">{data.title.second}</span>
			</h2>

			<p class="mt-4 max-w-[55ch] text-[0.8125rem] leading-[1.75] text-[#526977] sm:text-sm">
				{data.description}
			</p>

			<Button
				href={data.action.target.href}
				target={data.action.target.type === 'external' ? '_blank' : undefined}
				rel={data.action.target.type === 'external' ? 'noopener noreferrer' : undefined}
				class="group mt-5 min-h-11 w-full rounded-lg bg-[#006FB4] px-5 text-xs font-semibold text-white shadow-none hover:bg-[#005A94] sm:w-fit"
			>
				{data.action.label}
				<ArrowUpRight
					size={17}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</Button>
		</header>

		<div
			aria-label="Empat indikator kinerja tahun 2025"
			class="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3"
		>
			{#each data.metrics as metric (metric.label)}
				<MetricCard
					variant="detailed"
					icon={icons[metric.icon]}
					value={metric.value}
					label={metric.label}
					meta={data.metricMetaLabel}
				/>
			{/each}
		</div>
	</div>

	<!-- ANALYTICS: GOLDEN RATIO IN REVERSE -->
	<div class="grid min-w-0 items-stretch gap-3 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-4">
		<SlaChart data={data.chart} />
		<DistributionChart data={data.distribution} />
	</div>
</div>
