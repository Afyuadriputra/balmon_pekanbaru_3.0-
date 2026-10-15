<script lang="ts">
	import { ChartPie } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { PerformanceData } from '../../data/05-performance';

	let { data }: { data: PerformanceData['statistics']['distribution'] } = $props();
</script>

<Card.Root class="h-full min-w-0 gap-0 rounded-xl border-[#DCE7EE] bg-white py-0 shadow-none">
	<Card.Content class="flex h-full flex-col p-4 sm:p-6">
		<div class="flex items-start justify-between gap-3">
			<div class="min-w-0">
				<p class="flex items-center gap-2 text-[0.6875rem] font-semibold text-[#006FB4]">
					<ChartPie size={16} aria-hidden="true" />
					{data.eyebrow}
				</p>
				<h3
					class="mt-1.5 text-base leading-snug font-bold tracking-[-.025em] text-[#102F46] sm:text-lg"
				>
					{data.title}
				</h3>
			</div>
			<span
				class="shrink-0 rounded-md bg-[#EAF3FA] px-2.5 py-1.5 text-xs font-semibold text-[#1761A0]"
				>{data.year}</span
			>
		</div>

		<figure class="mt-auto pt-6">
			<div class="flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
				<div
					class="relative size-[148px] shrink-0 rounded-full sm:size-[156px]"
					style:background={data.gradient}
					aria-hidden="true"
				>
					<div class="absolute inset-[26px] grid place-items-center rounded-full bg-white">
						<div class="text-center">
							<p
								class="text-[clamp(1.6rem,3vw,2rem)] leading-none font-bold tracking-[-.045em] text-[#102F46] tabular-nums"
							>
								{data.totalValue}
							</p>
							<p class="mt-1 text-[0.625rem] font-medium text-[#607482]">{data.totalLabel}</p>
						</div>
					</div>
				</div>

				<div
					class="grid w-full min-w-0 grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-1"
				>
					{#each data.items as item (item.label)}
						<div class="flex min-w-0 items-start gap-2">
							<span
								class="mt-1 size-2.5 shrink-0 rounded-sm"
								style:background-color={item.color}
								aria-hidden="true"
							></span>
							<p class="text-[0.6875rem] leading-[1.5] font-medium text-[#526977]">{item.label}</p>
						</div>
					{/each}
				</div>
			</div>
			<figcaption
				class="mt-5 border-t border-[#EDF2F6] pt-3 text-[0.6875rem] leading-[1.6] text-[#526977]"
			>
				Proporsi output layanan publik berdasarkan empat kategori pada LAKIP {data.year}.
			</figcaption>
		</figure>
	</Card.Content>
</Card.Root>
