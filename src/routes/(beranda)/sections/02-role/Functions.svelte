<script lang="ts">
	// 01. DEPENDENCIES, STATE & SORTING
	import { Activity, ArrowRight, ChevronDown, Crosshair, ExternalLink, Ruler, ShieldCheck, X } from '@lucide/svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { RoleData, RoleFunctionItem } from '../../data/02-role';
	import MainVisual from './MainVisual.svelte';

	let { data, source }: { data: RoleData['functions']; source?: RoleData['dataSource'] } = $props();
	let expanded = $state(false);
	let activePillar = $state<RoleFunctionItem | null>(null);
	let dialogEl = $state<HTMLDialogElement | undefined>(undefined);
	let lastTrigger: HTMLButtonElement | null = null;
	const icons = { activity: Activity, crosshair: Crosshair, ruler: Ruler, 'shield-check': ShieldCheck } as const;
	const sortedItems = $derived([...data.items].sort((a, b) => a.code.localeCompare(b.code)));
	const coreCodes = $derived(sortedItems.map((i) => i.code).join(', '));
	const otherCodes = $derived(data.otherItems.map((i) => i.code).join(', '));

	function openPillar(item: RoleFunctionItem, trigger: HTMLButtonElement) {
		activePillar = item;
		lastTrigger = trigger;
		dialogEl?.showModal();
	}
	function onBackdropClick(e: MouseEvent) {
		if (!dialogEl) return;
		const r = dialogEl.getBoundingClientRect();
		if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialogEl.close();
	}
</script>

<!-- 02. ZONE 3: STICKY PORTRAIT MAP + 4-PILLAR HAIRLINE MATRIX -->
<section id="role-functions" aria-labelledby="role-functions-title" class="grid min-w-0 scroll-mt-20 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
	<aside class="min-w-0 lg:sticky lg:top-24 lg:col-span-4"><MainVisual {data} /></aside>

	<div class="min-w-0 lg:col-span-8">
		<header class="space-y-3 border-b border-border-subtle pb-6">
			<Eyebrow text={data.eyebrow} />
			<div class="flex flex-wrap items-end justify-between gap-3">
				<h3 id="role-functions-title" class="text-[clamp(1.5rem,3.2vw,2.125rem)] leading-[1.15] font-bold tracking-[-.025em] text-balance text-primary-navy">Mengawal spektrum. Menjaga konektivitas.</h3>
				<p class="shrink-0 text-xs font-semibold text-ink-muted tabular-nums">Kode {coreCodes} · {data.totalCount} Fungsi Teknis</p>
			</div>
		</header>

		<!-- 03. 4 CORE PILLAR LEDGER ROWS -->
		<div>
			{#each sortedItems as item (item.code)}
				{@const Icon = icons[item.icon as keyof typeof icons] ?? Activity}
				<button type="button" onclick={(e) => openPillar(item, e.currentTarget)} class="group active-press grid min-h-11 w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-l-2 border-b-border-subtle border-l-transparent py-5 text-left transition-[background-color,border-color] duration-220 hover:border-l-komdigi-blue hover:bg-section-bg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-komdigi-blue motion-reduce:transition-none sm:px-4 sm:-mx-4 sm:w-[calc(100%+2rem)] sm:py-6 md:grid-cols-12">
					<div class="min-w-0 space-y-1.5 md:col-span-8">
						<div class="flex items-center gap-2">
							<span class="text-xs font-semibold text-komdigi-blue tabular-nums">{item.code}</span>
							<Icon size={16} strokeWidth={1.75} class="shrink-0 text-komdigi-blue" aria-hidden="true" />
							<h4 class="text-base font-bold tracking-[-.02em] text-primary-navy sm:text-[1.375rem]">{item.title}</h4>
						</div>
						<p class="text-xs leading-relaxed text-pretty text-ink-body sm:text-sm">{item.description}</p>
						<span class="inline-flex items-center gap-1 pt-0.5 text-xs font-semibold text-komdigi-link"><span>Lihat rincian pilar</span><ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" class="transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
					</div>
					<div class="flex min-w-0 flex-col items-end text-right md:col-span-4">
						<span class="text-[clamp(1.625rem,3.6vw,2.75rem)] leading-none font-bold tracking-[-.03em] text-primary-navy tabular-nums">{item.metricValue}</span>
						{#if item.metricUnit}<span class="mt-1 max-w-[18ch] text-xs leading-snug font-semibold text-ink-muted">{item.metricUnit}</span>{/if}
					</div>
				</button>
			{/each}
		</div>

		<!-- 04. ACCORDION: FUNGSI OPERASIONAL LAINNYA -->
		{#if data.otherItems.length > 0}
			<div class="border-b border-border-subtle">
				<button type="button" onclick={() => (expanded = !expanded)} aria-expanded={expanded} aria-controls="other-functions-panel" class="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-primary-navy transition-colors hover:text-komdigi-blue focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-komdigi-blue">
					<span>{expanded ? 'Tutup fungsi operasional lainnya' : `Lihat ${data.otherItems.length} fungsi operasional lainnya`}</span>
					<span class="flex shrink-0 items-center gap-2.5 text-xs font-semibold text-ink-muted tabular-nums">
						<span>{expanded ? 'Ringkas' : otherCodes}</span>
						<ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" class={['transition-transform duration-200 motion-reduce:transition-none', expanded ? 'rotate-180 text-komdigi-blue' : '']} />
					</span>
				</button>
				<div id="other-functions-panel" inert={!expanded} aria-hidden={!expanded} class={['grid transition-[grid-template-rows,opacity] duration-220 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none', expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0']}>
					<ul class="divide-y divide-border-light overflow-hidden">
						{#each data.otherItems as fn (fn.code)}
							<li class="grid min-w-0 gap-1.5 py-3 sm:grid-cols-[2.25rem_minmax(0,1fr)_auto] sm:items-center sm:gap-3">
								<span class="text-xs font-semibold text-komdigi-blue tabular-nums">{fn.code}</span>
								<div class="min-w-0"><p class="text-sm font-semibold text-primary-navy">{fn.title}</p><p class="text-xs leading-relaxed text-ink-body">{fn.description}</p></div>
								{#if fn.metric}<span class="w-fit rounded bg-surface-ice px-2.5 py-1 text-xs font-semibold text-primary-navy tabular-nums">{fn.metric}</span>{/if}
							</li>
						{/each}
					</ul>
				</div>
			</div>
		{/if}
	</div>
</section>

<!-- 05. ACCESSIBLE PILLAR DETAIL DIALOG -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={dialogEl} aria-labelledby="pillar-dlg-title" onclick={onBackdropClick} onclose={() => lastTrigger?.focus()} class="m-auto w-[min(92vw,540px)] rounded-2xl border border-border-subtle bg-background p-0 text-primary-navy shadow-xl backdrop:bg-[#05101A]/60 backdrop:backdrop-blur-xs">
	{#if activePillar}
		<div class="space-y-4 p-6 sm:p-7">
			<div class="flex items-start justify-between gap-4">
				<div class="min-w-0">
					<p class="text-xs font-semibold tracking-[.08em] text-komdigi-blue uppercase tabular-nums">Pilar {activePillar.code} · Mandat Utama</p>
					<h4 id="pillar-dlg-title" class="mt-1 text-xl font-bold tracking-[-.02em] text-primary-navy sm:text-2xl">{activePillar.title}</h4>
				</div>
				<button type="button" onclick={() => dialogEl?.close()} aria-label="Tutup rincian pilar" class="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-section-bg text-primary-navy transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue"><X size={18} strokeWidth={1.75} aria-hidden="true" /></button>
			</div>
			<div class="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-border-subtle bg-section-bg px-4 py-3.5">
				<p class="text-3xl font-bold tracking-[-.03em] text-komdigi-blue tabular-nums">{activePillar.metricValue}</p>
				{#if activePillar.metricUnit}<p class="text-xs font-semibold text-ink-muted sm:text-sm">{activePillar.metricUnit}</p>{/if}
			</div>
			<p class="text-sm leading-[1.68] text-ink-body sm:text-[0.9375rem]">{activePillar.description}</p>
			<div class="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
				{#if source}
					<a href={source.url} target="_blank" rel="external noopener noreferrer" class="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-komdigi-link underline underline-offset-4 hover:text-komdigi-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue"><span>LAKIP {source.year}</span><ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" /></a>
				{:else}<span></span>{/if}
				<button type="button" onclick={() => dialogEl?.close()} class="active-press inline-flex min-h-11 cursor-pointer items-center rounded-full bg-primary-navy px-5 text-xs font-semibold text-white transition-colors hover:bg-komdigi-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">Selesai &amp; Kembali</button>
			</div>
		</div>
	{/if}
</dialog>