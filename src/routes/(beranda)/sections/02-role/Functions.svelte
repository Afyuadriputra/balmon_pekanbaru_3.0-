<script lang="ts">
	import { Activity, Crosshair, Ruler, ShieldCheck } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import type { RoleData } from '../../data/02-role';

	let { data }: { data: RoleData['functions'] } = $props();

	const icons = {
		activity: Activity,
		crosshair: Crosshair,
		ruler: Ruler,
		'shield-check': ShieldCheck
	} as const;
</script>

<Card.Root class="size-full overflow-hidden rounded-[20px] border-0 bg-[#123F69] py-0 shadow-none sm:min-h-[220px] lg:rounded-[24px]">
	<Card.Content class="flex size-full min-h-0 flex-col p-4 sm:p-5">
		<div class="flex items-start justify-between gap-3">
			<div>
				<span class="block h-0.5 w-5 bg-[#D8AA43]" aria-hidden="true"></span>
				<p class="mt-2.5 text-xs font-semibold tracking-[-.01em] text-white sm:mt-3 sm:text-[13px]">{data.eyebrow}</p>
			</div>
			<span class="text-[11px] font-medium tabular-nums text-white/70">{data.rangeLabel}</span>
		</div>

		<ul class="mt-3 grid min-h-0 flex-1 grid-cols-2 gap-2 sm:mt-4">
			{#each data.items as item}
				{@const Icon = icons[item.icon as keyof typeof icons] ?? Activity}
				<li
					class="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[.06] p-2.5 sm:flex-col sm:items-start sm:justify-center sm:gap-0 sm:p-3">
					<Icon size={20} strokeWidth={1.6} class="shrink-0 text-white/90" aria-hidden="true" />
					<p class="line-clamp-2 text-xs leading-tight font-medium text-white sm:mt-2 sm:text-[13px]">
						{item.title}
					</p>
				</li>
			{/each}
		</ul>
	</Card.Content>
</Card.Root>