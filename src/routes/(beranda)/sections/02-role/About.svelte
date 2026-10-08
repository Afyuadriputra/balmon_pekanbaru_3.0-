<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve */
	// 01. DEPENDENCIES & TYPES
	import { ArrowRight } from '@lucide/svelte';
	import type { RoleData } from '../../data/02-role';
	import Eyebrow from './Eyebrow.svelte';

	interface AboutProps {
		data: RoleData['about'];
		visual?: RoleData['functions']['image'];
	}

	// 02. PROPS
	let { data, visual }: AboutProps = $props();
</script>

<div
	class="relative isolate overflow-hidden rounded-[22px] border border-[#E2EAF0] bg-white lg:min-h-[390px] lg:rounded-[26px] xl:min-h-[430px]"
>
	<!-- 03. Desktop editorial background image (lazy loaded below fold) -->
	{#if visual?.source.src}
		<div
			class="pointer-events-none absolute inset-y-0 right-0 hidden w-[63%] lg:block"
			aria-hidden="true"
		>
			<img
				src={visual.source.src}
				alt=""
				loading="lazy"
				decoding="async"
				class="size-full object-cover object-center"
			/>

			<div
				class="absolute inset-0 bg-linear-to-r from-white via-white/95 via-[20%] to-white/5"
			></div>

			<div
				class="absolute inset-0 bg-linear-to-t from-white/40 via-transparent to-transparent"
			></div>
		</div>
	{/if}

	<!-- Golden Ratio 5:8 -->
	<div
		class="relative z-10 grid min-w-0 gap-6 px-0 py-0 sm:px-5 sm:py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:px-9 lg:py-10 xl:px-12 xl:py-12"
	>
		<div class="min-w-0 px-4 pt-6 pb-6 sm:px-0 sm:py-0">
			<Eyebrow text={data.eyebrow} />

			<h2
				id="about-title"
				class="mt-3 max-w-[20ch] text-[clamp(1.95rem,8.4vw,2.65rem)] leading-[1.075] font-bold tracking-[-.052em] text-[#102F46] sm:text-[2.85rem] lg:mt-5 lg:text-[clamp(2.6rem,3.7vw,3.7rem)]"
			>
				{data.title.first}

				<span class="block">
					{data.title.second}
				</span>
			</h2>

			<p
				class="mt-3 max-w-[62ch] text-[13px] leading-[1.68] text-[#526879] sm:text-[14px] lg:mt-4 lg:max-w-[55ch] lg:text-[15px]"
			>
				{data.description}
			</p>

			<!-- Territorial metrics -->
			<div
				class="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-2.5"
				aria-label="Cakupan dan infrastruktur Balmon"
			>
				{#each data.territoryMetrics as metric (metric.label)}
					<div
						class="min-w-0 rounded-xl border border-[#E0EAF2] bg-white/95 px-2.5 py-3 shadow-[0_2px_10px_rgba(16,47,70,0.035)] sm:px-3"
					>
						<p
							class="text-[clamp(.88rem,3.4vw,1.1rem)] leading-tight font-bold tracking-[-.035em] text-[#006FB4] tabular-nums"
						>
							{metric.value}
						</p>

						<p class="mt-1 text-[11px] leading-[1.35] text-[#536779] sm:text-xs">
							{metric.label}
						</p>
					</div>
				{/each}
			</div>

			<!-- Primary CTA -->
			<a
				href={data.action.target.href}
				class="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#006FB4] px-5 py-3 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#005B95] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#006FB4] sm:w-auto lg:mt-5"
			>
				{data.action.label}

				<ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
			</a>
		</div>

		<div class="hidden lg:block" aria-hidden="true"></div>
	</div>
</div>
