<script lang="ts">
	// 01. DEPENDENCIES, PROPS & STATE
	import { Check, Copy, ExternalLink, FileText } from '@lucide/svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { RoleData } from '../../data/02-role';

	let { data, source }: { data: RoleData['quote']; source: RoleData['dataSource'] } = $props();
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => () => clearTimeout(timer));

	async function copyCitation() {
		const txt = `${source.documentName} — ${source.publisher} (${source.year})`;
		try {
			await navigator.clipboard?.writeText(txt);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}
</script>

<!-- 02. CLOSING STATEMENT — NASA EDITORIAL FULL-WIDTH -->
<figure class="w-full bg-[#102F46] py-16 text-white sm:py-20 lg:py-24">
	<div class="mx-auto grid w-full max-w-[1280px] min-w-0 grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
		<div class="min-w-0 lg:col-span-8">
			<Eyebrow text={data.eyebrow} tone="gold-light" />
			<blockquote class="mt-4 max-w-[42ch] text-[clamp(1.45rem,3vw,2.45rem)] leading-[1.2] font-semibold tracking-[-.025em] text-white">“{data.text} <span class="text-[#CBE8FA]">{data.accent}”</span></blockquote>
			<footer class="mt-5 text-sm font-medium text-slate-300"><cite class="not-italic">{data.source}</cite></footer>
		</div>

		<aside class="min-w-0 border-t border-white/15 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
			<p class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[.12em] text-[#F1C972]"><FileText size={14} strokeWidth={1.8} aria-hidden="true" class="shrink-0" /><span>Sumber Data Resmi</span></p>
			<a href={source.url} target="_blank" rel="external noopener noreferrer" class="group mt-2.5 inline-flex min-h-11 items-start gap-1.5 py-1 text-[15px] leading-[1.45] font-semibold text-white underline-offset-4 transition-colors hover:text-[#CBE8FA] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
				<span class="min-w-0">{source.documentName}</span>
				<ExternalLink size={14} strokeWidth={1.9} aria-hidden="true" class="mt-1 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
			</a>
			<p class="mt-1.5 text-xs text-slate-300 tabular-nums">{source.publisher} · {source.year}</p>

			<button type="button" onclick={copyCitation} class="active-press mt-5 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/6 px-4 text-xs font-semibold text-white transition-colors hover:border-white/55 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
				{#if copied}<Check size={13} strokeWidth={2.2} aria-hidden="true" class="text-[#F1C972]" /><span>Sitasi tersalin</span>{:else}<Copy size={13} strokeWidth={1.8} aria-hidden="true" /><span>Salin sitasi sumber</span>{/if}
			</button>
			<span class="sr-only" aria-live="polite">{copied ? 'Sitasi sumber resmi berhasil disalin.' : ''}</span>
		</aside>
	</div>
</figure>