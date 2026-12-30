<script lang="ts">
	// 01. DEPENDENCIES, STATE & CLIPBOARD
	import { Check, Copy, ExternalLink } from '@lucide/svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { RoleData } from '../../data/02-role';

	let { data, source }: { data: RoleData['quote']; source: RoleData['dataSource'] } = $props();
	let copyState = $state<'idle' | 'copied' | 'error'>('idle');
	let timer: ReturnType<typeof setTimeout> | undefined;
	$effect(() => () => clearTimeout(timer));

	async function copyCitation() {
		clearTimeout(timer);
		try {
			if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
			await navigator.clipboard.writeText(`${source.documentName} — ${source.publisher} (${source.year})`);
			copyState = 'copied';
		} catch {
			copyState = 'error';
		}
		timer = setTimeout(() => (copyState = 'idle'), 2000);
	}
</script>

<!-- 02. ZONE 5: DARK MANIFESTO & SOURCE DIVIDER (pemisah tegas menuju kanvas putih 03-services) -->
<figure class="w-full bg-linear-to-br from-[#071F33] to-primary-navy py-14 text-white sm:py-20 lg:py-24">
	<div class="mx-auto grid w-full max-w-[1280px] min-w-0 grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
		<div class="min-w-0 space-y-5 lg:col-span-8">
			<Eyebrow text={data.eyebrow} tone="gold-light" />
			<blockquote class="max-w-[40ch] text-[clamp(1.45rem,3vw,2.25rem)] leading-[1.2] font-semibold tracking-[-.025em] text-balance text-white">“{data.text} <span class="text-[#CBE8FA]">{data.accent}”</span></blockquote>
			<footer class="text-sm font-semibold text-[#F1C972]"><cite class="not-italic">{data.source}</cite></footer>
		</div>

		<aside class="min-w-0 space-y-3 border-t border-white/15 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
			<p class="text-xs font-semibold tracking-[.08em] text-[#F1C972] uppercase">Sumber Data Resmi</p>
			<a href={source.url} target="_blank" rel="external noopener noreferrer" class="group inline-flex min-h-11 items-start gap-1.5 text-sm leading-relaxed font-semibold text-white underline underline-offset-4 transition-colors hover:text-[#CBE8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0BD] sm:text-[0.9375rem]">
				<span class="min-w-0">{source.documentName}</span><ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" class="mt-1 shrink-0 transition-transform duration-160 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
			</a>
			<p class="text-xs text-white/75 tabular-nums">{source.publisher} · {source.year}</p>
			<button type="button" onclick={copyCitation} class="active-press inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0BD] sm:w-auto">
				{#if copyState === 'copied'}<Check size={14} strokeWidth={2.1} aria-hidden="true" class="text-[#F1C972]" /><span>Sitasi tersalin</span>
				{:else if copyState === 'error'}<span>Salin manual</span>
				{:else}<Copy size={14} strokeWidth={1.75} aria-hidden="true" /><span>Salin sitasi sumber</span>{/if}
			</button>
			<span class="sr-only" aria-live="polite">{copyState === 'copied' ? 'Sitasi sumber resmi berhasil disalin.' : copyState === 'error' ? 'Gagal menyalin sitasi otomatis.' : ''}</span>
		</aside>
	</div>
</figure>