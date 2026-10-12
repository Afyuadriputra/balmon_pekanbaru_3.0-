<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	import type { RoleData } from '../../data/02-role';
	import About from './About.svelte';
	import Functions from './Functions.svelte';
	import ObjectCard from './ObjectCard.svelte';
	import Quote from './Quote.svelte';

	interface ScreenProps {
		data: RoleData;
	}

	// 02. PROPS
	let { data }: ScreenProps = $props();
</script>

<section
	id="about"
	aria-labelledby="about-title"
	class="overflow-x-clip bg-[#F8FBFD] px-4 py-8 [contain-intrinsic-size:1100px] [content-visibility:auto] sm:px-6 sm:py-12 lg:px-8 lg:py-14 xl:py-16"
>
	<div class="mx-auto w-full max-w-[1280px] min-w-0">
		<!-- 03. Institutional overview -->
		<About data={data.about} visual={data.functions.image} />

		<!-- 04. Four core institutional mandates -->
		<div class="mt-4 sm:mt-5 lg:mt-6">
			<Functions data={data.functions} />
		</div>

		<!-- 05. Monitored spectrum service objects -->
		<section class="mt-6 sm:mt-8 lg:mt-9" aria-labelledby="monitored-objects-title">
			<h3
				id="monitored-objects-title"
				class="mb-3 flex items-center gap-2.5 text-xs font-semibold text-[#006FB4] sm:mb-4"
			>
				<span class="h-3.5 w-[3px] shrink-0 rounded-full bg-[#006FB4]" aria-hidden="true"></span>

				Objek yang Dimonitor
			</h3>

			<div class="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">
				{#each data.monitoredObjects as item (item.label)}
					<ObjectCard {item} />
				{/each}
			</div>
		</section>

		<!-- 06. Strategic quote & official performance source -->
		<div class="mt-6 sm:mt-8 lg:mt-9">
			<Quote data={data.quote} source={data.dataSource} />
		</div>
	</div>
</section>
