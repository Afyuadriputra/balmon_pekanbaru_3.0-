<script lang="ts">
	import { ArrowUpRight, RadioTower } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { ServicesData } from '../../data/03-services';
	import MediaFrame from '$lib/components/molecules/MediaFrame.svelte';

	let { data }: { data: ServicesData['services']['measurement'] } = $props();

	const scopeItems = $derived(
		data.scope.split(' · ').map((raw) => {
			const trimmed = raw.trim();
			const match = trimmed.match(/^([\d.,+]+)\s+(.+)$/);
			return match
				? { raw: trimmed, figure: match[1], label: match[2] }
				: { raw: trimmed, figure: '', label: trimmed };
		})
	);
</script>

<article class="group grid min-w-0 grid-cols-1 items-center gap-6 sm:gap-7 lg:grid-cols-12 lg:gap-8">
	<!-- Left 7 Cols: Unobstructed 16:9 Media Frame -->
	<div class="min-w-0 lg:col-span-7">
		<div
			class="relative aspect-video w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-ice"
		>
			<MediaFrame image={data.image} ratio={data.ratio} label={data.title} fill />
		</div>
	</div>

	<!-- Right 5 Cols: Open Spec Column -->
	<div class="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5 lg:gap-6">
		<p
			class="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.02em] text-komdigi-blue sm:text-[0.8125rem]"
		>
			<RadioTower size={16} strokeWidth={1.75} class="shrink-0" aria-hidden="true" />
			{data.eyebrow}
		</p>

		<h3
			class="text-[clamp(1.375rem,5.2vw,1.875rem)] leading-[1.2] font-bold tracking-[-0.025em] text-balance text-primary-navy lg:text-[clamp(1.5rem,2.5vw,2.125rem)] lg:leading-[1.18]"
		>
			{data.title}
		</h3>

		<p class="max-w-[58ch] text-sm leading-[1.68] text-pretty text-ink-body sm:text-[0.9375rem]">
			{data.description}
		</p>

		<!-- Mobile 2-col compact stats, Desktop stacked hairline rows -->
		<div
			class="grid grid-cols-2 divide-x divide-border-light border-y border-border-subtle py-4 lg:flex lg:flex-col lg:gap-3 lg:divide-x-0 lg:border-t lg:border-b-0 lg:pt-4 lg:pb-0"
		>
			{#each scopeItems as item, idx (item.raw)}
				<div
					class={`flex min-w-0 flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-4 lg:border-b lg:border-border-light lg:pb-3 ${
						idx === 0 ? 'pr-3.5 sm:pr-5 lg:pr-0' : 'pl-3.5 sm:pl-5 lg:pl-0'
					}`}
				>
					{#if item.figure}
						<span
							class="shrink-0 text-[1.625rem] leading-none font-bold tracking-[-0.02em] text-primary-navy tabular-nums sm:text-[2rem] lg:text-[2.25rem]"
						>
							{item.figure}
						</span>
						<span class="text-xs leading-snug text-ink-body sm:text-sm lg:text-right">
							{item.label}
						</span>
					{:else}
						<span class="text-sm leading-snug font-semibold text-primary-navy">{item.label}</span>
					{/if}
				</div>
			{/each}
		</div>

		<div>
			<Button
				href={data.target.href}
				variant="outline"
				class="group/btn min-h-12 w-full justify-between rounded-lg border-border-subtle bg-background px-5 text-[0.8125rem] font-semibold text-primary-navy shadow-none transition-colors duration-160 ease-[cubic-bezier(0.2,0,0,1)] hover:border-komdigi-blue/40 hover:bg-section-bg hover:text-primary-navy active:scale-[0.985] active:bg-section-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue motion-reduce:transition-none sm:w-fit sm:justify-center sm:min-h-11"
			>
				<span>Pelajari Pengukuran Teknis</span>
				<ArrowUpRight
					size={16}
					strokeWidth={1.75}
					class="shrink-0 transition-transform duration-160 ease-[cubic-bezier(0.2,0,0,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</Button>
		</div>
	</div>
</article>