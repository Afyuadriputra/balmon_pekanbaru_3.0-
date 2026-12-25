<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import { Image as ImageIcon } from '@lucide/svelte';
	let { ratio, label = 'Media belum tersedia', tone = 'light' }: { ratio: string; label?: string; tone?: 'light' | 'dark' } = $props();
</script>

<!-- 02. FALLBACK SURFACE (AA+) -->
<div class={['flex size-full min-h-24 flex-col items-center justify-center gap-1.5 px-3 text-center', tone === 'dark' ? 'bg-[#0D273B] text-white' : 'bg-surface-soft']}>
	<ImageIcon size={22} strokeWidth={1.6} class={tone === 'dark' ? 'text-[#7CC8F8]/75' : 'text-komdigi-royal/70'} aria-hidden="true" />
	<span class={['text-xs font-semibold', tone === 'dark' ? 'text-white/90' : 'text-ink-secondary']}>{label}</span>
	<span class={['text-xs font-medium tabular-nums', tone === 'dark' ? 'text-slate-300' : 'text-ink-muted']}>{ratio}</span>
</div>