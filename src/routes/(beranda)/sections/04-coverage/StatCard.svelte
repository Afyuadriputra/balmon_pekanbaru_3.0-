<script lang="ts">
	import * as Card from '$lib/components/ui/card/index.js';
	import type { CoverageData } from '../../data/04-coverage';

	let { stat }: { stat: CoverageData['workRegion']['statistics'][number] } = $props();
</script>

<Card.Root class="h-full min-w-0 gap-0 rounded-xl border-[#DCE7EE] bg-white py-0 shadow-none">
	<Card.Content class="flex h-full flex-col justify-center p-3 sm:p-4">
		<p
			class="text-[clamp(1.15rem,3.8vw,1.55rem)] leading-tight font-bold tracking-[-.04em] break-words text-[#006FB4] tabular-nums"
		>
			{stat.value}
		</p>
		<p class="mt-1 text-[0.6875rem] leading-snug font-semibold text-[#102F46]">{stat.label}</p>
		<p class="mt-1 text-[0.625rem] leading-[1.45] text-[#607482]">{stat.description}</p>
	</Card.Content>
</Card.Root>
