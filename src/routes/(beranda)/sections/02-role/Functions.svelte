<script lang="ts">
	import { Activity, Crosshair, Ruler, ShieldCheck } from '@lucide/svelte';
	import * as Card from '$lib/components/ui/card/index.js';
	import { stagger } from '$lib/actions/stagger';
	import type { RoleData } from '../../data/02-role';

	let { data }: { data: RoleData['functions'] } = $props();

	const icons = {
		activity: Activity,
		crosshair: Crosshair,
		ruler: Ruler,
		'shield-check': ShieldCheck
	} as const;
</script>

<Card.Root class="size-full min-h-[240px] overflow-hidden rounded-[20px] border-[#123F69]/10 bg-[#123F69] py-0 shadow-none lg:min-h-0">
	<Card.Content class="flex size-full min-h-0 flex-col p-3 sm:p-3.5">
		<div class="flex items-center justify-between gap-3">
			<p class="text-[8px] font-bold tracking-[.15em] text-white/90 uppercase">{data.eyebrow}</p>
			<span class="text-[8px] font-medium tabular-nums text-white/45">{data.rangeLabel}</span>
		</div>

		<div use:stagger class="mt-2 grid min-h-0 flex-1 grid-cols-2 gap-1.5">
			{#each data.items as item}
				{@const Icon = icons[item.icon as keyof typeof icons] ?? Activity}

				<div data-motion-item class="flex min-w-0 flex-col justify-center rounded-[12px] border border-white/10 bg-white/[.055] px-2.5 py-2">
					<span class="grid size-7 place-items-center rounded-full bg-white/10 text-white">
						<Icon size={14} strokeWidth={1.6} />
					</span>

					<p class="mt-1.5 line-clamp-2 text-[8px] leading-[1.25] font-semibold text-white sm:text-[9px]">
						{item.title}
					</p>
				</div>
			{/each}
		</div>
	</Card.Content>
</Card.Root>