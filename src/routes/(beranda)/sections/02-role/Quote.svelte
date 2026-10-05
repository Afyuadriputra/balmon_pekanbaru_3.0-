<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import type { RoleData } from '../../data/02-role';

	let { data }: { data: RoleData['quote'] } = $props();
</script>

<div use:reveal class="flex size-full min-h-0 items-center py-4">
	<div class="grid w-full min-w-0 gap-3 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-6">
		<p class="whitespace-nowrap text-[8px] font-bold tracking-[.17em] text-[#1761A0] uppercase">
			{data.eyebrow}
		</p>

		<blockquote class="min-w-0 text-[clamp(1.15rem,1.55vw,1.75rem)] leading-[1.05] font-semibold tracking-[-.035em] text-[#102F46]">
			“{data.text}”
		</blockquote>

		<p class="max-w-[240px] text-[9px] leading-[1.4] font-medium text-[#687D8A] lg:text-right">
			{data.accent}
		</p>
	</div>
</div>