<script lang="ts">
	// 01. PROPS & VARIANT (backward-compatible untuk permukaan terang & sinematik gelap)
	let { text, as = 'p', id, tone = 'blue', class: className = '' }: { text: string; as?: 'p' | 'h2' | 'h3' | 'span'; id?: string; tone?: 'blue' | 'gold' | 'blue-light' | 'gold-light'; class?: string } = $props();
	const barClass = $derived(tone === 'gold' || tone === 'gold-light' ? 'bg-institutional-gold' : tone === 'blue-light' ? 'bg-[#6BC0F5]' : 'bg-komdigi-blue');
	const textClass = $derived(tone === 'gold' ? 'text-gold-accessible' : tone === 'gold-light' ? 'text-[#F1C972]' : tone === 'blue-light' ? 'text-[#9AD4FA]' : 'text-komdigi-blue');
</script>

<!-- 02. MARKUP -->
<div class={['flex min-w-0 items-center gap-2.5', className]}>
	<span class={['h-[2px] w-7 shrink-0 rounded-full', barClass]} aria-hidden="true"></span>
	<svelte:element this={as} {id} class={['text-xs leading-snug font-semibold uppercase tracking-[.12em]', textClass]}>{text}</svelte:element>
</div>