<script lang="ts">
	import type { RoleData } from '../../data/02-role';

	import About from './About.svelte';
	import Functions from './Functions.svelte';
	import MainVisual from './MainVisual.svelte';
	import ObjectCard from './ObjectCard.svelte';
	import Quote from './Quote.svelte';

	let { data }: { data: RoleData } = $props();
</script>

<section id="about" aria-labelledby="about-title"
	class="relative overflow-hidden bg-[#F8FBFD] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-10 xl:py-20">

	<div class="mx-auto w-full min-w-0 max-w-[1720px]">
		<!-- Top -->
		<div class="grid min-w-0 gap-3 sm:gap-4 lg:grid-cols-[4fr_6fr_3fr] lg:items-stretch lg:gap-4 xl:gap-5">

			<!-- About -->
			<div class="min-h-0 min-w-0 py-3 lg:py-0">
				<About data={data.about} />
			</div>

			<!-- Main -->
			<div class="min-h-0 min-w-0">
				<MainVisual data={data.functions} />
			</div>

			<!-- Side -->
			<div class="grid min-h-0 min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[1.618fr_1fr] lg:gap-4 xl:gap-5">
				<Functions data={data.functions} />
				<ObjectCard item={data.monitoredObjects[0]} number="02" compact />
			</div>
		</div>

		<!-- Objects -->
		<div class="mt-3 grid min-w-0 gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[7fr_3fr_3fr] lg:gap-4 xl:mt-5 xl:gap-5">
			<div class="min-h-[220px] sm:col-span-2 lg:col-span-1 lg:min-h-[280px]">
				<ObjectCard item={data.monitoredObjects[3]} number="03" />
			</div>

			<div class="min-h-[210px] lg:min-h-[280px]">
				<ObjectCard item={data.monitoredObjects[1]} number="04" />
			</div>

			<div class="min-h-[210px] lg:min-h-[280px]">
				<ObjectCard item={data.monitoredObjects[2]} number="05" />
			</div>
		</div>

		<!-- Quote -->
		<Quote data={data.quote} />
	</div>
</section>