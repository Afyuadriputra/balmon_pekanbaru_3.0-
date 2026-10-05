<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from './MediaPlaceholder.svelte';

	let { data }: { data: RoleData['functions'] } = $props();
	let caption = $derived(data.caption.split(' · '));
</script>

<div use:reveal class="group relative size-full min-h-[320px] overflow-hidden rounded-[24px] bg-[#E6EEF2] ring-1 ring-[#DCE7EE] lg:min-h-0">
	{#if data.image?.source.src}
		<img src={data.image.source.src} alt={data.image.alt} loading="lazy" decoding="async"
			class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.012]" />
	{:else}
		<MediaPlaceholder ratio={data.imageRatio} label="Main visual" />
	{/if}

	<div class="absolute inset-0 bg-gradient-to-t from-[#071F33]/85 via-transparent to-transparent"></div>

	<div class="absolute top-5 left-5 flex items-center gap-2.5 text-white/85">
		<span class="text-[9px] font-semibold tabular-nums">01</span>
		<span class="h-px w-7 bg-white/40"></span>
	</div>

	<div class="absolute inset-x-0 bottom-0 p-5 sm:p-6">
		<p class="max-w-[80%] text-[clamp(1.45rem,2.25vw,2.7rem)] leading-[.94] font-semibold tracking-[-.045em] text-white">
			{#each caption as line}<span class="block">{line}</span>{/each}
		</p>
	</div>
</div>