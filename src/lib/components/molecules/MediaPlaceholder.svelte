<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import { Image as ImageIcon } from '@lucide/svelte';
	let { ratio, label = 'Media belum tersedia' }: { ratio: string; label?: string } = $props();
</script>

<!-- 02. FALLBACK SURFACE (AA+) -->
<div class="flex size-full min-h-24 flex-col items-center justify-center gap-1.5 bg-surface-soft px-3 text-center">
	<ImageIcon size={22} strokeWidth={1.6} class="text-komdigi-royal/70" aria-hidden="true" />
	<span class="text-xs font-semibold text-ink-secondary">{label}</span>
	<span class="text-xs font-medium text-ink-muted tabular-nums">{ratio}</span>
</div>