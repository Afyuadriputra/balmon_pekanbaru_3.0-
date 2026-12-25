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
		return ([
			{ key: 'all' as FilterKey, label: 'Semua', count: data.monitoredObjects.length },
			{ key: 'publik' as FilterKey, label: 'Penyiaran & Seluler', count: counts.publik },
			{ key: 'vital' as FilterKey, label: 'Backhaul & Keselamatan', count: counts.vital },
			{ key: 'perangkat' as FilterKey, label: 'Perangkat', count: counts.perangkat }
		]).filter((f) => f.key === 'all' || f.count > 0);
	});

	const visibleObjects = $derived(selected === 'all' ? data.monitoredObjects : data.monitoredObjects.filter((item) => resolveCat(item) === selected));
	const isBento23 = $derived(selected === 'all' && visibleObjects.length === 5);
</script>

<!-- 02. SECTION SHELL (full-bleed About & Quote; content-visibility diatur di src/app.css #about) -->
<section id="about" aria-labelledby="about-title" class="overflow-x-clip bg-section-bg">
	<About data={data.about} />

	<div use:reveal={{ distance: 10, duration: 0.36 }} class="mx-auto w-full max-w-[1280px] min-w-0 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
		<Functions data={data.functions} source={data.dataSource} />
	</div>

	<section id="monitored-objects" use:reveal={{ distance: 10, duration: 0.36 }} aria-labelledby="monitored-objects-title" class="scroll-mt-20 border-t border-border-light bg-white py-14 sm:py-18 lg:py-24">
		<div class="mx-auto w-full max-w-[1280px] min-w-0 px-4 sm:px-6 lg:px-8">
			<div class="mb-8 flex flex-col justify-between gap-5 lg:mb-10 lg:flex-row lg:items-end">
				<div class="min-w-0">
					<Eyebrow text="Cakupan Layanan" />
					<h3 id="monitored-objects-title" class="mt-2 text-[clamp(1.75rem,3.2vw,2.65rem)] leading-[1.08] font-semibold tracking-[-.03em] text-[#102F46]">Objek yang Dimonitor</h3>
				</div>

				{#if data.monitoredObjects.length > 3}
					<div role="group" aria-label="Filter kategori dinas objek monitoring" class="flex flex-wrap gap-2">
						{#each filters as f (f.key)}
							<button
								type="button" onclick={() => (selected = f.key)} aria-pressed={selected === f.key}
								class={['active-press min-h-10 cursor-pointer rounded-full border px-4 text-xs font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue', selected === f.key ? 'border-[#102F46] bg-[#102F46] text-white' : 'border-border-subtle bg-white text-ink-secondary hover:border-[#102F46] hover:text-[#102F46]']}
							>{f.label} ({f.count})</button>
						{/each}
					</div>
				{:else}
					<span class="shrink-0 text-xs font-medium text-ink-muted tabular-nums">{data.monitoredObjects.length} Layanan</span>
				{/if}
			</div>

			<p class="sr-only" aria-live="polite">Menampilkan {visibleObjects.length} dari {data.monitoredObjects.length} layanan objek monitoring.</p>

			<div class={['grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5', isBento23 ? 'lg:grid-cols-6' : 'lg:grid-cols-2']}>
				{#each visibleObjects as item, i (item.label)}
					<div class={['min-w-0', isBento23 ? (i < 2 ? 'lg:col-span-3' : i === 4 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-2') : visibleObjects.length === 1 ? 'sm:col-span-2 lg:col-span-2 lg:max-w-[700px]' : '']}>
						<ObjectCard {item} variant={isBento23 && i < 2 ? 'featured' : visibleObjects.length === 1 ? 'featured' : 'compact'} />
					</div>
				{/each}
			</div>
		</div>
	</section>

	<div use:reveal={{ distance: 10, duration: 0.36 }}>
		<Quote data={data.quote} source={data.dataSource} />
	</div>
</section>