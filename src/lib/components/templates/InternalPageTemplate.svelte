<script lang="ts">
	import '$lib/internal.css';
	import type { Snippet } from 'svelte';

	let {
		children,
		widthClass = '',
		as = 'div'
	}: {
		children: Snippet;
		widthClass?: string;
		as?: 'div' | 'article';
	} = $props();
</script>

<div class="internal-page">
	{#if as === 'article'}
		<article class="page-width {widthClass}">
			{@render children()}
		</article>
	{:else}
		<div class="page-width {widthClass}">
			{@render children()}
		</div>
	{/if}
</div>
