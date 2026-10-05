<script lang="ts">
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from './MediaPlaceholder.svelte';

	type Item = RoleData['monitoredObjects'][number];

	let { item, number }: { item: Item; number: string } = $props();
</script>

<div class="group relative size-full min-h-[180px] overflow-hidden rounded-[20px] bg-[#E6EEF2] ring-1 ring-[#DCE7EE]">
	{#if item.image?.source.src}
		<img
			src={item.image.source.src}
			alt={item.image.alt}
			width={item.image.width}
			height={item.image.height}
			loading="lazy"
			decoding="async"
			class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
		/>
	{:else}
		<MediaPlaceholder ratio={item.ratio} label={item.label} />
	{/if}

	<div class="absolute inset-0 bg-gradient-to-t from-[#071F33]/90 via-[#071F33]/5 to-transparent"></div>

	<div class="absolute top-3.5 left-3.5 flex items-center gap-2 text-white/80">
		<span class="text-[8px] font-semibold tabular-nums">{number}</span>
		<span class="h-px w-5 bg-white/40"></span>
	</div>

	<div class="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
		<p class="line-clamp-2 max-w-[90%] text-[13px] leading-[1.08] font-semibold tracking-[-.025em] text-white sm:text-[15px] xl:text-[17px]">
			{item.label}
		</p>
	</div>
</div>