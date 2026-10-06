<script lang="ts">
	import { Image } from '@lucide/svelte';
	let { ratio, label = 'Foto' }: { ratio: string; label?: string } = $props();
</script>

<div class="grid size-full place-items-center bg-[#EDF3F6]">
	<div class="text-center">
		<Image size={18} strokeWidth={1.5} class="mx-auto text-[#1761A0]/45" />
		<p class="mt-2 text-[7px] font-bold tracking-[.16em] text-[#71838E] uppercase">{label}</p>
		<p class="mt-1 text-[16px] font-semibold tracking-[-.04em] text-[#123F69]">{ratio.replace('Rasio ', '')}</p>
	</div>
</div>