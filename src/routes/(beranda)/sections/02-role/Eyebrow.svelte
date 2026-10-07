<script lang="ts">
	let { text, class: className = '' }: { text: string; class?: string } = $props();
</script>

<div class="flex items-center gap-3 {className}">
	<span class="h-px w-6 bg-[#C7942F]" aria-hidden="true"></span>
	<p class="text-[11px] font-bold tracking-[.18em] text-[#1761A0] uppercase">{text}</p>
</div>