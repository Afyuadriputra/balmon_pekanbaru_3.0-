<script lang="ts">
	import { ArrowUpRight, FileCheck2, FileText, Landmark, ScrollText } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { PerformanceData } from '../../data/05-performance';

	let { data }: { data: PerformanceData['publicInformation'] } = $props();

	const icons = {
		'file-check-2': FileCheck2,
		'file-text': FileText,
		landmark: Landmark,
		'scroll-text': ScrollText
	} as const;
</script>

<Card.Root
	class="min-w-0 gap-0 overflow-hidden rounded-xl border-[#DCE7EE] bg-white py-0 shadow-none"
>
	<Card.Content class="p-0">
		<div class="flex flex-wrap items-end justify-between gap-2 px-4 py-5 sm:px-6">
			<div>
				<p class="text-[0.6875rem] font-semibold text-[#006FB4]">{data.eyebrow}</p>
				<h3 class="mt-1 text-lg font-bold tracking-[-.025em] text-[#102F46]">
					Akses Informasi Publik
				</h3>
				<p class="mt-1 text-xs leading-[1.6] text-[#607482]">{data.description}</p>
			</div>
			<span class="text-[0.6875rem] font-medium text-[#526977]"
				>{data.items.length} Sumber Informasi</span
			>
		</div>

		<nav
			aria-label="Tautan informasi publik Balmon Pekanbaru"
			class="grid grid-cols-2 gap-px border-t border-[#E6EDF3] bg-[#E6EDF3] sm:grid-cols-4"
		>
			{#each data.items as item (item.label)}
				{@const Icon = icons[item.icon]}
				<a
					href={item.target.href}
					target={item.target.type === 'external' ? '_blank' : undefined}
					rel={item.target.type === 'external' ? 'noopener noreferrer' : undefined}
					download={item.target.type === 'file' && item.target.download ? true : undefined}
					class="group flex min-h-[116px] min-w-0 flex-col justify-between gap-3 bg-white p-3.5 transition-colors duration-200 hover:bg-[#F1F8FC] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#006FB4] sm:p-5"
				>
					<div class="flex items-start justify-between gap-2">
						<span
							class="grid size-9 shrink-0 place-items-center rounded-lg bg-[#EAF3FA] text-[#006FB4]"
							aria-hidden="true"
						>
							<Icon size={19} strokeWidth={1.7} />
						</span>
						<ArrowUpRight
							size={16}
							class="shrink-0 text-[#7A94A5] transition-[color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#006FB4] motion-reduce:transition-none"
							aria-hidden="true"
						/>
					</div>

					<div class="min-w-0">
						<p class="text-xs leading-snug font-semibold text-[#102F46] sm:text-[0.8125rem]">
							{item.label}
						</p>
						<p class="mt-1 text-[0.6875rem] leading-[1.5] text-[#607482]">{item.description}</p>
					</div>
				</a>
			{/each}
		</nav>
	</Card.Content>
</Card.Root>
