<script lang="ts">
	// 01. DEPENDENCIES, STATE & DERIVED DATA
	import { AlertCircle, ArrowDown, ArrowRight, FileText, MapPinned, ShieldAlert } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { CoverageData } from '../../data/04-coverage';
	import RiauMap from './RiauMap.svelte';
	import SpectrumCard from './SpectrumCard.svelte';

	type District = CoverageData['workRegion']['districts'][number];
	let { data }: { data: CoverageData } = $props();
	let mapMode = $state<'geojson' | 'infographic'>('geojson');
	let selectedKey = $state('');
	let mappedKeys = $state<string[]>([]);
	let dFilter = $state<'all' | 'border' | 'under80'>('all');
	let sortBy = $state<'isr' | 'pct-asc' | 'name'>('isr');
	let critFilter = $state<'all' | 'Kritis' | 'Tinggi' | 'Standar'>('all');

	// shortcut: daftar prioritas disinkronkan dari borderlandNotice di coverage.mapper.ts.
	const BORDER_KEYS = new Set(['dumai', 'bengkalis', 'rokanhilir']);
	const normalize = (s: string) => s.toLowerCase().replace(/\b(kabupaten|kab\.?|kota)\b/g, '').replace(/[^a-z0-9]/g, '');
	const fmt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
	const pctFmt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 });
	const pct = (d: District) => (d.totalIsr > 0 ? Math.round((d.monitoredIsr / d.totalIsr) * 100) : 0);
	const isBorder = (d: District) => BORDER_KEYS.has(normalize(d.name));
	const hasGeo = (d: District) => mappedKeys.length === 0 || mappedKeys.includes(normalize(d.name));

	const districts = $derived(data.workRegion.districts);
	const selected = $derived(districts.find((d) => normalize(d.name) === selectedKey));
	const agg = $derived(districts.reduce((a, d) => ({ mon: a.mon + d.monitoredIsr, tot: a.tot + d.totalIsr, pop: a.pop + d.population }), { mon: 0, tot: 0, pop: 0 }));
	const aggPct = $derived(agg.tot > 0 ? (agg.mon / agg.tot) * 100 : 0);
	const aggArea = $derived(data.workRegion.statistics.find((s) => /luas/i.test(s.label))?.value ?? `${fmt.format(districts.reduce((a, d) => a + d.areaKm2, 0))} km²`);
	const ctaHref = $derived(data.workRegion.action.target.href === '/#work-region' ? '#work-region-districts' : data.workRegion.action.target.href);

	const borderCount = $derived(districts.filter(isBorder).length);
	const under80Count = $derived(districts.filter((d) => pct(d) < 80).length);
	const filteredDistricts = $derived(
		districts
			.filter((d) => (dFilter === 'border' ? isBorder(d) : dFilter === 'under80' ? pct(d) < 80 : true))
			.toSorted((a, b) => (sortBy === 'pct-asc' ? pct(a) - pct(b) : sortBy === 'name' ? a.name.localeCompare(b.name) : b.monitoredIsr - a.monitoredIsr))
	);

	const specItems = $derived(data.spectrumContext.items);
	const filteredSpec = $derived(specItems.filter((i) => critFilter === 'all' || i.criticality === critFilter));
	const isTiered24 = $derived(critFilter === 'all' && specItems.length === 6 && specItems.filter((i) => i.criticality === 'Kritis').length === 2);
	const critTabs = $derived([
		{ k: 'all' as const, label: 'Semua', n: specItems.length },
		{ k: 'Kritis' as const, label: 'Kritis', n: specItems.filter((i) => i.criticality === 'Kritis').length },
		{ k: 'Tinggi' as const, label: 'Tinggi', n: specItems.filter((i) => i.criticality === 'Tinggi').length },
		{ k: 'Standar' as const, label: 'Standar', n: specItems.filter((i) => i.criticality === 'Standar').length }
	].filter((t) => t.k === 'all' || t.n > 0));

	function pickDistrict(d: District) {
		selectedKey = normalize(d.name);
		const el = document.getElementById('riau-map-detail');
		if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
	}
	const splitStat = (v: string) => { const m = v.trim().match(/^([0-9][0-9.,%]*)\s*(.*)$/); return m ? { n: m[1], u: m[2] } : { n: v, u: '' }; };
</script>

<!-- 02. ZONE 1: ASYMMETRIC HEADER, BORDERLAND CALLOUT & 4-STAT STRIP -->
<div class="mx-auto w-full max-w-[1280px] min-w-0 px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-12">
	<header class="grid grid-cols-1 gap-6 border-b border-border-subtle pb-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-12">
		<div class="min-w-0 space-y-4 lg:col-span-7">
			<p class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.04em] text-primary-navy uppercase"><span class="h-0.5 w-7 bg-komdigi-blue" aria-hidden="true"></span>{data.workRegion.eyebrow}</p>
			<h2 id="work-region-title" class="text-[clamp(2rem,5.2vw,4.5rem)] leading-[1.03] font-bold tracking-[-.045em] text-balance text-primary-navy">{data.workRegion.heading.first}<span class="block text-komdigi-blue">{data.workRegion.heading.second}</span></h2>
		</div>

		<div class="flex min-w-0 flex-col gap-4 lg:col-span-5">
			<p class="max-w-[58ch] text-sm leading-[1.68] text-pretty text-ink-body sm:text-[0.9375rem]">{data.workRegion.description}</p>
			<div class="flex items-start gap-3 rounded-lg border-l-4 border-gold-accessible bg-surface-gold-soft p-3.5 text-xs leading-relaxed text-primary-navy sm:text-sm">
				<ShieldAlert size={18} strokeWidth={1.75} class="mt-0.5 shrink-0 text-gold-accessible" aria-hidden="true" /><p>{data.workRegion.borderlandNotice}</p>
			</div>
			<div class="flex flex-wrap items-center gap-3 pt-1">
				<Button href={ctaHref} class="group min-h-12 w-full rounded-lg bg-komdigi-blue px-6 text-[0.8125rem] font-semibold text-white shadow-none hover:bg-komdigi-royal active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue sm:w-fit">
					<span>Lihat Daftar {districts.length} Wilayah</span><ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" class="transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none" />
				</Button>
				<a href="#riau-map-detail" class="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg px-4 text-[0.8125rem] font-semibold text-komdigi-link hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue sm:w-fit"><span>Jelajahi Peta</span><ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" /></a>
			</div>
		</div>
	</header>

	<dl class="grid grid-cols-2 border-b border-border-subtle lg:grid-cols-4 lg:divide-x lg:divide-border-subtle">
		{#each data.workRegion.statistics as stat, i (stat.label)}
			{@const s = splitStat(stat.value)}
			<div class={['min-w-0 py-4 lg:py-8', i % 2 === 0 ? 'border-r border-border-subtle pr-3 sm:pr-5 lg:border-r-0' : 'pl-3 sm:pl-5', i < 2 ? 'border-b border-border-subtle lg:border-b-0' : '', i === 0 ? 'lg:pr-6' : i === 3 ? 'lg:pl-6' : 'lg:px-6']}>
				<dt class="text-xs font-semibold tracking-[0.04em] text-ink-muted uppercase">{stat.label}</dt>
				<dd class={['mt-1 text-[clamp(1.625rem,3vw,2.75rem)] leading-none font-bold tracking-[-.035em] tabular-nums', s.n.includes('%') ? 'text-komdigi-blue' : 'text-primary-navy']}>{s.n}{#if s.u}<span class="ml-1 text-[clamp(0.875rem,1.6vw,1.25rem)] font-semibold text-primary-navy">{s.u}</span>{/if}</dd>
				{#if stat.description}<p class="mt-1.5 hidden text-xs leading-relaxed text-ink-body sm:block">{stat.description}</p>{/if}
			</div>
		{/each}
	</dl>
</div>

<!-- 03. ZONE 2: ATLAS WORKSPACE (SQUARE CHOROPLETH + LIVE INSPECTOR) -->
<section aria-labelledby="riau-map-title" class="border-y border-border-subtle bg-section-bg py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1280px] min-w-0 px-4 sm:px-6 lg:px-8">
		<div class="overflow-hidden rounded-2xl border border-border-subtle bg-background">
			<div class="flex flex-col gap-3 border-b border-border-subtle p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<div class="flex min-w-0 items-center gap-3">
					<span class="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-soft text-komdigi-blue" aria-hidden="true"><MapPinned size={19} strokeWidth={1.75} /></span>
					<div class="min-w-0"><h3 id="riau-map-title" class="text-base font-bold tracking-[-.02em] text-primary-navy sm:text-lg">{data.workRegion.map.regionLabel}</h3><p class="text-xs font-medium text-ink-muted">{mappedKeys.length > 0 ? `${mappedKeys.length} wilayah memiliki batas geometri` : 'Peta administratif & infografis wilayah'}</p></div>
				</div>
				<div role="tablist" aria-label="Mode tampilan peta" class="grid grid-cols-2 rounded-lg border border-border-subtle bg-section-bg p-1 sm:inline-flex">
					<button type="button" role="tab" aria-selected={mapMode === 'geojson'} onclick={() => (mapMode = 'geojson')} class={['min-h-11 cursor-pointer rounded-sm px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-komdigi-blue', mapMode === 'geojson' ? 'bg-primary-navy text-white' : 'text-ink-body hover:text-primary-navy']}>Peta Interaktif</button>
					<button type="button" role="tab" aria-selected={mapMode === 'infographic'} onclick={() => (mapMode = 'infographic')} class={['min-h-11 cursor-pointer rounded-sm px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-komdigi-blue', mapMode === 'infographic' ? 'bg-primary-navy text-white' : 'text-ink-body hover:text-primary-navy']}>Infografis</button>
				</div>
			</div>

			<div class="grid grid-cols-1 lg:grid-cols-12">
				<div class="min-w-0 border-b border-border-subtle p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
					{#if mapMode === 'geojson'}
						<RiauMap {districts} bind:selectedKey bind:mappedKeys onOpenInfographic={() => (mapMode = 'infographic')} />
					{:else}
						<figure class="overflow-hidden rounded-xl border border-border-subtle bg-surface-soft p-3 sm:p-4">
							<img src={data.workRegion.map.image.source.src} alt={data.workRegion.map.image.alt} width={1200} height={500} loading="lazy" decoding="async" class="mx-auto block aspect-[24/10] h-auto max-h-[520px] w-full object-contain" />
						</figure>
					{/if}
				</div>

				<aside id="riau-map-detail" aria-live="polite" class="flex min-w-0 scroll-mt-24 flex-col justify-between gap-6 p-4 sm:p-6 lg:col-span-5">
					<div class="space-y-5">
						<div class="space-y-1.5">
							<div class="flex items-center justify-between gap-2">
								<label for="riau-map-select" class="text-xs font-semibold tracking-[0.04em] text-ink-muted uppercase">Wilayah</label>
								{#if selected}<button type="button" onclick={() => (selectedKey = '')} class="min-h-11 cursor-pointer px-1 text-xs font-semibold text-komdigi-link hover:underline focus-visible:outline-2 focus-visible:outline-komdigi-blue">← Lihat agregat Riau</button>{/if}
							</div>
							<select id="riau-map-select" bind:value={selectedKey} class="min-h-11 w-full rounded-lg border border-border-subtle bg-background px-3 py-2 text-sm text-primary-navy focus:border-komdigi-blue focus:ring-2 focus:ring-komdigi-blue/25">
								<option value="">Ringkasan Agregat {districts.length} Wilayah (Riau)</option>
								{#each districts as d (d.name)}<option value={normalize(d.name)}>{d.name}{hasGeo(d) ? '' : ' (Tanpa GeoJSON)'}</option>{/each}
							</select>
						</div>

						<div class="space-y-4 border-t border-border-subtle pt-5">
							<p class="text-xs font-semibold tracking-[0.04em] text-komdigi-blue uppercase">{selected ? 'Informasi Wilayah' : `Ringkasan Agregat ${districts.length} Wilayah`}</p>
							<div class="flex flex-wrap items-center gap-2">
								<h4 class="text-xl font-bold tracking-[-.02em] text-primary-navy sm:text-2xl">{selected ? selected.name : 'Provinsi Riau'}</h4>
								<span class="rounded-full bg-surface-soft px-2.5 py-0.5 text-xs font-semibold text-komdigi-link">{selected ? selected.type : '10 Kab · 2 Kota'}</span>
								{#if selected && isBorder(selected)}<span class="rounded-full bg-surface-gold-soft px-2.5 py-0.5 text-xs font-semibold text-gold-accessible">Perbatasan Prioritas</span>{/if}
							</div>
							{#if selected && !hasGeo(selected)}<p class="flex items-start gap-2 rounded-lg border border-gold-accessible/30 bg-surface-gold-soft p-3 text-xs leading-relaxed text-primary-navy"><AlertCircle size={15} class="mt-0.5 shrink-0 text-gold-accessible" aria-hidden="true" /><span>Batas geometri {selected.name} belum tersedia dalam GeoJSON. Statistik tetap dapat dilihat.</span></p>{/if}

							<div class="space-y-3 rounded-xl border border-border-subtle bg-section-bg p-4">
								<div class="flex items-baseline justify-between gap-2">
									<div><p class="text-xs font-medium text-ink-muted">ISR Termonitor</p><p class="text-2xl font-bold text-primary-navy tabular-nums sm:text-[1.75rem]">{fmt.format(selected ? selected.monitoredIsr : agg.mon)} / {fmt.format(selected ? selected.totalIsr : agg.tot)}</p></div>
									<span class="text-2xl font-bold text-komdigi-blue tabular-nums sm:text-[1.75rem]">{selected ? `${pct(selected)}%` : `${pctFmt.format(aggPct)}%`}</span>
								</div>
								<div class="h-2 w-full overflow-hidden rounded-full bg-border-light"><div class="h-full rounded-full bg-komdigi-blue transition-[width] duration-220 motion-reduce:transition-none" style={`width:${selected ? pct(selected) : aggPct}%`}></div></div>
							</div>

							<div class="grid grid-cols-2 gap-3">
								<div class="rounded-xl border border-border-subtle p-3.5"><p class="text-xs font-medium text-ink-muted">Luas Wilayah</p><p class="mt-1 text-base font-bold text-primary-navy tabular-nums">{selected ? `${fmt.format(selected.areaKm2)} km²` : aggArea}</p></div>
								<div class="rounded-xl border border-border-subtle p-3.5"><p class="text-xs font-medium text-ink-muted">Populasi</p><p class="mt-1 text-base font-bold text-primary-navy tabular-nums">{fmt.format(selected ? selected.population : agg.pop)} <span class="text-xs font-normal text-ink-muted">jiwa</span></p></div>
							</div>
						</div>
					</div>

					<p class="border-t border-border-light pt-3 text-xs leading-relaxed text-ink-muted">Klik poligon pada peta atau pilih baris di bawah untuk melihat statistik detail.</p>
				</aside>
			</div>
		</div>
	</div>
</section>

<!-- 04. ZONE 3: SYNCED 12-DISTRICT SPEC LEDGER -->
<section id="work-region-districts" aria-labelledby="districts-title" class="mx-auto w-full max-w-[1280px] min-w-0 scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
	<header class="mb-6 flex flex-col gap-4 border-b border-border-subtle pb-5 lg:flex-row lg:items-end lg:justify-between">
		<div class="space-y-1.5">
			<p class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.04em] text-primary-navy uppercase"><span class="h-0.5 w-7 bg-komdigi-blue" aria-hidden="true"></span>Wilayah Pengawasan</p>
			<h3 id="districts-title" class="text-[clamp(1.5rem,3vw,2.125rem)] leading-[1.15] font-bold tracking-[-.03em] text-primary-navy">Daftar Kabupaten/Kota ({districts.length})</h3>
			<p class="text-xs font-medium text-ink-muted">Klik baris untuk menyorot di peta</p>
		</div>
		<div class="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
			<div role="group" aria-label="Filter kabupaten atau kota" class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
				{#each [{ k: 'all' as const, l: `Semua (${districts.length})` }, { k: 'border' as const, l: `Prioritas Perbatasan (${borderCount})` }, { k: 'under80' as const, l: `Cakupan < 80% (${under80Count})` }] as tab (tab.k)}
					<button type="button" onclick={() => (dFilter = tab.k)} aria-pressed={dFilter === tab.k} class={['min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', dFilter === tab.k ? 'border-primary-navy bg-primary-navy text-white' : 'border-border-subtle bg-background text-ink-body hover:border-komdigi-blue/45']}>{tab.l}</button>
				{/each}
			</div>
			<select bind:value={sortBy} aria-label="Urutkan daftar wilayah" class="min-h-11 rounded-lg border border-border-subtle bg-background px-3 text-xs font-semibold text-primary-navy focus:border-komdigi-blue focus:ring-2 focus:ring-komdigi-blue/25">
				<option value="isr">Urutkan: ISR Tertinggi</option><option value="pct-asc">Urutkan: Cakupan % Terendah</option><option value="name">Urutkan: Nama A–Z</option>
			</select>
		</div>
	</header>

	{#if filteredDistricts.length > 0}
		<div class="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3 xl:gap-4">
			{#each filteredDistricts as d (d.name)}
				{@const p = pct(d)}
				{@const isSel = selectedKey === normalize(d.name)}
				<button type="button" onclick={() => pickDistrict(d)} aria-pressed={isSel} class={['active-press flex min-h-11 w-full cursor-pointer flex-col gap-2.5 rounded-xl border p-4 text-left transition-colors duration-160 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', isSel ? 'border-komdigi-blue bg-surface-soft/55' : 'border-border-subtle bg-background hover:border-komdigi-blue/45 hover:bg-section-bg']}>
					<div class="flex items-start justify-between gap-2">
						<div class="min-w-0 space-y-1">
							<p class="text-base font-bold text-primary-navy">{d.name}</p>
							<div class="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
								<span class="text-ink-muted">{d.type}</span>
								{#if isBorder(d)}<span class="rounded-full bg-surface-gold-soft px-2 py-0.5 text-gold-accessible">Perbatasan</span>{/if}
								{#if !hasGeo(d)}<span class="rounded-full border border-dashed border-komdigi-blue/40 px-2 py-0.5 text-ink-muted">Tanpa GeoJSON</span>{/if}
							</div>
						</div>
						<div class="shrink-0 text-right">
							<span class={['inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums', p >= 90 ? 'bg-komdigi-blue text-white' : 'bg-surface-soft text-komdigi-link']}>{p}%</span>
							<p class="mt-1 text-xs font-semibold text-primary-navy tabular-nums">{fmt.format(d.monitoredIsr)} / {fmt.format(d.totalIsr)} ISR</p>
						</div>
					</div>
					<div class="h-1 w-full overflow-hidden rounded-full bg-border-light"><div class="h-full rounded-full bg-komdigi-blue" style={`width:${p}%`}></div></div>
					<p class="text-xs text-ink-muted tabular-nums">Luas: {fmt.format(d.areaKm2)} km² · Penduduk: {fmt.format(d.population)} jiwa</p>
				</button>
			{/each}
		</div>
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-section-bg p-4 text-sm text-ink-body"><span>Tidak ada wilayah pada filter ini.</span><button type="button" onclick={() => (dFilter = 'all')} class="min-h-11 cursor-pointer font-semibold text-komdigi-link underline underline-offset-4">Tampilkan semua</button></div>
	{/if}
</section>

<!-- 05. ZONE 4: CRITICALITY-TIERED 2 + 4 SPECTRUM MATRIX -->
<section aria-labelledby="spectrum-title" class="border-t border-border-subtle bg-section-bg py-14 lg:py-20">
	<div class="mx-auto w-full max-w-[1280px] min-w-0 px-4 sm:px-6 lg:px-8">
		<header class="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
			<div class="min-w-0 space-y-2 lg:col-span-7">
				<p class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.04em] text-primary-navy uppercase"><span class="h-0.5 w-7 bg-komdigi-blue" aria-hidden="true"></span>{data.spectrumContext.eyebrow}</p>
				<h3 id="spectrum-title" class="text-[clamp(1.5rem,3vw,2.125rem)] leading-[1.15] font-bold tracking-[-.03em] text-primary-navy">{data.spectrumContext.title}</h3>
				<p class="max-w-[60ch] text-sm leading-[1.68] text-ink-body sm:text-[0.9375rem]">{data.spectrumContext.summary}</p>
			</div>
			<div class="flex min-w-0 flex-col gap-3 lg:col-span-5 lg:items-end">
				<Button href={data.spectrumContext.target.href} variant="outline" class="min-h-11 w-full rounded-lg border-border-subtle bg-background px-5 text-[0.8125rem] font-semibold text-primary-navy shadow-none hover:bg-surface-soft sm:w-fit"><span>Pelajari Selengkapnya</span><ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></Button>
				<div role="group" aria-label="Filter tingkat kritikalitas" class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:justify-end">
					{#each critTabs as tab (tab.k)}
						<button type="button" onclick={() => (critFilter = tab.k)} aria-pressed={critFilter === tab.k} class={['min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', critFilter === tab.k ? 'border-primary-navy bg-primary-navy text-white' : 'border-border-subtle bg-background text-ink-body hover:border-komdigi-blue/45']}>{tab.label} ({tab.n})</button>
					{/each}
				</div>
			</div>
		</header>

		{#if filteredSpec.length > 0}
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
				{#each filteredSpec as item (item.id)}
					{@const idx = specItems.findIndex((i) => i.id === item.id) + 1}
					<div class={['min-w-0', isTiered24 ? (item.criticality === 'Kritis' ? 'lg:col-span-6' : 'lg:col-span-3') : 'lg:col-span-4']}>
						<SpectrumCard {item} target={data.spectrumContext.target} number={String(idx).padStart(2, '0')} featured={isTiered24 && item.criticality === 'Kritis'} />
					</div>
				{/each}
			</div>
		{:else}
			<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-background p-4 text-sm text-ink-body"><span>Tidak ada layanan pada filter ini.</span><button type="button" onclick={() => (critFilter = 'all')} class="min-h-11 cursor-pointer font-semibold text-komdigi-link underline underline-offset-4">Tampilkan semua ({specItems.length})</button></div>
		{/if}
	</div>
</section>

<!-- 06. ZONE 5: QUIET SOURCE COLOPHON -->
<div class="border-t border-border-subtle bg-background">
	<footer class="mx-auto flex w-full max-w-[1280px] items-start gap-3.5 px-4 py-6 text-ink-body sm:items-center sm:px-6 lg:px-8">
		<span class="grid size-9 shrink-0 place-items-center rounded-full bg-surface-soft text-komdigi-blue" aria-hidden="true"><FileText size={18} strokeWidth={1.75} /></span>
		<div class="min-w-0 space-y-0.5 text-xs leading-relaxed sm:text-sm">
			<p>Sumber data: <a href={data.dataSource.url} target="_blank" rel="noopener noreferrer" class="font-semibold text-komdigi-link underline underline-offset-4 hover:text-komdigi-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">{data.dataSource.documentName}</a></p>
			<p class="text-xs font-medium text-ink-muted">{data.dataSource.publisher} · {data.dataSource.year}</p>
		</div>
	</footer>
</div>