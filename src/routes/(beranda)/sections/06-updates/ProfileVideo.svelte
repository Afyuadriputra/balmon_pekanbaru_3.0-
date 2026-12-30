<script lang="ts">
	// 01. DEPENDENCIES, STATE & EMBED FACADE
	import { tick } from 'svelte';
	import { ArrowUpRight, Play, X } from '@lucide/svelte';
	import type { UpdatesData } from '../../data/06-updates';

	let { data }: { data: UpdatesData['news']['video'] } = $props();
	let playing = $state(false);
	let imgFailed = $state(false);
	let playBtn = $state<HTMLButtonElement>();
	let closeBtn = $state<HTMLButtonElement>();

	const embedSrc = $derived(
		data.source.type === 'youtube'
			? `${data.source.embedUrl}${data.source.embedUrl.includes('?') ? '&' : '?'}autoplay=1`
			: ''
	);

	async function startPlay() { playing = true; await tick(); closeBtn?.focus(); }
	async function closePlayer() { playing = false; await tick(); playBtn?.focus(); }
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape' && playing) void closePlayer(); }} />

<!-- 02. ZONE 2: WIDESCREEN 16:9 CINEMA STAGE (click-to-embed youtube-nocookie / fallback <video>) -->
<div class="space-y-2.5">
	<div class="relative aspect-video max-h-[540px] w-full overflow-hidden rounded-2xl border border-border-subtle bg-[#071F33]">
		{#if data.source.type === 'youtube'}
			{#if playing}
				<div class="flex size-full flex-col bg-[#050D14]">
					<div class="flex shrink-0 items-center justify-between gap-3 border-b border-white/15 px-3.5 py-2 sm:px-5">
						<span class="truncate text-xs font-semibold text-[#58C7F4]">Pemutar aktif · youtube-nocookie</span>
						<button type="button" bind:this={closeBtn} onclick={closePlayer} class="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-semibold text-primary-navy transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue">
							<X size={15} strokeWidth={1.75} aria-hidden="true" /><span>Tutup pemutar</span>
						</button>
					</div>
					<iframe src={embedSrc} title={data.title} allow="autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" class="size-full flex-1 border-0"></iframe>
				</div>
			{:else}
				<div class="group relative flex size-full flex-col justify-between p-4 sm:p-6 lg:p-8">
					{#if !imgFailed && data.source.thumbnail.source.src}
						<img src={data.source.thumbnail.source.src} alt={data.source.thumbnail.alt} width="480" height="360" loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="absolute inset-0 size-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.015] motion-reduce:transition-none" />
					{/if}
					<div class="pointer-events-none absolute inset-0 bg-linear-to-t from-[#071F33]/92 via-[#071F33]/38 to-[#071F33]/58" aria-hidden="true"></div>

					<div class="relative z-10 flex items-center justify-between gap-3">
						<span class="inline-flex items-center gap-2 text-xs font-semibold text-[#F1C972] sm:text-[0.8125rem]"><span class="size-2 rounded-full bg-[#F1C972]" aria-hidden="true"></span>{data.eyebrow}</span>
						<a href={data.source.url} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
							<span class="sm:hidden">YouTube</span><span class="hidden sm:inline">Tonton di YouTube</span><ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
						</a>
					</div>

					<button type="button" bind:this={playBtn} onclick={startPlay} aria-label={data.ariaLabel} class="active-press relative z-10 mx-auto my-auto grid size-14 cursor-pointer place-items-center rounded-full bg-white text-primary-navy shadow-lg transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:size-[72px]">
						<Play size={24} fill="currentColor" class="ml-0.5 sm:size-[26px]" aria-hidden="true" />
					</button>

					<h3 class="relative z-10 max-w-[34ch] text-[clamp(1.0625rem,2.8vw,2.125rem)] leading-[1.18] font-bold tracking-[-0.025em] text-balance text-white">{data.title}</h3>
				</div>
			{/if}
		{:else}
			<!-- svelte-ignore a11y_media_has_caption -->
			<video src={data.source.src} poster={data.source.poster?.source.src} controls preload="metadata" playsinline aria-label={data.ariaLabel} class="size-full object-cover"></video>
		{/if}
	</div>

	{#if data.source.type === 'youtube'}
		<p class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ink-muted">
			<span class="hidden sm:inline">{data.source.thumbnail.alt}</span>
			<span>Pemutar hemat data · YouTube tanpa kuki dimuat saat diklik</span>
		</p>
	{/if}
</div>