<script lang="ts">
	// 01. DEPENDENCIES & STATE
	import { Activity, ChevronDown, Crosshair, Ruler, ShieldCheck } from '@lucide/svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { RoleData } from '../../data/02-role';
	import MainVisual from './MainVisual.svelte';

	let { data }: { data: RoleData['functions'] } = $props();
	let expanded = $state(false);
	const icons = { activity: Activity, crosshair: Crosshair, ruler: Ruler, 'shield-check': ShieldCheck } as const;
</script>

<!-- 02. MANDATES LEDGER CONTAINER -->
<section aria-labelledby="role-functions-title" class="overflow-hidden rounded-2xl border border-border-subtle bg-white">
	<!-- Header -->
	<div class="flex items-center justify-between gap-3 border-b border-border-light px-4 py-3.5 sm:px-6">
		<Eyebrow text={data.eyebrow} as="h3" id="role-functions-title" />
		<div class="flex shrink-0 items-center gap-2 text-xs text-ink-muted tabular-nums">
			<span class="font-medium">{data.rangeLabel}</span>
			{#if data.otherItems.length > 0}
				<span class="hidden text-border-subtle sm:inline" aria-hidden="true">·</span>
				<span class="hidden sm:inline">{data.totalCount} Fungsi Teknis</span>
			{/if}
		</div>
	</div>

	<!-- Visual + 4-Pillar Hairline Grid (tanpa border bertumpuk & tanpa ruang kosong mobile) -->
	<div class="grid min-w-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
		<div class="border-b border-border-light p-3.5 sm:p-5 lg:border-r lg:border-b-0 lg:p-6">
			<MainVisual {data} />
		</div>

		<ul class="grid min-w-0 grid-cols-1 gap-px bg-border-light sm:grid-cols-2">
			{#each data.items as item (item.code)}
				{@const Icon = icons[item.icon as keyof typeof icons] ?? Activity}
				<li
					class="group relative flex min-w-0 flex-col bg-white p-4 transition-colors duration-150 after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-komdigi-blue after:transition-transform after:duration-200 hover:bg-section-bg hover:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none sm:p-5"
				>
					<div class="flex items-center gap-2.5">
						<Icon size={17} strokeWidth={1.8} aria-hidden="true" class="shrink-0 text-komdigi-blue transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none" />
						<h4 class="min-w-0 flex-1 text-sm leading-[1.3] font-semibold text-ink-primary">{item.title}</h4>
						<span class="shrink-0 text-xs font-medium text-ink-muted tabular-nums">{item.code}</span>
					</div>

					<p class="mt-2 text-xs leading-[1.58] text-ink-body">{item.description}</p>

					<div class="mt-auto pt-3.5">
						{#if item.metricUnit}
							<p class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
								<strong class="text-[clamp(1.25rem,2.4vw,1.55rem)] leading-none font-semibold tracking-[-.035em] text-komdigi-blue tabular-nums">
									{item.metricValue}
								</strong>
								<span class="text-xs leading-[1.35] text-ink-muted">{item.metricUnit}</span>
							</p>
						{:else}
							<p class="text-xs font-semibold text-komdigi-blue tabular-nums">{item.metricValue}</p>
						{/if}
					</div>
				</li>
			{/each}
		</ul>
	</div>

	<!-- 03. PROGRESSIVE DISCLOSURE: 5 FUNGSI PENDUKUNG (01-09) -->
	{#if data.otherItems.length > 0}
		<div class="border-t border-border-light bg-section-bg/75">
			<button
				type="button"
				onclick={() => (expanded = !expanded)}
				aria-expanded={expanded}
				aria-controls="other-functions-panel"
				class="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-xs font-semibold text-komdigi-navy-mid transition-colors duration-150 hover:bg-surface-soft/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-komdigi-blue sm:px-6"
			>
				<span>{expanded ? 'Tutup fungsi operasional lainnya' : `Lihat ${data.otherItems.length} fungsi operasional lainnya`}</span>
				<span class="flex shrink-0 items-center gap-2 text-ink-muted tabular-nums">
					<span>{expanded ? 'Ringkas' : '01—09'}</span>
					<ChevronDown size={15} strokeWidth={2} aria-hidden="true" class={['transition-transform duration-200 motion-reduce:transition-none', expanded ? 'rotate-180 text-komdigi-blue' : '']} />
				</span>
			</button>

			<div
				id="other-functions-panel"
				inert={!expanded}
				aria-hidden={!expanded}
				class={['grid transition-[grid-template-rows,opacity] duration-[240ms] ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none', expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0']}
			>
				<div class="overflow-hidden">
					<ul class="divide-y divide-border-light border-t border-border-light bg-white">
						{#each data.otherItems as fn (fn.code)}
							<li class="grid min-w-0 gap-1.5 px-4 py-3 sm:grid-cols-[36px_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-6">
								<span class="text-xs font-semibold text-komdigi-blue tabular-nums">{fn.code}</span>
								<div class="min-w-0">
									<p class="text-xs font-semibold text-ink-primary sm:text-[0.8125rem]">{fn.title}</p>
									<p class="mt-0.5 text-xs leading-[1.45] text-ink-muted">{fn.description}</p>
								</div>
								<span class="w-fit rounded-md bg-surface-ice px-2.5 py-1 text-xs font-medium text-komdigi-link tabular-nums">
									{fn.metric}
								</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	{/if}
</section>