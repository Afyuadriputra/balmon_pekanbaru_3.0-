<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import MediaPlaceholder from '$lib/components/molecules/MediaPlaceholder.svelte';
	import type { RoleData } from '../../data/02-role';

	let { data, fill = false }: { data: RoleData['functions']; fill?: boolean } = $props();
	let imgFailed = $state(false);
	const hasImage = $derived(Boolean(data.image?.source.src) && !imgFailed);
	// shortcut: 02-role.ts masih menandai 800x600 ('4 : 3') untuk riau-map.svg portrait (370x509); rapikan di 02-role.ts nanti.
</script>

<!-- 02. VISUAL LAYER (portrait peta Riau utuh object-contain; mode `fill` dijaga kompatibel) -->
{#if fill}
	<div class="pointer-events-none absolute inset-0 size-full overflow-hidden bg-primary-navy" aria-hidden="true">
		{#if hasImage && data.image}
			<img src={data.image.source.src} alt="" width={370} height={509} loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="size-full object-contain object-center opacity-25" />
		{/if}
	</div>
{:else}
	<div class="flex flex-col gap-3">
		<figure class="flex aspect-[37/51] mx-auto w-full max-w-[260px] items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-section-bg p-4 sm:p-6 lg:max-w-none">
			{#if hasImage && data.image}
				<img src={data.image.source.src} alt={data.image.alt} width={370} height={509} loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="size-full object-contain" />
			{:else}
				<MediaPlaceholder ratio="37 : 51" label={data.captionTitle || 'Peta pengawasan spektrum Riau'} />
			{/if}
		</figure>
		<div class="space-y-0.5 text-center lg:text-left">
			<p class="text-sm font-bold text-primary-navy sm:text-base">{data.captionTitle}</p>
			<p class="text-xs leading-relaxed text-ink-muted sm:text-sm">{data.caption}</p>
		</div>
	</div>
{/if}