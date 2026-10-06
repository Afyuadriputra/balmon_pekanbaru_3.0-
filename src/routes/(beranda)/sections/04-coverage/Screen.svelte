<script lang="ts">
	import type { CoverageData } from '../../data/04-coverage';
	import WorkRegion from './WorkRegion.svelte';

	let { data }: { data: CoverageData } = $props();
</script>

<section
	id="work-region"
	aria-labelledby="work-region-title"
	class="relative overflow-hidden bg-[#F7FAFC] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-10 xl:py-20"
>
	<div class="mx-auto w-full min-w-0 max-w-[1680px]">
		<WorkRegion {data} />
	</div>
</section>