<script lang="ts">
	// 01. DEPENDENCIES, STATE & CLIPBOARD
	import { Check, Copy } from '@lucide/svelte';
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';
	import type { RoleData } from '../../data/02-role';

	let { item }: { item: RoleData['monitoredObjects'][number]; variant?: 'featured' | 'compact' } = $props();
	let imgFailed = $state(false);
	let copyState = $state<'idle' | 'copied' | 'error'>('idle');
	let timer: ReturnType<typeof setTimeout> | undefined;
	const hasImage = $derived(Boolean(item.image?.source.src) && !imgFailed);
	$effect(() => () => clearTimeout(timer));

	async function copyBand() {
		clearTimeout(timer);
		try {
			if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
			await navigator.clipboard.writeText(item.frequencyBand);
			copyState = 'copied';
		} catch {
			copyState = 'error';
		}
		timer = setTimeout(() => (copyState = 'idle'), 1800);
	}
</script>

<!-- 02. UNOBSTRUCTED 16:9 PRODUCT-SPEC TILE + 44px COPY BAR -->
<article class="group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-border-subtle bg-background transition-colors duration-160 hover:border-komdigi-blue/40">
	<div>
		<div class="relative aspect-video w-full overflow-hidden bg-surface-ice">
			{#if hasImage && item.image}
				<img src={item.image.source.src} alt={item.image.alt} width={item.image.width ?? 640} height={item.image.height ?? 360} loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none" />
			{:else}
				<MediaPlaceholder ratio={item.ratio} label={item.label} />
			{/if}
		</div>
		<div class="p-4 sm:p-5">
			<h4 class="text-lg leading-snug font-bold tracking-[-.02em] text-primary-navy sm:text-[1.25rem]">{item.label}</h4>
			<p class="mt-1 text-xs leading-snug text-ink-muted sm:text-sm">{item.subservice}</p>
		</div>
	</div>

	<div class="px-4 pb-4 sm:px-5 sm:pb-5">
		<button type="button" onclick={copyBand} aria-label={`Salin pita frekuensi ${item.label}: ${item.frequencyBand}`} class={['active-press flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-colors duration-160 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue md:min-h-11', copyState === 'copied' ? 'border-komdigi-blue bg-surface-soft text-komdigi-blue' : copyState === 'error' ? 'border-gold-accessible bg-surface-gold-soft text-gold-accessible' : 'border-border-subtle bg-section-bg text-primary-navy hover:border-komdigi-blue/45']}>
			<span class="min-w-0 tabular-nums">{item.frequencyBand}</span>
			<span class={['inline-flex shrink-0 items-center gap-1', copyState === 'idle' ? 'text-komdigi-link' : '']}>
				{#if copyState === 'copied'}<Check size={14} strokeWidth={2.1} aria-hidden="true" /><span>Tersalin</span>
				{:else if copyState === 'error'}<span>Salin manual</span>
				{:else}<Copy size={14} strokeWidth={1.75} aria-hidden="true" /><span>Salin</span>{/if}
			</span>
		</button>
		<span class="sr-only" aria-live="polite">{copyState === 'copied' ? `Pita frekuensi ${item.frequencyBand} disalin.` : copyState === 'error' ? 'Tidak dapat menyalin otomatis, silakan salin manual.' : ''}</span>
	</div>
</article>