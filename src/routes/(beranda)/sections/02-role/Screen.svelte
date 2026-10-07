<script lang="ts">
	import type { RoleData } from '../../data/02-role';

	import About from './About.svelte';
	import Functions from './Functions.svelte';
	import MainVisual from './MainVisual.svelte';
	import ObjectCard from './ObjectCard.svelte';
	import Quote from './Quote.svelte';

	let { data }: { data: RoleData } = $props();

	const tile = 'aspect-square sm:aspect-auto sm:min-h-[210px] lg:min-h-[280px]';

	const cards = [
		{ index: 0, number: '02', compact: true, class: 'col-span-2 aspect-[21/9] sm:col-span-1 sm:aspect-auto' },
		{
			index: 3,
			number: '03',
			compact: false,
			class: 'col-span-2 aspect-[16/9] sm:aspect-auto sm:min-h-[220px] lg:col-span-1 lg:min-h-[280px]'
		},
		{ index: 1, number: '04', compact: true, class: tile },
		{ index: 2, number: '05', compact: true, class: tile }
	] as const;

	const [side, ...row] = cards;
</script>

{#snippet card(c: (typeof cards)[number])}
	<div class={c.class}>
		<ObjectCard item={data.monitoredObjects[c.index]} number={c.number} compact={c.compact} />
	</div>
{/snippet}

<section
	id="about"
	aria-labelledby="about-title"
	class="relative overflow-hidden bg-[#F8FBFD] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-10 xl:py-20">
	<div class="mx-auto w-full max-w-[1720px] min-w-0">
		<div class="grid min-w-0 gap-3 sm:gap-4 lg:grid-cols-[4fr_6fr_3fr] lg:items-stretch xl:gap-5">
			<About data={data.about} />
			<MainVisual data={data.functions} />

			<div class="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1 lg:grid-rows-[1.618fr_1fr] xl:gap-5">
				<div class="col-span-2 sm:col-span-1">
					<Functions data={data.functions} />
				</div>
				{@render card(side)}
			</div>
		</div>

		<div class="mt-3 grid min-w-0 grid-cols-2 gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-[7fr_3fr_3fr] xl:mt-5 xl:gap-5">
			{#each row as c (c.number)}
				{@render card(c)}
			{/each}
		</div>

		<Quote data={data.quote} />
	</div>
</section>