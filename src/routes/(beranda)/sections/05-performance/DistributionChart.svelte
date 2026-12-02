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
				<p class="flex items-center gap-2 text-xs font-semibold text-komdigi-blue">
					<ChartPie size={16} aria-hidden="true" />
					{data.eyebrow}
				</p>
				<h3
					class="mt-1.5 text-base leading-snug font-bold tracking-[-.025em] text-primary-navy sm:text-lg"
				>
					{data.title}
				</h3>
			</div>
			<span
				class="shrink-0 rounded-md bg-surface-soft px-2.5 py-1.5 text-xs font-semibold text-komdigi-link"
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
								class="text-[clamp(1.6rem,3vw,2rem)] leading-none font-bold tracking-[-.045em] text-primary-navy tabular-nums"
							>
								{data.totalValue}
							</p>
							<p class="mt-1 text-xs font-medium text-ink-muted">{data.totalLabel}</p>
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
							<p class="text-xs leading-[1.5] font-medium text-ink-muted">{item.label}</p>
						</div>
					{/each}
				</div>
			</div>
			<figcaption class="mt-5 border-t border-[#EDF2F6] pt-3 text-xs leading-[1.6] text-ink-muted">
				Proporsi output layanan publik berdasarkan empat kategori pada LAKIP {data.year}.
			</figcaption>
		</figure>
	</Card.Content>
</Card.Root>
