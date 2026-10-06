<script lang="ts">
	import type { CoverageData } from '../../data/04-coverage';

	type Stat = CoverageData['workRegion']['statistics'][number];
	let { stat }: { stat: Stat } = $props();
</script>

<div class="flex min-h-[74px] min-w-0 flex-col justify-center px-2.5 py-3 sm:min-h-[82px] sm:px-4">
	<p class="text-[clamp(1.4rem,6vw,2rem)] leading-none font-semibold tracking-[-.055em] text-[#123F69]">
		{stat.value}
	</p>

	<p class="mt-1.5 line-clamp-2 break-words text-[8px] leading-[1.2] font-semibold text-[#1761A0] sm:text-[9px]">
		{stat.label}
	</p>
</div>