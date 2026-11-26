<script lang="ts">
	// 01. DEPENDENCIES & TYPES
	import { FileText, ExternalLink } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';

	interface QuoteProps {
		data: RoleData['quote'];
		source: RoleData['dataSource'];
	}

	// 02. PROPS
	let { data, source }: QuoteProps = $props();
</script>

<figure
	class="relative isolate overflow-hidden rounded-[20px] border border-[#DEE9F1] bg-linear-to-br from-[#F3F8FE] via-[#F7FAFD] to-[#EAF3FC] p-4 sm:p-6 lg:p-8"
>
	<!-- 03. Decorative background watermark -->
	<div
		class="pointer-events-none absolute -right-14 -bottom-24 size-64 rounded-full border-[26px] border-[#C5DBED]/25 sm:size-96"
		aria-hidden="true"
	></div>

	<!-- 04. Quote quotation mark and text -->
	<div class="relative z-10 flex gap-3 sm:gap-4">
		<span
			class="-mt-2 shrink-0 text-[64px] leading-none font-semibold text-[#A7CDF0] sm:text-[80px]"
			aria-hidden="true"
		>
			“
		</span>

		<div class="min-w-0 flex-1">
			<Eyebrow text={data.eyebrow} />

			<blockquote
				class="mt-2 max-w-[90ch] text-[clamp(1rem,2.2vw,1.45rem)] leading-[1.35] font-semibold tracking-[-.025em] text-[#102F46]"
			>
				{data.text}

				<span class="text-[#006FB4]">
					{data.accent}
				</span>
			</blockquote>

			<!-- Semantic attribution adhering to HTML5 citation standard -->
			<footer class="mt-2 text-[0.6875rem] leading-relaxed text-[#536779] sm:text-xs">
				<cite class="not-italic">
					{data.source}
				</cite>
			</footer>
		</div>
	</div>

	<!-- 05. Official publication citation card -->
	<div
		class="relative z-10 mt-4 flex gap-3 rounded-xl border border-[#DCE8F2] bg-white/90 p-3 sm:mt-5 sm:w-fit sm:max-w-[680px] sm:p-3.5"
	>
		<span
			class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E9F4FF] text-[#006FB4]"
		>
			<FileText size={18} strokeWidth={1.7} aria-hidden="true" />
		</span>

		<div class="min-w-0">
			<a
				href={source.url}
				target="_blank"
				rel="external noopener noreferrer"
				class="inline-flex min-h-11 items-center gap-1 py-1 text-xs leading-[1.45] font-semibold text-[#174F82] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FB4] sm:text-[0.8125rem]"
			>
				Sumber data: {source.documentName}

				<ExternalLink class="mt-0.5 shrink-0" size={13} aria-hidden="true" />
			</a>

			<p class="mt-1 text-[0.6875rem] leading-[1.45] text-[#607486]">
				{source.publisher} · {source.year}
			</p>
		</div>
	</div>
</figure>
