<script lang="ts">
	import type { PerformanceData } from '../../data/05-performance';
	import PublicInformation from './PublicInformation.svelte';
	import Statistics from './Statistics.svelte';

	let { data }: { data: PerformanceData } = $props();
</script>

<section
	id="performance"
	class="flex min-h-[100svh] items-center overflow-hidden bg-[#F7FAFC] px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-10 [content-visibility:auto] [contain-intrinsic-size:100svh]"
	aria-labelledby="statistics-title"
>
	<div class="mx-auto w-full max-w-[1280px]">
		<Statistics data={data.statistics} />

		<div class="mt-3 sm:mt-4">
			<PublicInformation data={data.publicInformation} />
		</div>
	</div>
</section>
