<script lang="ts">
	import type { CoverageData } from '../../data/04-coverage';
	import WorkRegion from './WorkRegion.svelte';

	let { data }: { data: CoverageData } = $props();
</script>

<section
	id="work-region"
	aria-labelledby="work-region-title"
	class="scroll-mt-24 bg-[#F8FBFD] px-4 py-10 [contain-intrinsic-size:1200px] [content-visibility:auto] sm:px-6 sm:py-14 lg:px-8 lg:py-20"
>
	<div class="mx-auto w-full max-w-[1280px] min-w-0">
		<WorkRegion {data} />
	</div>
</section>
