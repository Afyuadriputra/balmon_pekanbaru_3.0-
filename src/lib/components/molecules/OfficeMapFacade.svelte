<script lang="ts">
	import { ArrowUpRight, MapPinned } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';

	let {
		embedUrl,
		title,
		externalUrl,
		badge = 'Balmon Pekanbaru',
		actionLabel = 'Muat peta interaktif',
		openLabel = 'Buka Google Maps',
		variant = 'homepage'
	}: {
		embedUrl: string;
		title: string;
		externalUrl?: string;
		badge?: string;
		actionLabel?: string;
		openLabel?: string;
		variant?: 'homepage' | 'internal';
	} = $props();

	let loaded = $state(false);
</script>

{#if variant === 'internal'}
	<div class="aspect-[4/3] overflow-hidden rounded-lg border border-border-subtle bg-[#EDF4F8]">
		{#if loaded}
			<iframe
				src={embedUrl}
				{title}
				class="size-full border-0"
				loading="lazy"
				referrerpolicy="no-referrer-when-downgrade"
			></iframe>
		{:else}
			<div class="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
				<p>Peta interaktif Google Maps</p>
				<Button class="primary-action min-h-11" onclick={() => (loaded = true)}>
					{actionLabel}
				</Button>
				<p class="meta">Memuat peta dari Google setelah ditekan.</p>
			</div>
		{/if}
	</div>
{:else}
	<Card.Root
		class="relative order-1 min-h-[280px] min-w-0 overflow-hidden rounded-[20px] border-border-subtle bg-[#EAF1F5] py-0 shadow-none sm:col-span-2 lg:order-2 lg:col-span-1 lg:min-h-[300px] lg:rounded-[22px]"
	>
		{#if loaded}
			<iframe
				src={embedUrl}
				{title}
				loading="lazy"
				referrerpolicy="no-referrer-when-downgrade"
				allowfullscreen
				class="absolute inset-0 size-full border-0"
			></iframe>
		{:else}
			<div class="absolute inset-0 grid place-items-center bg-[#EAF1F5] p-6">
				<div class="text-center">
					<span
						class="mx-auto grid size-14 place-items-center rounded-full bg-white text-[#0874D1] ring-1 ring-border-subtle"
						aria-hidden="true"
					>
						<MapPinned size={22} strokeWidth={1.7} />
					</span>

					<h3 class="mt-4 text-lg font-semibold tracking-[-.035em] text-komdigi-navy-mid">
						Lokasi kantor
					</h3>
					<p class="mt-1 text-[0.6875rem] text-muted-text">Pekanbaru, Riau</p>

					<Button
						onclick={() => (loaded = true)}
						class="mt-5 h-11 min-h-11 rounded-full bg-komdigi-navy-mid px-4 text-[0.6875rem] font-semibold text-white shadow-none hover:bg-[#0B3154]"
					>
						{actionLabel}
					</Button>
				</div>
			</div>
		{/if}

		<div
			class="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2"
		>
			<MapPinned size={11} class="text-komdigi-link" aria-hidden="true" />
			<span class="text-[0.625rem] font-semibold text-[#17344A]">{badge}</span>
		</div>

		{#if externalUrl}
			<a
				href={externalUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="group absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-komdigi-navy-mid px-3.5 text-[0.6875rem] font-semibold text-white transition-colors hover:bg-[#0B3154] focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
			>
				{openLabel}
				<ArrowUpRight
					size={12}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
				<span class="sr-only"> (tab baru)</span>
			</a>
		{/if}
	</Card.Root>
{/if}
