<script lang="ts">
	// 01. DEPENDENCIES, PROPS & STATE
	import { onMount } from 'svelte';
	import { AlertCircle } from '@lucide/svelte';
	import type { FeatureCollection, MultiPolygon } from 'geojson';
	import type { CoverageData } from '../../data/04-coverage';

	type District = CoverageData['workRegion']['districts'][number];
	type Shape = { key: string; name: string; path: string };
	let {
		districts, selectedKey = $bindable(''), mappedKeys = $bindable<string[]>([]), onOpenInfographic
	}: {
		districts: readonly District[]; selectedKey?: string; mappedKeys?: string[]; onOpenInfographic?: () => void;
	} = $props();

	let shapes = $state<Shape[]>([]);
	let status = $state<'loading' | 'ready' | 'error'>('loading');
	let errorMsg = $state('');

	const normalize = (s: string) => s.toLowerCase().replace(/\b(kabupaten|kab\.?|kota)\b/g, '').replace(/[^a-z0-9]/g, '');
	const pct = (d: District) => (d.totalIsr > 0 ? Math.round((d.monitoredIsr / d.totalIsr) * 100) : 0);
	const byKey = $derived(new Map<string, District>(districts.map((d): [string, District] => [normalize(d.name), d])));
	const missing = $derived(status === 'ready' ? districts.filter((d) => !shapes.some((s) => s.key === normalize(d.name))) : []);
	const fillOf = (key: string) => {
		if (selectedKey === key) return '#102F46';
		const d = byKey.get(key);
		if (!d) return '#EAF3FA';
		const p = pct(d);
		return p >= 90 ? '#006FB4' : p >= 70 ? '#8BC2EB' : '#CBE4F7';
	};

	// 02. LAZY GEOJSON FETCH (viewBox 560x544 selaras rasio 1.03:1 Riau)
	async function loadMap(signal: AbortSignal) {
		try {
			const [d3, res] = await Promise.all([import('d3-geo'), fetch('/geojson/riau.geojson', { signal })]);
			if (!res.ok) throw new Error(`GeoJSON HTTP ${res.status}`);
			const geojson = (await res.json()) as FeatureCollection<MultiPolygon>;
			if (geojson.type !== 'FeatureCollection' || !geojson.features?.length) throw new Error('Invalid FeatureCollection');
			if (geojson.features.some((f) => f.geometry?.type !== 'MultiPolygon')) throw new Error('Expected MultiPolygon');

			const path = d3.geoPath(d3.geoMercator().fitExtent([[16, 16], [544, 528]], geojson));
			const mapped = geojson.features.map((f) => {
				const name = typeof f.properties?.province === 'string' ? f.properties.province.trim() : '';
				if (!name) throw new Error('Missing properties.province');
				return { name, key: normalize(name), path: path(f) ?? '' };
			});
			if (mapped.some((s) => !s.path)) throw new Error('Projection failed');
			if (signal.aborted) return;

			shapes = mapped;
			mappedKeys = mapped.map((s) => s.key);
			status = 'ready';
		} catch (err) {
			if (signal.aborted) return;
			errorMsg = err instanceof Error ? err.message : String(err);
			console.error('Gagal memuat GeoJSON Riau:', err);
			status = 'error';
		}
	}

	onMount(() => {
		const ctrl = new AbortController();
		void loadMap(ctrl.signal);
		return () => ctrl.abort();
	});
</script>

<!-- 03. SQUARE CHOROPLETH VIEWPORT, LEGEND & TRANSPARENCY -->
<div class="flex min-w-0 flex-col gap-4">
	{#if status === 'loading'}
		<div role="status" class="mx-auto grid aspect-[560/544] w-full max-w-[540px] place-items-center rounded-xl border border-border-light bg-surface-ice p-6 text-center">
			<p class="text-xs font-medium text-ink-muted">Memuat peta administratif Provinsi Riau...</p>
		</div>
	{:else if status === 'error'}
		<div role="status" class="flex min-h-[280px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-border-subtle bg-section-bg p-6 text-center">
			<AlertCircle size={28} strokeWidth={1.6} class="text-gold-accessible" aria-hidden="true" />
			<p class="text-sm font-semibold text-primary-navy">Peta interaktif belum tersedia</p>
			<p class="max-w-[34ch] text-xs leading-relaxed text-ink-muted">
				Statistik {districts.length} wilayah tetap dapat dipilih lewat daftar di samping.
				{#if import.meta.env.DEV && errorMsg}<span class="block pt-1 font-mono text-xs">{errorMsg}</span>{/if}
			</p>
			{#if onOpenInfographic}
				<button type="button" onclick={onOpenInfographic} class="mt-1 min-h-11 cursor-pointer rounded-lg bg-komdigi-blue px-4 text-xs font-semibold text-white transition-colors hover:bg-komdigi-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">Buka Tampilan Infografis</button>
			{/if}
		</div>
	{:else}
		<div class="mx-auto w-full max-w-[540px] rounded-xl border border-border-light bg-section-bg p-3 sm:p-4">
			<svg viewBox="0 0 560 544" role="group" aria-label="Peta interaktif kabupaten dan kota Provinsi Riau" class="block h-auto w-full">
				{#each shapes as shape (shape.key)}
					{@const d = byKey.get(shape.key)}
					<g
						role="button" tabindex="0" aria-pressed={selectedKey === shape.key}
						aria-label={`Pilih wilayah ${d?.name ?? shape.name}${d ? `, ${pct(d)}% ISR termonitor` : ''}`}
						class="group cursor-pointer outline-none"
						onclick={() => (selectedKey = shape.key)}
						onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectedKey = shape.key; } }}
					>
						<title>{d ? `${d.name} · ${d.monitoredIsr} / ${d.totalIsr} ISR (${pct(d)}%)` : shape.name}</title>
						<path d={shape.path} fill={fillOf(shape.key)} stroke="#FFFFFF" stroke-width={selectedKey === shape.key ? 2.5 : 1.5} vector-effect="non-scaling-stroke" class={['transition-colors duration-160 ease-[cubic-bezier(.2,0,0,1)] group-focus-visible:stroke-institutional-gold group-focus-visible:stroke-[3px] motion-reduce:transition-none', selectedKey !== shape.key && 'group-hover:fill-komdigi-royal']} />
					</g>
				{/each}
			</svg>
		</div>

		<div class="flex flex-wrap items-center justify-between gap-2 px-0.5 text-xs font-medium text-ink-body">
			<div class="flex flex-wrap items-center gap-3">
				<span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full border border-border-subtle bg-[#CBE4F7]"></span>&lt; 70%</span>
				<span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-[#8BC2EB]"></span>70–89%</span>
				<span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-komdigi-blue"></span>≥ 90%</span>
				<span class="inline-flex items-center gap-1.5"><span class="size-2.5 rounded-full bg-primary-navy"></span>Dipilih</span>
			</div>
			<span class="text-ink-muted">Klik poligon untuk inspeksi</span>
		</div>

		{#if missing.length}
			<p class="flex items-start gap-2.5 rounded-lg border border-border-light bg-surface-gold-soft p-3 text-xs leading-relaxed text-primary-navy">
				<AlertCircle size={15} strokeWidth={1.75} class="mt-0.5 shrink-0 text-gold-accessible" aria-hidden="true" />
				<span>Batas wilayah belum tersedia pada GeoJSON: <strong>{missing.map((m) => m.name).join(', ')}</strong>. Statistik tetap dapat dilihat.</span>
			</p>
		{/if}
	{/if}
</div>