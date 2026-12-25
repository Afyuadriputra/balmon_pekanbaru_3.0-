<script lang="ts">
	// 01. DEPENDENCIES & STATE
	import { Check, Copy } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';

	let { item }: { item: RoleData['monitoredObjects'][number] } = $props();
	let imgFailed = $state(false);
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	const hasImage = $derived(Boolean(item.image?.source.src) && !imgFailed);

	$effect(() => () => clearTimeout(timer));

	// 02. COPY FREQUENCY BAND HANDLER
	async function copyBand() {
		try {
			await navigator.clipboard?.writeText(item.frequencyBand);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1800);
		} catch {
			copied = false;
		}
	}
</script>

<!-- 03. SPECTRUM OBJECT CARD -->
<article class="group flex min-w-0 gap-3 rounded-xl border border-border-light bg-white p-2.5 transition-colors duration-150 hover:border-komdigi-blue/45 lg:flex-col lg:gap-0 lg:p-2">
	<div class="relative aspect-[16/10] w-[108px] shrink-0 self-center overflow-hidden rounded-lg bg-surface-soft ring-1 ring-inset ring-border-light/80 sm:w-[124px] lg:aspect-[16/9] lg:w-full">
		{#if hasImage && item.image}
			<img
				src={item.image.source.src} alt={item.image.alt} width={item.image.width ?? 640} height={item.image.height ?? 360}
				loading="lazy" decoding="async" onerror={() => (imgFailed = true)}
				class="absolute inset-0 size-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
			/>
		{:else}
			<MediaPlaceholder ratio={item.ratio} label={item.label} />
		{/if}
	</div>

	<div class="flex min-w-0 flex-1 flex-col lg:px-1 lg:pt-2.5 lg:pb-0.5">
		<h4 class="text-[0.8125rem] leading-[1.3] font-semibold tracking-[-.01em] text-ink-primary">{item.label}</h4>
		<p class="mt-0.5 text-xs leading-[1.42] text-ink-muted">{item.subservice}</p>

		<div class="mt-2 lg:mt-auto lg:pt-3">
			<button
				type="button"
				onclick={copyBand}
				title={copied ? 'Pita frekuensi tersalin' : 'Klik untuk menyalin pita frekuensi'}
				aria-label={`Salin pita frekuensi ${item.label}: ${item.frequencyBand}`}
				class={[
					'active-press flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs leading-[1.3] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue lg:min-h-9',
					copied ? 'bg-surface-soft text-komdigi-navy-mid' : 'bg-surface-ice text-komdigi-link hover:bg-surface-soft hover:text-komdigi-navy-mid'
				]}
			>
				<span class="min-w-0 tabular-nums">{item.frequencyBand}</span>
				{#if copied}
					<Check size={13} strokeWidth={2.2} aria-hidden="true" class="shrink-0 text-komdigi-blue" />
				{:else}
					<Copy size={12} strokeWidth={1.8} aria-hidden="true" class="shrink-0 opacity-60 transition-opacity duration-150 group-hover:opacity-100" />
				{/if}
			</button>
			<span class="sr-only" aria-live="polite">{copied ? `Pita frekuensi ${item.frequencyBand} disalin.` : ''}</span>
		</div>
	</div>
</article>