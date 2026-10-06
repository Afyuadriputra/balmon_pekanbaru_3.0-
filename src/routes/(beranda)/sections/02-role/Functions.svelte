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

<Card.Root class="size-full min-h-[220px] overflow-hidden rounded-[20px] border-0 bg-[#123F69] py-0 shadow-none">
	<Card.Content class="flex size-full min-h-0 flex-col p-4">
		<!-- Header -->
		<div class="flex items-center justify-between gap-3">
			<div>
				<span class="block h-0.5 w-5 bg-[#D8AA43]"></span>
				<p class="mt-3 text-[10px] font-semibold tracking-[-.02em] text-white sm:text-[12px]">{data.eyebrow}</p>
			</div>
			<span class="self-start text-[7px] font-medium tabular-nums text-white/50">{data.rangeLabel}</span>
		</div>

		<!-- Grid -->
		<div class="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-2">
			{#each data.items as item}
				{@const Icon = icons[item.icon as keyof typeof icons] ?? Activity}

				<div class="flex min-w-0 flex-col justify-center rounded-[12px] border border-white/10 bg-white/[.055] p-3">
					<Icon size={17} strokeWidth={1.6} class="text-white/90" />
					<p class="mt-2 line-clamp-2 text-[9px] leading-[1.2] font-medium text-white sm:text-[10px]">
						{item.title}
					</p>
				</div>
			{/each}
		</div>
	</Card.Content>
</Card.Root>