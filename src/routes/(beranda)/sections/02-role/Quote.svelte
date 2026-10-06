<script lang="ts">
	import type { RoleData } from '../../data/02-role';
	let { data }: { data: RoleData['quote'] } = $props();
</script>

<div class="flex min-h-[130px] w-full items-center justify-center py-8 sm:py-10">
	<div class="max-w-[900px] text-center">
		<div class="flex items-center justify-center gap-3">
			<span class="h-px w-5 bg-[#C7942F]"></span>
			<p class="text-[7px] font-bold tracking-[.2em] text-[#1761A0] uppercase sm:text-[8px]">{data.eyebrow}</p>
		</div>

		<blockquote class="mt-4 text-[clamp(1.35rem,3.5vw,2.25rem)] leading-[1.02] font-semibold tracking-[-.04em] text-[#102F46]">
			“{data.text}”
		</blockquote>

		<p class="mt-2 text-[9px] font-medium text-[#82939D] sm:text-[10px]">{data.accent}</p>
	</div>
</div>