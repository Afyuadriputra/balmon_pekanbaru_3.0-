<script lang="ts">
	import type { CoverageData } from '../../data/04-coverage';
	import { reveal } from '$lib/actions/reveal';

	type Stat = CoverageData['workRegion']['statistics'][number];

	let {
		stat,
		number,
		accent = false,
		compact = false
	}: {
		stat: Stat;
		number: string;
		accent?: boolean;
		compact?: boolean;
	} = $props();
</script>

<div
	use:reveal
	class={[
		'group relative size-full min-h-0 overflow-hidden rounded-[26px]',
		'border border-[#DDE7ED]/80',
		'bg-white/72 backdrop-blur-[2px]',
		'transition-colors duration-300',
		accent
			? 'bg-[#EAF5FA]/85'
			: 'hover:bg-white'
	]}
>
	<!-- Soft orbit -->
	<div
		class={[
			'pointer-events-none absolute rounded-full border',
			compact
				? '-top-8 -right-8 size-20'
				: '-top-11 -right-11 size-28',
			accent
				? 'border-[#0874D1]/18'
				: 'border-[#1761A0]/10'
		]}
		aria-hidden="true"
	></div>

	<div
		class={[
			'pointer-events-none absolute rounded-full border',
			compact
				? '-top-4 -right-4 size-11'
				: '-top-5 -right-5 size-16',
			accent
				? 'border-[#0874D1]/12'
				: 'border-[#1761A0]/7'
		]}
		aria-hidden="true"
	></div>

	<div
		class={[
			'relative flex size-full min-h-0',
			compact
				? 'items-center gap-3 px-3 py-2'
				: 'flex-col justify-between p-4'
		]}
	>
		<!-- Index -->
		<div
			class={[
				'flex shrink-0 items-center',
				compact
					? 'gap-2'
					: 'justify-between'
			]}
		>
			<span
				class="text-[7px] font-bold tracking-[0.15em] text-[#1761A0]/55"
			>
				{number}
			</span>

			{#if compact}
				<span
					class="h-px w-4 bg-[#1761A0]/20"
					aria-hidden="true"
				></span>
			{/if}
		</div>

		<!-- Value -->
		<div class={compact ? 'min-w-0' : ''}>
			<p
				class={[
					'leading-none font-bold tracking-[-0.075em]',
					accent
						? 'text-[#0874D1]'
						: 'text-[#123F69]',
					compact
						? 'text-[clamp(1.8rem,7vw,2.5rem)] lg:text-[26px]'
						: 'text-[clamp(2.5rem,9vw,3.8rem)] lg:text-[36px] xl:text-[42px]'
				]}
			>
				{stat.value}
			</p>

			<p
				class={[
					'font-semibold text-[#617784]',
					compact
						? 'mt-0.5 max-w-[115px] text-[8px] leading-[1.2]'
						: 'mt-2 max-w-[130px] text-[9px] leading-[1.3] xl:text-[10px]'
				]}
			>
				{stat.label}
			</p>
		</div>

		{#if !compact}
			<div
				class="flex items-center gap-2"
				aria-hidden="true"
			>
				<span class="size-1 rounded-full bg-[#0874D1]"></span>
				<span class="h-px w-8 bg-[#1761A0]/18"></span>
			</div>
		{/if}
	</div>
</div>