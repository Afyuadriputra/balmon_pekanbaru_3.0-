<script lang="ts">
	import type { HeroMediaSlot } from '../../data/01-intro';

	let {
		slot,
		priority = false,
		class: className = ''
	}: {
		slot: HeroMediaSlot;
		priority?: boolean;
		class?: string;
	} = $props();
</script>

<div
	class={[
		'group relative size-full min-h-0 overflow-hidden rounded-[18px] bg-[#E9F0F4] sm:rounded-[20px] lg:rounded-[22px]',
		className
	]}
>
	{#if slot.image}
		<img
			src={slot.image.source.src}
			alt={slot.image.alt}
			width={slot.width}
			height={slot.height}
			loading={priority ? 'eager' : 'lazy'}
			fetchpriority={priority ? 'high' : 'auto'}
			decoding={priority ? 'sync' : 'async'}
			class="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.018] motion-reduce:transform-none"
		/>
	{:else}
		<div
			class="absolute inset-0 flex items-center justify-center border border-[#D8E4EA] bg-[#EDF3F6]"
		>
			<div class="px-4 text-center">
				<p
					class="text-[8px] font-bold tracking-[0.18em] text-[#1761A0]/60 uppercase"
				>
					{slot.label}
				</p>

				<p
					class="mt-2 text-[clamp(1.4rem,4vw,2.2rem)] leading-none font-semibold tracking-[-0.055em] text-[#123F69]"
				>
					{slot.ratio}
				</p>

				<p class="mt-2 text-[9px] font-medium text-[#6B808D]">
					{slot.width} × {slot.height} px
				</p>
			</div>
		</div>
	{/if}
</div>