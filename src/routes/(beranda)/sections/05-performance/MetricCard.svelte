<script lang="ts">
	import { BarChart3, FileCheck2, RadioTower, TriangleAlert } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { PerformanceData } from '../../data/05-performance';

	type Metric = PerformanceData['statistics']['metrics'][number];
	let { metric, meta }: { metric: Metric; meta: string } = $props();

	const icons = {
		'radio-tower': RadioTower,
		'bar-chart-3': BarChart3,
		'triangle-alert': TriangleAlert,
		'file-check-2': FileCheck2
	} as const;

	const Icon = $derived(icons[metric.icon]);
</script>

<Card.Root
	class="group h-full min-w-0 gap-0 rounded-xl border-[#DCE7EE] bg-white py-0 shadow-none transition-[border-color,box-shadow,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-[#A9CEE5] motion-reduce:transition-none sm:hover:-translate-y-0.5"
>
	<Card.Content class="flex h-full min-h-[150px] flex-col p-3.5 sm:min-h-[172px] sm:p-5">
		<div class="flex items-start justify-between gap-2">
			<span
				class="grid size-9 shrink-0 place-items-center rounded-lg bg-[#EAF3FA] text-[#006FB4]"
				aria-hidden="true"
			>
				<Icon size={19} strokeWidth={1.8} />
			</span>
			<span class="text-right text-[0.625rem] font-semibold tracking-wide text-[#526977]">{meta}</span>
		</div>

		<div class="mt-auto pt-4">
			<p
				class="text-[clamp(1.35rem,4.8vw,2.15rem)] leading-tight font-bold tracking-[-.045em] break-words text-[#102F46] tabular-nums"
			>
				{metric.value}
			</p>
			<p
				class="mt-1.5 max-w-[29ch] text-[0.6875rem] leading-[1.5] font-medium text-[#526977] sm:text-xs"
			>
				{metric.label}
			</p>
		</div>
	</Card.Content>
</Card.Root>
