<script lang="ts">
	import type { CoverageData } from '../../data/04-coverage';
	import WorkRegion from './WorkRegion.svelte';

	let { data }: { data: CoverageData } = $props();
</script>

<section
	id="work-region"
	class="flex min-h-[100svh] items-center overflow-hidden bg-[#F7FAFC] px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 [content-visibility:auto] [contain-intrinsic-size:100svh]"
	aria-labelledby="work-region-title"
>
	<div class="mx-auto w-full max-w-[1320px]">
		<WorkRegion data={data} />
	</div>
</section>
