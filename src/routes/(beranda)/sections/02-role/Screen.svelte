<script lang="ts">
	import type { RoleData } from '../../data/02-role';
	import About from './About.svelte';
	import Functions from './Functions.svelte';
	import MainVisual from './MainVisual.svelte';
	import ObjectCard from './ObjectCard.svelte';
	import Quote from './Quote.svelte';

	let { data }: { data: RoleData } = $props();
	const cell = 'min-h-0 min-w-0';
</script>

<section id="about" aria-labelledby="about-title" class="relative overflow-hidden bg-[#F8FBFD] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14 xl:px-10">
	<div class="relative mx-auto grid w-full max-w-[1720px] grid-cols-4 auto-rows-[72px] gap-3 lg:grid-cols-9 lg:grid-rows-[repeat(12,84px)] lg:auto-rows-auto lg:gap-4 xl:grid-rows-[repeat(12,92px)] xl:gap-5">

		<div class={[cell, 'col-span-4 row-span-4 row-start-1 lg:col-span-2 lg:row-span-4 lg:col-start-1 lg:row-start-3']}>
			<About data={data.about} />
		</div>

		<div class={[cell, 'col-span-4 row-span-4 row-start-5 lg:col-span-5 lg:row-span-4 lg:col-start-3 lg:row-start-3']}>
			<MainVisual data={data.functions} />
		</div>

		<div class={[cell, 'col-span-2 row-span-3 col-start-1 row-start-9 lg:col-span-2 lg:row-span-3 lg:col-start-8 lg:row-start-3']}>
			<ObjectCard item={data.monitoredObjects[0]} number="02" />
		</div>

		<div class={[cell, 'col-span-2 row-span-4 col-start-3 row-start-9 lg:col-span-2 lg:row-span-3 lg:col-start-8 lg:row-start-6']}>
			<ObjectCard item={data.monitoredObjects[4]} number="06" />
		</div>

		<div class={[cell, 'col-span-2 row-span-3 col-start-1 row-start-12 lg:col-span-5 lg:row-span-2 lg:col-start-3 lg:row-start-7']}>
			<ObjectCard item={data.monitoredObjects[3]} number="05" />
		</div>

		<div class={[cell, 'col-span-2 row-span-3 col-start-3 row-start-13 lg:col-span-2 lg:row-span-2 lg:col-start-1 lg:row-start-7']}>
			<Functions data={data.functions} />
		</div>

		<div class={[cell, 'col-span-2 row-span-3 col-start-1 row-start-15 lg:col-span-4 lg:row-span-2 lg:col-start-1 lg:row-start-9']}>
			<ObjectCard item={data.monitoredObjects[1]} number="03" />
		</div>

		<div class={[cell, 'col-span-2 row-span-3 col-start-3 row-start-16 lg:col-span-4 lg:row-span-2 lg:col-start-6 lg:row-start-9']}>
			<ObjectCard item={data.monitoredObjects[2]} number="04" />
		</div>

		<div class={[cell, 'col-span-4 row-span-3 col-start-1 row-start-19 lg:col-span-5 lg:row-span-1 lg:col-start-3 lg:row-start-11']}>
			<Quote data={data.quote} />
		</div>

	</div>
</section>