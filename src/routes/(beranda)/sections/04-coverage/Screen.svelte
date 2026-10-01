<script lang="ts">
	import type { CoverageData } from '../../data/04-coverage';
	import WorkRegion from './WorkRegion.svelte';

	let { data }: { data: CoverageData } = $props();
</script>

<section
	id="work-region"
	class="relative isolate min-h-[100svh] overflow-hidden bg-[#F7FAFC] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14 xl:px-10 xl:py-16"
	aria-labelledby="work-region-title"
>
	<div class="mx-auto w-full max-w-[1680px]">
		<WorkRegion data={data} />
	</div>
</section>