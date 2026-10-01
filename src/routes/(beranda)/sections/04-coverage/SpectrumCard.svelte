<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import type { CoverageData } from '../../data/04-coverage';
	import { reveal } from '$lib/actions/reveal';

	type Item = CoverageData['spectrumContext']['items'][number];
	type Target = CoverageData['spectrumContext']['target'];

	let {
		item,
		target,
		number,
		tall = false
	}: {
		item: Item;
		target: Target;
		number: string;
		tall?: boolean;
	} = $props();
</script>

<a
	use:reveal
	href={target.href}
	target={target.type === 'external' ? '_blank' : undefined}
	rel={target.type === 'external' ? 'noopener noreferrer' : undefined}
	download={target.type === 'file' && target.download
		? true
		: undefined}
	class="
		group relative block size-full min-h-0
		overflow-hidden
		rounded-[24px]
		bg-[#DCE8EE]
		shadow-[0_12px_34px_rgba(16,47,70,.065)]
		ring-1 ring-[#DCE7EE]/80
		focus-visible:outline-none
		focus-visible:ring-2
		focus-visible:ring-[#1761A0]/35
		focus-visible:ring-offset-2
		sm:rounded-[26px]
		lg:rounded-[28px]
	"
	aria-label={item.label}
>
	<img
		src={item.image.source.src}
		alt={item.image.alt}
		loading="lazy"
		decoding="async"
		class="
			absolute inset-0 size-full
			object-cover
			transition-transform
			duration-700
			ease-out
			group-hover:scale-[1.025]
		"
	/>

	<div
		class="
			absolute inset-0
			bg-gradient-to-t
			from-[#052A43]/88
			via-[#052A43]/15
			to-transparent
		"
	></div>

	<!-- Number -->
	<div
		class="absolute top-4 left-4 flex items-center gap-2.5"
	>
		<span class="text-[8px] font-bold text-white/80">
			{number}
		</span>

		<span
			class="h-px w-6 bg-white/35"
			aria-hidden="true"
		></span>
	</div>

	<!-- Content -->
	<div
		class={[
			'absolute inset-x-0 bottom-0 flex gap-3 p-4 sm:p-5',
			tall
				? 'items-end justify-between'
				: 'items-end justify-between'
		]}
	>
		<p
			class={[
				'font-bold tracking-[-0.035em] text-white',
				tall
					? 'max-w-[150px] text-[17px] leading-[0.98] xl:text-[19px]'
					: 'max-w-[220px] text-[14px] leading-[1.02] sm:text-[15px] lg:text-[12px] xl:text-[15px]'
			]}
		>
			{item.label}
		</p>

		<span
			class="
				grid size-8 shrink-0 place-items-center
				rounded-full
				border border-white/30
				bg-[#123F69]/28
				text-white
				backdrop-blur-sm
				transition-colors duration-200
				group-hover:border-[#0874D1]
				group-hover:bg-[#0874D1]
			"
			aria-hidden="true"
		>
			<ArrowUpRight
				size={13}
				strokeWidth={1.7}
			/>
		</span>
	</div>
</a>