<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import { reveal } from '$lib/actions/reveal';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { RoleData } from '../../data/02-role';
	import About from './About.svelte';
	import Functions from './Functions.svelte';
	import ObjectCard from './ObjectCard.svelte';
	import Quote from './Quote.svelte';

	let { data }: { data: RoleData } = $props();
</script>

<!-- 02. SECTION SHELL (content-visibility diatur di src/app.css #about) -->
<section id="about" aria-labelledby="about-title" class="overflow-x-clip bg-section-bg px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14 xl:py-16">
	<div class="mx-auto w-full max-w-[1280px] min-w-0 space-y-6 sm:space-y-7 lg:space-y-8">
		<div use:reveal={{ distance: 10, duration: 0.36 }}>
			<About data={data.about} />
		</div>

		<div use:reveal={{ distance: 10, duration: 0.36 }}>
			<Functions data={data.functions} />
		</div>

		<section use:reveal={{ distance: 10, duration: 0.36 }} aria-labelledby="monitored-objects-title">
			<div class="mb-3.5 flex items-center justify-between gap-3 sm:mb-4">
				<Eyebrow text="Objek yang Dimonitor" as="h3" id="monitored-objects-title" />
				<span class="shrink-0 text-xs text-ink-muted tabular-nums">{data.monitoredObjects.length} Layanan</span>
			</div>

			<div class="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">
				{#each data.monitoredObjects as item (item.label)}
					<ObjectCard {item} />
				{/each}
			</div>
		</section>

		<div use:reveal={{ distance: 10, duration: 0.36 }}>
			<Quote data={data.quote} source={data.dataSource} />
		</div>
	</div>
</section>