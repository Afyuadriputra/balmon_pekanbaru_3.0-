<script lang="ts">
	import { Image } from '@lucide/svelte';
	let { ratio, label = 'Foto' }: { ratio: string; label?: string } = $props();
</script>

<div class="grid size-full place-items-center bg-[#EDF3F6]">
	<div class="text-center">
		<Image size={20} strokeWidth={1.5} class="mx-auto text-[#1761A0]/50" aria-hidden="true" />
		<p class="mt-2 text-[11px] font-bold tracking-[.14em] text-[#5B6E7A] uppercase">{label}</p>
		<p class="mt-1 text-base font-semibold tracking-[-.03em] text-[#123F69]">{ratio.replace('Rasio ', '')}</p>
	</div>
</div>