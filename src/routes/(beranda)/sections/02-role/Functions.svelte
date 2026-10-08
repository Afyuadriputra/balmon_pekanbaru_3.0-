<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	import { Activity, Crosshair, Ruler, ShieldCheck } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import MainVisual from './MainVisual.svelte';

	interface FunctionsProps {
		data: RoleData['functions'];
	}

	// 02. PROPS
	let { data }: FunctionsProps = $props();

	// 03. HELPERS
	const icons = {
		activity: Activity,
		crosshair: Crosshair,
		ruler: Ruler,
		'shield-check': ShieldCheck
	} as const;
</script>

<section
	aria-labelledby="role-functions-title"
	class="rounded-[22px] border border-[#DFE9F1] bg-white p-3 shadow-[0_3px_18px_rgba(16,47,70,0.03)] sm:p-5 lg:rounded-[24px]"
>
	<!-- Section heading -->
	<div class="mb-3 flex items-center justify-between gap-3 sm:mb-4">
		<h3
			id="role-functions-title"
			class="flex items-center gap-2.5 text-xs font-semibold text-[#006FB4]"
		>
			<span class="h-3.5 w-[3px] shrink-0 rounded-full bg-[#006FB4]" aria-hidden="true"></span>

			{data.eyebrow}
		</h3>

		<p class="shrink-0 text-xs font-medium text-[#60758A] tabular-nums">
			{data.rangeLabel}
		</p>
	</div>

	<!-- Editorial image + functional grid -->
	<div class="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-4">
		<MainVisual {data} />

		<ul class="grid min-w-0 grid-cols-2 gap-2 sm:gap-3">
			{#each data.items as item (item.title)}
				{@const Icon = icons[item.icon as keyof typeof icons] ?? Activity}
				{@const breakAt = item.metric.indexOf(' ')}

				<li
					class="flex min-w-0 flex-col rounded-xl border border-[#E4EBF1] bg-[#FCFDFE] p-3 sm:p-4 lg:min-h-[155px]"
				>
					<!-- Icon and title -->
					<div class="flex items-center gap-2 lg:gap-3">
						<span
							class="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#ECF5FF] text-[#006FB4] sm:size-9 lg:size-10"
						>
							<Icon size={18} strokeWidth={1.8} aria-hidden="true" />
						</span>

						<h4 class="min-w-0 text-[12px] leading-[1.3] font-bold text-[#102F46] sm:text-sm">
							{item.title}
						</h4>
					</div>

					<!-- Desktop description -->
					<p class="mt-2 hidden text-[12px] leading-[1.45] text-[#526879] lg:block">
						{item.description}
					</p>

					<!-- Metric -->
					<div class="mt-auto pt-3">
						<p class="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
							<strong
								class="text-[clamp(1.1rem,3.9vw,1.55rem)] leading-none font-bold tracking-[-.04em] text-[#006FB4] tabular-nums"
							>
								{breakAt > -1 ? item.metric.slice(0, breakAt) : item.metric}
							</strong>

							{#if breakAt > -1}
								<span class="text-[11px] leading-[1.4] text-[#536779] sm:text-xs">
									{item.metric.slice(breakAt + 1)}
								</span>
							{/if}
						</p>
					</div>

					<!-- Full description on mobile -->
					<details class="mt-2 border-t border-[#E7EEF4] pt-1.5 lg:hidden">
						<summary
							class="flex min-h-11 cursor-pointer items-center py-1 text-xs font-medium text-[#006FB4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FB4]"
						>
							Rincian
						</summary>

						<p class="pb-1 text-xs leading-[1.5] text-[#526879]">
							{item.description}
						</p>
					</details>
				</li>
			{/each}
		</ul>
	</div>
</section>
