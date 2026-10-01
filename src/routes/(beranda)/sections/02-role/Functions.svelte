<script lang="ts">
	import { Activity, ArrowRight, Crosshair, Ruler, ShieldCheck } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import { stagger } from '$lib/actions/stagger';

	let { data }: { data: RoleData['functions'] } = $props();

	const icons: Record<string, typeof Activity> = {
		activity: Activity,
		crosshair: Crosshair,
		ruler: Ruler,
		'shield-check': ShieldCheck
	};
</script>

<div
	class="flex size-full min-h-[240px] flex-col overflow-hidden rounded-[24px] bg-gradient-to-br from-[#064D9F] via-[#0758B9] to-[#0870DD] p-3.5 shadow-[0_12px_32px_rgba(7,78,161,.13)] ring-1 ring-[#0755B5]/15 sm:p-4 lg:min-h-0"
>
	<!-- Header -->
	<div class="flex items-center justify-between gap-3">
		<p class="text-[8px] font-bold tracking-[0.13em] text-white uppercase sm:text-[9px]">
			{data.eyebrow}
		</p>

		<span class="shrink-0 text-[8px] font-semibold text-white/70 sm:text-[9px]">
			{data.rangeLabel}
		</span>
	</div>

	<!-- Items -->
	<div use:stagger class="mt-2.5 grid min-h-0 flex-1 grid-cols-2 gap-1.5 xl:gap-2">
		{#each data.items as item}
			{@const Icon = icons[item.icon] ?? Activity}

			<div
				data-motion-item
				class="group relative flex min-w-0 flex-col justify-center overflow-hidden rounded-[15px] border border-white/10 bg-[#073F89]/50 px-2.5 transition-colors duration-200 hover:bg-[#06499F]/80"
			>
				<div class="grid size-8 shrink-0 place-items-center rounded-full bg-[#0874D1] shadow-[0_5px_14px_rgba(0,0,0,.10)]">
					<Icon size={16} strokeWidth={1.6} class="text-white" />
				</div>

				<p class="mt-2 pr-5 text-[8px] leading-[1.15] font-semibold text-white xl:text-[9px]">
					{item.title}
				</p>

				<span
					class="absolute right-2 bottom-2 grid size-5 place-items-center rounded-full bg-white/10 text-white/75 transition-colors duration-200 group-hover:bg-white/15"
					aria-hidden="true"
				>
					<ArrowRight size={10} strokeWidth={1.7} />
				</span>
			</div>
		{/each}
	</div>
</div>