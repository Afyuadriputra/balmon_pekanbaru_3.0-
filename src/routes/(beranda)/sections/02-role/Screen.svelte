<script lang="ts">
	import type { RoleData } from '../../data/02-role';

	import About from './About.svelte';
	import Functions from './Functions.svelte';
	import MainVisual from './MainVisual.svelte';
	import ObjectCard from './ObjectCard.svelte';
	import Quote from './Quote.svelte';

	let { data }: { data: RoleData } = $props();
</script>

<section
	id="about"
	class="relative overflow-hidden bg-[#F8FBFD] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 xl:px-10"
	aria-labelledby="about-title"
>
	<div
		class="pointer-events-none absolute inset-0 overflow-hidden"
		aria-hidden="true"
	>
		<div
			class="absolute -top-48 left-[31%] hidden h-[1250px] w-px rotate-[38deg] bg-[#0874D1]/7 lg:block"
		></div>

		<div
			class="absolute -top-48 left-[34%] hidden h-[1250px] w-20 rotate-[38deg] border-x border-[#0874D1]/4 lg:block"
		></div>
	</div>

	<div
		class="
			relative mx-auto grid w-full max-w-[1720px]

			grid-cols-4
			auto-rows-[72px]
			gap-3

			lg:grid-cols-9
			lg:grid-rows-[repeat(12,84px)]
			lg:auto-rows-auto
			lg:gap-4

			xl:grid-rows-[repeat(12,92px)]
			xl:gap-5
		"
	>
		<!-- 1 About -->
		<div
			class="
				col-span-4 row-span-4 row-start-1

				lg:col-span-2
				lg:row-span-4
				lg:row-start-3
			"
		>
			<About data={data.about} />
		</div>

		<!-- 2 Main -->
		<div
			class="
				col-span-4 row-span-4 row-start-5

				lg:col-span-5
				lg:row-span-4
				lg:col-start-3
				lg:row-start-3
			"
		>
			<MainVisual data={data.functions} />
		</div>

		<!-- 3 Radio -->
		<div
			class="
				col-span-2 row-span-3
				col-start-1 row-start-9

				lg:col-span-2
				lg:row-span-3
				lg:col-start-8
				lg:row-start-3
			"
		>
			<ObjectCard
				item={data.monitoredObjects[0]}
				number="02"
			/>
		</div>

		<!-- 4 IoT -->
		<div
			class="
				col-span-2 row-span-4
				col-start-3 row-start-9

				lg:col-span-2
				lg:row-span-3
				lg:col-start-8
				lg:row-start-6
			"
		>
			<ObjectCard
				item={data.monitoredObjects[4]}
				number="06"
			/>
		</div>

		<!-- 5 Satellite -->
		<div
			class="
				col-span-2 row-span-3
				col-start-1 row-start-12

				lg:col-span-5
				lg:row-span-2
				lg:col-start-3
				lg:row-start-7
			"
		>
			<ObjectCard
				item={data.monitoredObjects[3]}
				number="05"
			/>
		</div>

		<!-- 8 Functions -->
		<div
			class="
				col-span-2 row-span-3
				col-start-3 row-start-13

				lg:col-span-2
				lg:row-span-2
				lg:col-start-1
				lg:row-start-7
			"
		>
			<Functions data={data.functions} />
		</div>

		<!-- 7 BTS -->
		<div
			class="
				col-span-2 row-span-3
				col-start-1 row-start-15

				lg:col-span-4
				lg:row-span-2
				lg:col-start-1
				lg:row-start-9
			"
		>
			<ObjectCard
				item={data.monitoredObjects[1]}
				number="03"
			/>
		</div>

		<!-- 6 Microwave -->
		<div
			class="
				col-span-2 row-span-3
				col-start-3 row-start-16

				lg:col-span-4
				lg:row-span-2
				lg:col-start-6
				lg:row-start-9
			"
		>
			<ObjectCard
				item={data.monitoredObjects[2]}
				number="04"
			/>
		</div>

		<!-- 10 Quote -->
		<div
			class="
				col-span-4 row-span-3
				col-start-1 row-start-19
				mt-3

				lg:col-span-5
				lg:row-span-1
				lg:col-start-3
				lg:row-start-11
				lg:mt-5

				xl:mt-7
			"
		>
			<Quote data={data.quote} />
		</div>
	</div>
</section>