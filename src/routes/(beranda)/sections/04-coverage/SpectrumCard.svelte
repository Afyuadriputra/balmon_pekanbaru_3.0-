<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { CoverageData } from '../../data/04-coverage';

	type Item = CoverageData['spectrumContext']['items'][number];
	type Target = CoverageData['spectrumContext']['target'];

	let { item, target, number }: { item: Item; target: Target; number: string } = $props();
</script>

<a
	href={target.href}
	target={target.type === 'external' ? '_blank' : undefined}
	rel={target.type === 'external' ? 'noopener noreferrer' : undefined}
	download={target.type === 'file' && target.download ? true : undefined}
	aria-label={item.label}
	class="
		group relative block min-h-0 min-w-0 overflow-hidden
		rounded-[16px] bg-[#DCE8EE]
		aspect-[4/3] sm:aspect-[16/10] lg:aspect-video lg:rounded-[18px]
		focus-visible:outline-none focus-visible:ring-2
		focus-visible:ring-[#1761A0]/35 focus-visible:ring-offset-2
	"
>
	<img
		src={item.image.source.src}
		alt={item.image.alt}
		loading="lazy"
		decoding="async"
		class="absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
	/>

	<div class="absolute inset-0 bg-gradient-to-t from-[#061E31]/92 via-[#061E31]/12 to-transparent"></div>

	<span class="absolute top-2.5 left-3 text-[8px] font-semibold tabular-nums text-white/70 sm:top-3">
		{number}
	</span>

	<div class="absolute inset-x-0 bottom-0 flex min-w-0 items-end gap-2 p-3 sm:gap-3 sm:p-4">
		<h3 class="line-clamp-2 min-w-0 flex-1 text-[10px] leading-[1.12] font-semibold tracking-[-.02em] text-white sm:text-[12px] lg:text-[13px]">
			{item.label}
		</h3>

		<span
			aria-hidden="true"
			class="grid size-7 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 group-hover:bg-white group-hover:text-[#123F69] sm:size-8"
		>
			<ArrowRight
				size={12}
				strokeWidth={1.7}
				class="transition-transform duration-200 group-hover:translate-x-0.5"
			/>
		</span>
	</div>
</a>