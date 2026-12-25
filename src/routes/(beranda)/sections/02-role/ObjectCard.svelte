<script lang="ts">
	// 01. DEPENDENCIES, PROPS & STATE
	import { Check, Copy } from '@lucide/svelte';
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';
	import type { RoleData } from '../../data/02-role';

	let { item, variant = 'compact' }: { item: RoleData['monitoredObjects'][number]; variant?: 'featured' | 'compact' } = $props();
	let imgFailed = $state(false);
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	const hasImage = $derived(Boolean(item.image?.source.src) && !imgFailed);

	$effect(() => () => clearTimeout(timer));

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

<!-- 02. CINEMATIC SPECTRUM OBJECT CARD (foto hanya zoom halus saat tombol salin di-hover) -->
<article class={['group relative isolate flex w-full min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-[#102F46] text-white', variant === 'featured' ? 'aspect-[16/10] min-h-[260px] sm:min-h-[300px]' : 'min-h-[260px] sm:min-h-[275px] lg:aspect-[4/3] lg:min-h-[290px]']}>
	<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#0B2438_0%,#1C5A84_100%)]"></div>

	{#if hasImage && item.image}
		<img
			src={item.image.source.src} alt={item.image.alt} width={item.image.width ?? 640} height={item.image.height ?? 360}
			loading="lazy" decoding="async" onerror={() => (imgFailed = true)}
			class="absolute inset-0 size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-has-[button:hover]:scale-[1.03] motion-reduce:transition-none"
		/>
	{:else}
		<div class="absolute inset-0"><MediaPlaceholder ratio={item.ratio} label={item.label} tone="dark" /></div>
	{/if}

	<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-linear-to-t from-[#081927]/96 via-[#081927]/64 via-[58%] to-[#081927]/12"></div>

	<div class={['relative z-10 min-w-0', variant === 'featured' ? 'p-5 sm:p-7' : 'p-5']}>
		<h4 class={['leading-[1.18] font-bold tracking-[-.02em] text-white', variant === 'featured' ? 'text-xl sm:text-[1.6rem]' : 'text-lg sm:text-[1.2rem]']}>{item.label}</h4>
		<p class="mt-1 text-xs leading-[1.45] text-slate-200 sm:text-[13px]">{item.subservice}</p>

		<div class="mt-3.5">
			<button
				type="button" onclick={copyBand} title={copied ? 'Pita frekuensi tersalin' : 'Klik untuk menyalin pita frekuensi'} aria-label={`Salin pita frekuensi ${item.label}: ${item.frequencyBand}`}
				class={[
					'active-press flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-left text-xs leading-[1.3] font-medium backdrop-blur-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-9',
					copied ? 'border-[#6BC0F5] bg-komdigi-blue/90 text-white' : 'border-white/25 bg-white/12 text-white hover:border-white/50 hover:bg-white/22'
				]}
			>
				<span class="min-w-0 tabular-nums">{item.frequencyBand}</span>
				{#if copied}<Check size={13} strokeWidth={2.3} aria-hidden="true" class="shrink-0 text-[#F1C972]" />{:else}<Copy size={12} strokeWidth={1.8} aria-hidden="true" class="shrink-0 opacity-80" />{/if}
			</button>
			<span class="sr-only" aria-live="polite">{copied ? `Pita frekuensi ${item.frequencyBand} disalin.` : ''}</span>
		</div>
	</div>
</article>