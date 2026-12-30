<script lang="ts">
	// 01. DEPENDENCIES, PROPS & FILTER STATE
	import { reveal } from '$lib/actions/reveal';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { MonitoredObjectCategory, RoleData } from '../../data/02-role';
	import About from './About.svelte';
	import Functions from './Functions.svelte';
	import ObjectCard from './ObjectCard.svelte';
	import Quote from './Quote.svelte';

	type FilterKey = 'all' | MonitoredObjectCategory;
	let { data }: { data: RoleData } = $props();
	let selected = $state<FilterKey>('all');
	const resolveCat = (item: RoleData['monitoredObjects'][number]): MonitoredObjectCategory =>
		item.category ?? (/radio fm|seluler/i.test(item.label) ? 'publik' : /microwave|maritim|penerbangan/i.test(item.label) ? 'vital' : 'perangkat');

	const filters = $derived.by(() => {
		const counts = { publik: 0, vital: 0, perangkat: 0 };
		for (const item of data.monitoredObjects) counts[resolveCat(item)]++;
		return [
			{ key: 'all' as FilterKey, label: 'Semua', count: data.monitoredObjects.length },
			{ key: 'publik' as FilterKey, label: 'Penyiaran & Seluler', count: counts.publik },
			{ key: 'vital' as FilterKey, label: 'Backhaul & Keselamatan', count: counts.vital },
			{ key: 'perangkat' as FilterKey, label: 'Perangkat', count: counts.perangkat }
		].filter((f) => f.key === 'all' || f.count > 0);
	});
	const visibleObjects = $derived(selected === 'all' ? data.monitoredObjects : data.monitoredObjects.filter((item) => resolveCat(item) === selected));
	const isGallery23 = $derived(selected === 'all' && visibleObjects.length === 5);
</script>

<!-- 02. SECTION SHELL (id="about" menjaga content-visibility di src/app.css) -->
<section id="about" aria-labelledby="about-title" class="overflow-x-clip bg-background">
	<About data={data.about} />

	<div use:reveal={{ distance: 10, duration: 0.36 }} class="mx-auto w-full max-w-[1280px] min-w-0 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
		<Functions data={data.functions} source={data.dataSource} />
	</div>

	<!-- 03. ZONE 4: FILTERABLE 16:9 GALLERY -->
	<section id="monitored-objects" use:reveal={{ distance: 10, duration: 0.36 }} aria-labelledby="monitored-objects-title" class="scroll-mt-20 border-t border-border-subtle bg-section-bg py-14 sm:py-18 lg:py-24">
		<div class="mx-auto w-full max-w-[1280px] min-w-0 px-4 sm:px-6 lg:px-8">
			<header class="mb-8 flex flex-col justify-between gap-4 lg:mb-10 lg:flex-row lg:items-end">
				<div class="min-w-0 space-y-2">
					<Eyebrow text="Cakupan Layanan" />
					<h3 id="monitored-objects-title" class="text-[clamp(1.5rem,3.2vw,2.125rem)] leading-[1.15] font-bold tracking-[-.025em] text-primary-navy">Objek yang Dimonitor</h3>
				</div>

				{#if data.monitoredObjects.length > 3}
					<div role="group" aria-label="Filter kategori dinas objek monitoring" class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
						{#each filters as f (f.key)}
							<button type="button" onclick={() => (selected = f.key)} aria-pressed={selected === f.key} class={['active-press min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-xs font-semibold tabular-nums transition-colors duration-160 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', selected === f.key ? 'border-primary-navy bg-primary-navy text-white' : 'border-border-subtle bg-background text-ink-body hover:border-primary-navy hover:text-primary-navy']}>{f.label} ({f.count})</button>
						{/each}
					</div>
				{:else}
					<span class="shrink-0 text-xs font-semibold text-ink-muted tabular-nums">{data.monitoredObjects.length} Layanan</span>
				{/if}
			</header>

			<p class="sr-only" aria-live="polite">Menampilkan {visibleObjects.length} dari {data.monitoredObjects.length} layanan objek monitoring.</p>

			{#if visibleObjects.length > 0}
				<div class={['grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5', isGallery23 ? 'lg:grid-cols-6' : 'lg:grid-cols-2']}>
					{#each visibleObjects as item, i (item.label)}
						<div class={['min-w-0', isGallery23 ? (i < 2 ? 'lg:col-span-3' : i === 4 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-2') : visibleObjects.length === 1 ? 'sm:col-span-2 lg:col-span-2 lg:max-w-[700px]' : '']}>
							<ObjectCard {item} />
						</div>
					{/each}
				</div>
			{:else}
				<div class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background p-4 text-sm text-ink-body">
					<span>Tidak ada objek pada kategori ini.</span>
					<button type="button" onclick={() => (selected = 'all')} class="min-h-11 cursor-pointer font-semibold text-komdigi-link underline underline-offset-4 hover:text-komdigi-blue">Tampilkan semua</button>
				</div>
			{/if}
		</div>
	</section>

	<div use:reveal={{ distance: 10, duration: 0.36 }}><Quote data={data.quote} source={data.dataSource} /></div>
</section>