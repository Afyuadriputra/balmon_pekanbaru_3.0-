<script lang="ts">
	// 01. DEPENDENCIES, PROPS & STATE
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

<!-- 02. MANDAT & FUNGSI — APPLE ASYMMETRIC BENTO GRID -->
<section id="role-functions" aria-labelledby="role-functions-title" class="scroll-mt-20">
	<div class="mb-8 flex flex-col justify-between gap-3 sm:mb-10 md:flex-row md:items-end">
		<div class="min-w-0">
			<Eyebrow text={data.eyebrow} />
			<h3 id="role-functions-title" class="mt-2 text-[clamp(1.75rem,3.3vw,2.75rem)] leading-[1.08] font-semibold tracking-[-.03em] text-[#102F46]">Mengawal spektrum. Menjaga konektivitas.</h3>
		</div>
		<p class="shrink-0 text-xs font-semibold uppercase tracking-[.1em] text-ink-muted tabular-nums">
			{data.rangeLabel}{#if data.otherItems.length > 0} · {data.totalCount} Fungsi Teknis{/if}
		</p>
	</div>

	<div class="grid min-w-0 grid-cols-1 gap-4 md:gap-5 lg:grid-cols-12">
		{#each data.items as item, i (item.code)}
			{@const Icon = icons[item.icon as keyof typeof icons] ?? Activity}
			{@const isHero = i === 0}
			{@const isMist = i === 1}
			{@const isNavy = i === 2}
			{@const isWide = i === 3}
			<button
				type="button" onclick={(e) => openPillar(item, e.currentTarget)}
				class={[
					'group active-press relative flex w-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-6 text-left transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue sm:p-8',
					isHero ? 'min-h-[380px] bg-[#102F46] text-white hover:shadow-xl lg:col-span-7 lg:row-span-2 lg:min-h-[520px] lg:p-9'
					: isMist ? 'min-h-[235px] border border-[#CFE2F0] bg-[#E9F3FA] text-[#102F46] hover:border-komdigi-blue/55 hover:shadow-md lg:col-span-5'
					: isNavy ? 'min-h-[235px] bg-[#102F46] text-white hover:bg-[#133A56] hover:shadow-md lg:col-span-5'
					: isWide ? 'gap-6 border border-[#C7DCEB] bg-[#DFEEF8] text-[#102F46] hover:border-komdigi-blue/55 hover:shadow-md md:flex-row md:items-center lg:col-span-12 lg:px-9 lg:py-8'
					: 'min-h-[220px] border border-border-subtle bg-white text-ink-primary hover:border-komdigi-blue/45 lg:col-span-6'
				]}
			>
				{#if isHero}<MainVisual {data} fill />{/if}

				{#if isWide}
					<div class="relative z-10 min-w-0 max-w-2xl">
						<p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#102F46]/80 tabular-nums"><Icon size={15} strokeWidth={1.9} aria-hidden="true" class="shrink-0 text-komdigi-blue" /><span>{item.code} · {item.title}</span></p>
						<p class="mt-2.5 text-xl leading-[1.2] font-bold tracking-[-.02em] text-[#102F46] sm:text-2xl">{item.description}</p>
						<span class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-komdigi-blue group-hover:underline"><span>Lihat rincian pilar</span><ArrowRight size={14} strokeWidth={2} aria-hidden="true" class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
					</div>
					<div class="relative z-10 shrink-0 md:text-right">
						<p class="text-[clamp(2.65rem,4.5vw,3.85rem)] leading-none font-bold tracking-[-.035em] text-[#102F46] tabular-nums">{item.metricValue}</p>
						{#if item.metricUnit}<p class="mt-1.5 text-sm font-semibold text-komdigi-blue">{item.metricUnit}</p>{/if}
					</div>
				{:else}
					<div class="relative z-10 flex w-full items-center justify-between gap-3">
						<span class={['text-xs font-semibold uppercase tracking-[.12em] tabular-nums', isHero || isNavy ? 'text-[#F1C972]' : 'text-[#102F46]/80']}>{item.code} · {item.title}</span>
						<span class={['inline-flex size-8 shrink-0 items-center justify-center rounded-full', isHero ? 'border border-white/25 bg-white/10 text-white backdrop-blur-sm' : isNavy ? 'bg-white/10 text-[#F1C972]' : 'bg-white/80 text-komdigi-blue']}>
							<Icon size={16} strokeWidth={1.8} aria-hidden="true" />
						</span>
					</div>

					<div class={['relative z-10 mt-6 w-full', isHero ? 'max-w-lg' : '']}>
						<p class={['leading-none font-bold tracking-[-.035em] tabular-nums', isHero ? 'text-[clamp(2.9rem,5vw,4.15rem)] text-white' : isNavy ? 'text-[clamp(2.45rem,4vw,3.35rem)] text-white' : 'text-[clamp(2.45rem,4vw,3.35rem)] text-komdigi-blue']}>{item.metricValue}</p>
						{#if item.metricUnit}<p class={['mt-1.5 text-sm font-semibold', isHero ? 'text-[#F1C972]' : isNavy ? 'text-slate-100' : 'text-[#102F46]']}>{item.metricUnit}</p>{/if}
						{#if isHero}<h4 class="mt-4 text-2xl font-bold tracking-[-.02em] text-white sm:text-[1.75rem]">{item.title}</h4>{/if}
						<p class={['mt-2.5 text-sm leading-[1.6] sm:text-[15px]', isHero || isNavy ? 'text-slate-200' : 'text-ink-body']}>{item.description}</p>
						<span class={['mt-4 inline-flex items-center gap-1.5 text-xs font-semibold group-hover:underline', isHero ? 'text-white' : isNavy ? 'text-[#F1C972]' : 'text-komdigi-blue']}><span>Lihat rincian pilar</span><ArrowRight size={14} strokeWidth={2} aria-hidden="true" class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
					</div>
				{/if}
			</button>
		{/each}
	</div>

	<!-- 03. PROGRESSIVE DISCLOSURE: FUNGSI OPERASIONAL LAINNYA (01-09) -->
	{#if data.otherItems.length > 0}
		<div class="mt-5 overflow-hidden rounded-2xl border border-border-subtle bg-white">
			<button
				type="button" onclick={() => (expanded = !expanded)} aria-expanded={expanded} aria-controls="other-functions-panel"
				class="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left text-sm font-semibold text-[#102F46] transition-colors duration-150 hover:bg-section-bg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-komdigi-blue sm:px-7"
			>
				<span>{expanded ? 'Tutup fungsi operasional lainnya' : `Lihat ${data.otherItems.length} fungsi operasional lainnya`}</span>
				<span class="flex shrink-0 items-center gap-2 text-xs font-semibold text-ink-muted tabular-nums">
					<span>{expanded ? 'Ringkas' : '01—09'}</span>
					<ChevronDown size={16} strokeWidth={2} aria-hidden="true" class={['transition-transform duration-200 motion-reduce:transition-none', expanded ? 'rotate-180 text-komdigi-blue' : '']} />
				</span>
			</button>

			<div id="other-functions-panel" inert={!expanded} aria-hidden={!expanded} class={['grid transition-[grid-template-rows,opacity] duration-[240ms] ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none', expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0']}>
				<div class="overflow-hidden">
					<ul class="divide-y divide-border-light border-t border-border-light bg-white">
						{#each data.otherItems as fn (fn.code)}
							<li class="grid min-w-0 gap-1.5 px-5 py-3.5 sm:grid-cols-[38px_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-7">
								<span class="text-xs font-semibold text-komdigi-blue tabular-nums">{fn.code}</span>
								<div class="min-w-0">
									<p class="text-[0.8125rem] font-semibold text-ink-primary">{fn.title}</p>
									<p class="mt-0.5 text-xs leading-[1.48] text-ink-muted">{fn.description}</p>
								</div>
								{#if fn.metric}
									<span class="w-fit rounded-md bg-surface-ice px-2.5 py-1 text-xs font-medium text-komdigi-link tabular-nums">{fn.metric}</span>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	{/if}
</section>

<!-- 04. ACCESSIBLE PILLAR DETAIL DIALOG -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialogEl} aria-labelledby="pillar-dlg-title" onclick={onBackdropClick} onclose={() => lastTrigger?.focus()}
	class="m-auto w-[min(92vw,580px)] rounded-2xl border border-border-subtle bg-white p-0 text-ink-primary shadow-2xl backdrop:bg-[#05101A]/70 backdrop:backdrop-blur-sm"
>
	{#if activePillar}
		<div class="flex items-start justify-between gap-4 border-b border-border-light px-6 py-5">
			<div class="min-w-0">
				<p class="text-xs font-semibold uppercase tracking-[.12em] text-gold-accessible tabular-nums">Pilar {activePillar.code} · Mandat Utama</p>
				<h4 id="pillar-dlg-title" class="mt-1 text-xl font-bold tracking-[-.02em] text-[#102F46] sm:text-2xl">{activePillar.title}</h4>
			</div>
			<button type="button" onclick={() => dialogEl?.close()} aria-label="Tutup rincian pilar" class="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-[#102F46] transition-colors hover:bg-section-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue"><X size={18} strokeWidth={2} aria-hidden="true" /></button>
		</div>

		<div class="space-y-4 px-6 py-6">
			<div class="rounded-xl border border-[#CFE2F0] bg-[#E9F3FA] px-5 py-4">
				<p class="text-3xl font-bold tracking-[-.03em] text-komdigi-blue tabular-nums">{activePillar.metricValue}</p>
				{#if activePillar.metricUnit}<p class="mt-1 text-sm font-semibold text-[#102F46]">{activePillar.metricUnit}</p>{/if}
			</div>
			<p class="text-[15px] leading-[1.68] text-ink-body">{activePillar.description}</p>
			<p class="border-t border-border-light pt-4 text-xs leading-relaxed text-ink-muted">{data.caption}</p>
			{#if source}
				<div class="text-xs text-ink-muted">
					<a href={source.url} target="_blank" rel="external noopener noreferrer" class="inline-flex items-center gap-1 font-semibold text-komdigi-link hover:underline"><span>{source.documentName}</span><ExternalLink size={12} strokeWidth={2} aria-hidden="true" /></a>
					<p class="mt-0.5 tabular-nums">{source.publisher} · {source.year}</p>
				</div>
			{/if}
		</div>

		<div class="flex justify-end border-t border-border-light px-6 py-4">
			<button type="button" onclick={() => dialogEl?.close()} class="active-press inline-flex min-h-10 cursor-pointer items-center rounded-full bg-[#102F46] px-5 text-sm font-semibold text-white transition-colors hover:bg-komdigi-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">Selesai &amp; Kembali</button>
		</div>
	{/if}
</dialog>	