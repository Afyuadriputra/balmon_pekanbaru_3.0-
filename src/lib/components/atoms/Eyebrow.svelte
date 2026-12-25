<script lang="ts">
	// 01. PROPS & VARIANT
	let {
		text, as = 'p', id, tone = 'blue', class: className = ''
	}: { text: string; as?: 'p' | 'h2' | 'h3' | 'span'; id?: string; tone?: 'blue' | 'gold'; class?: string } = $props();
</script>

<!-- 02. MARKUP -->
<div class={['flex min-w-0 items-center gap-2.5', className]}>
	<span class={['h-3.5 w-[3px] shrink-0 rounded-full', tone === 'gold' ? 'bg-institutional-gold' : 'bg-komdigi-blue']} aria-hidden="true"></span>
	<svelte:element this={as} {id} class={['text-xs leading-snug font-semibold tracking-[.025em]', tone === 'gold' ? 'text-gold-accessible' : 'text-komdigi-blue']}>
		{text}
	</svelte:element>
</div>