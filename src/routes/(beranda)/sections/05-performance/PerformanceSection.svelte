<script lang="ts">
	import type { PerformanceData } from '../../data/05-performance';
	import Statistics from './Statistics.svelte';
	import PublicInformation from './PublicInformation.svelte';

	let { data }: { data: PerformanceData } = $props();
</script>

<section
	id="performance"
	aria-labelledby="statistics-title"
	class="scroll-mt-24 bg-[#F8FBFD] px-4 py-12 font-sans [contain-intrinsic-size:900px] [content-visibility:auto] sm:px-6 sm:py-16 lg:px-8 lg:py-20"
>
	<div class="mx-auto w-full max-w-[1280px] min-w-0 space-y-5 lg:space-y-6">
		<Statistics data={data.statistics} />
		<PublicInformation data={data.publicInformation} />
	</div>
</section>
