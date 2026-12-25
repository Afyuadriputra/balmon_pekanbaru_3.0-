<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import { ExternalLink, FileText } from '@lucide/svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import type { RoleData } from '../../data/02-role';

	let { data, source }: { data: RoleData['quote']; source: RoleData['dataSource'] } = $props();
</script>

<!-- 02. EDITORIAL MANDATE BAND & SOURCE ATTRIBUTION -->
<figure class="rounded-2xl border border-border-light border-l-[3px] border-l-institutional-gold bg-white p-5 sm:p-7 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] lg:items-center lg:gap-10 lg:p-8">
	<div class="min-w-0">
		<Eyebrow text={data.eyebrow} tone="gold" />

		<blockquote class="mt-3 max-w-[56ch] text-[clamp(1.05rem,2vw,1.35rem)] leading-[1.45] font-medium tracking-[-.02em] text-ink-primary">
			“{data.text}
			<span class="font-semibold text-komdigi-blue">{data.accent}”</span>
		</blockquote>

		<footer class="mt-2.5 text-xs leading-relaxed text-ink-muted">
			<cite class="not-italic">{data.source}</cite>
		</footer>
	</div>

	<div class="mt-5 border-t border-border-light pt-4 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
		<p class="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
			<FileText size={14} strokeWidth={1.8} aria-hidden="true" class="shrink-0 text-komdigi-blue" />
			<span>Sumber Data Resmi</span>
		</p>

		<a
			href={source.url}
			target="_blank"
			rel="external noopener noreferrer"
			class="group mt-1.5 inline-flex min-h-11 items-start gap-1.5 py-1 text-xs leading-[1.48] font-semibold text-komdigi-link underline-offset-2 transition-colors duration-150 hover:text-komdigi-navy-mid hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue"
		>
			<span class="min-w-0">{source.documentName}</span>
			<ExternalLink size={13} strokeWidth={1.9} aria-hidden="true" class="mt-0.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
		</a>

		<p class="mt-1 text-xs leading-[1.45] text-ink-muted tabular-nums">
			{source.publisher} · {source.year}
		</p>
	</div>
</figure>