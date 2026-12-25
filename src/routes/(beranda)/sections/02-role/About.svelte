<script lang="ts">
	// 01. DEPENDENCIES & STATE
	import { ArrowRight } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';

	let { data }: { data: RoleData['about'] } = $props();
	let imgFailed = $state(false);
	const hasImage = $derived(Boolean(data.image?.source.src) && !imgFailed);
</script>

<!-- 02. EDITORIAL OVERVIEW SHEET -->
<div class="relative isolate overflow-hidden rounded-2xl border border-border-subtle bg-white">
	<!-- Mobile panoramic visual (menjaga rasio asli 1942x809) -->
	{#if hasImage && data.image}
		<div class="aspect-[2.4/1] w-full overflow-hidden border-b border-border-light bg-surface-soft lg:hidden">
			<img
				src={data.image.source.src} alt={data.image.alt} width={data.image.width ?? 1942} height={data.image.height ?? 809}
				loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="size-full object-cover object-center"
			/>
		</div>

		<!-- Desktop right editorial fade -->
		<div class="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] overflow-hidden lg:block" aria-hidden="true">
			<img
				src={data.image.source.src} alt="" width={data.image.width ?? 1942} height={data.image.height ?? 809}
				loading="lazy" decoding="async" onerror={() => (imgFailed = true)} class="size-full object-cover object-[66%_center]"
			/>
			<div class="absolute inset-0 bg-linear-to-r from-white via-white/92 via-[20%] to-transparent"></div>
			<div class="absolute inset-0 bg-linear-to-t from-white/35 via-transparent to-white/10"></div>
		</div>
	{/if}

	<!-- 03. SPLIT CONTENT GRID -->
	<div class="relative z-10 grid min-w-0 p-5 sm:p-7 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:p-10 xl:p-12">
		<div class="min-w-0">
			<Eyebrow text={data.eyebrow} />

			<h2
				id="about-title"
				class="mt-3.5 max-w-[16ch] text-[clamp(1.85rem,7vw,2.45rem)] leading-[1.07] font-semibold tracking-[-.04em] text-ink-primary sm:text-[2.45rem] lg:mt-4 lg:text-[clamp(2.35rem,3.1vw,3.1rem)]"
			>
				{data.title.first}
				<span class="block text-komdigi-blue">{data.title.second}</span>
			</h2>

			<p class="mt-3.5 max-w-[56ch] text-sm leading-[1.68] text-ink-body lg:mt-4">
				{data.description}
			</p>

			<!-- 04. HAIRLINE TERRITORY METRICS (tanpa kotak bersarang) -->
			<dl
				class="mt-6 grid grid-cols-1 divide-y divide-border-light border-t border-border-light pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:pt-5"
				aria-label="Cakupan dan infrastruktur Balmon Pekanbaru"
			>
				{#each data.territoryMetrics as metric, i (metric.label)}
					<div
						title={metric.hint}
						class={['flex items-baseline justify-between gap-3 py-2.5 sm:block sm:py-0', i === 0 ? 'sm:pr-5' : i === 1 ? 'sm:px-5' : 'sm:pl-5']}
					>
						<dd class="text-[clamp(1.1rem,3vw,1.35rem)] leading-tight font-semibold tracking-[-.03em] text-komdigi-blue tabular-nums">
							{metric.value}
						</dd>
						<dt class="text-right text-xs leading-[1.4] text-ink-muted sm:mt-1 sm:text-left">
							{metric.label}
						</dt>
					</div>
				{/each}
			</dl>

			<!-- 05. PRIMARY ACTION -->
			<a
				href={data.action.target.href}
				data-sveltekit-preload-data="hover"
				class="group active-press mt-6 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-komdigi-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-komdigi-navy-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-komdigi-blue sm:w-auto"
			>
				<span>{data.action.label}</span>
				<ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
			</a>
		</div>

		<div class="hidden lg:block" aria-hidden="true"></div>
	</div>
</div>