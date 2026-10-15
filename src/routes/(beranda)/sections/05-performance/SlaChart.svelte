<script lang="ts">
	import { Activity } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { PerformanceData } from '../../data/05-performance';

	let { data }: { data: PerformanceData['statistics']['chart'] } = $props();
</script>

<Card.Root class="h-full min-w-0 gap-0 rounded-xl border-[#DCE7EE] bg-white py-0 shadow-none">
	<Card.Content class="flex h-full flex-col p-4 sm:p-6">
		<div class="flex items-start justify-between gap-3">
			<div class="min-w-0">
				<p class="flex items-center gap-2 text-[0.6875rem] font-semibold text-[#006FB4]">
					<Activity size={16} aria-hidden="true" />
					{data.eyebrow}
				</p>
				<h3
					class="mt-1.5 max-w-[37ch] text-base leading-snug font-bold tracking-[-.025em] text-[#102F46] sm:text-lg"
				>
					{data.title}
				</h3>
			</div>
			<span
				class="shrink-0 rounded-md bg-[#EAF3FA] px-2.5 py-1.5 text-xs font-semibold text-[#1761A0]"
				>{data.year}</span
			>
		</div>

		<div class="mt-4 flex flex-wrap items-center gap-2">
			<span class="rounded-md bg-[#E7F3FC] px-3 py-2 text-xs font-semibold text-[#006FB4]">
				{data.placeholder}
			</span>
			<span class="text-[0.6875rem] text-[#607482]">Kesiapan operasional</span>
		</div>

		<figure class="mt-auto min-w-0 pt-6">
			<svg
				viewBox="0 0 700 180"
				preserveAspectRatio="none"
				aria-hidden="true"
				class="block h-[135px] w-full sm:h-[175px]"
			>
				<defs>
					<linearGradient id="performance-area-fill" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stop-color="#0874D1" stop-opacity=".23" />
						<stop offset="100%" stop-color="#0874D1" stop-opacity=".01" />
					</linearGradient>
				</defs>
				<path d="M0 150 H700" stroke="#E3ECF3" stroke-width="1.5" />
				<path d="M0 95 H700" stroke="#EAF1F6" stroke-width="1" stroke-dasharray="5 7" />
				<path d="M0 40 H700" stroke="#EAF1F6" stroke-width="1" stroke-dasharray="5 7" />
				<path d={data.areaPath} fill="url(#performance-area-fill)" />
				<path
					d={data.linePath}
					fill="none"
					stroke="#0874D1"
					stroke-width="3.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					vector-effect="non-scaling-stroke"
				/>
			</svg>

			<div
				class="mt-2 grid grid-cols-6 gap-1 text-center text-[0.625rem] text-[#607482] sm:grid-cols-12"
			>
				{#each data.months as month, index (month)}
					<span class={index % 2 === 1 ? 'hidden sm:block' : ''}>{month}</span>
				{/each}
			</div>

			<figcaption
				class="mt-3 border-t border-[#EDF2F6] pt-3 text-[0.6875rem] leading-[1.6] text-[#526977]"
			>
				Ilustrasi visual kurva operasional. Nilai persentase masing-masing bulan belum tersedia pada
				data grafik ini.
			</figcaption>
		</figure>
	</Card.Content>
</Card.Root>
