<script lang="ts">
	import { ArrowRight, ArrowUpRight, ImageOff, Play, TriangleAlert } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type {
		HeroBentoArticleSlot,
		HeroBentoData,
		HeroBentoLeadersSlot,
		HeroBentoVideoSlot
	} from '../../data/01-intro';

	let { data }: { data: HeroBentoData } = $props();
	let failedImages = $state<Record<string, boolean>>({});

	function markFailed(src: string) {
		if (!failedImages[src]) {
			failedImages[src] = true;
		}
	}

	const focusClass =
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58C7F4]';
</script>

{#snippet imageFallback(label: string)}
	<div class="grid size-full place-items-center bg-[#042342] p-3 text-center text-white/65">
		<div class="flex flex-col items-center gap-1.5">
			<ImageOff size={20} strokeWidth={1.6} aria-hidden="true" />
			<span class="line-clamp-1 text-xs">{label}</span>
		</div>
	</div>
{/snippet}

{#snippet leadCard(item: HeroBentoArticleSlot)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class={[
			'group relative isolate flex aspect-[16/9] min-h-[190px] min-w-0 cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-white/14 bg-[#042342] transition-colors duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-white/30 motion-reduce:transition-none sm:aspect-[21/9] lg:row-span-2 lg:aspect-auto lg:h-full lg:min-h-[300px]',
			focusClass
		]}
	>
		{#if !failedImages[item.image.source.src] && item.image.source.src}
			<img
				src={item.image.source.src}
				alt={item.image.alt}
				width={item.image.width ?? 1200}
				height={item.image.height ?? 675}
				loading="lazy"
				decoding="async"
				onerror={() => markFailed(item.image.source.src)}
				class={[
					'absolute inset-0 size-full object-cover transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none',
					item.focalPoint === 'top' ? 'object-[50%_20%]' : 'object-center'
				]}
			/>
		{:else}
			<div class="absolute inset-0">{@render imageFallback(item.eyebrow)}</div>
		{/if}

		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,46,0.08)_0%,rgba(4,24,46,0.52)_55%,rgba(3,20,38,0.95)_100%)]"
		></div>

		<div class="relative z-10 flex items-end justify-between gap-4 p-4 sm:p-5 xl:p-6">
			<div class="min-w-0">
				<p class="line-clamp-1 text-xs font-bold tracking-[.12em] text-[#58C7F4] uppercase">
					{item.eyebrow}
				</p>

				<h3
					class="mt-1.5 line-clamp-2 max-w-[30ch] text-base leading-[1.2] font-semibold tracking-[-.025em] text-white sm:text-xl xl:text-[1.6rem]"
				>
					{item.title}
				</h3>

				{#if item.meta}
					<p class="mt-1.5 line-clamp-1 text-xs font-medium text-white/80">
						{item.meta}
					</p>
				{/if}
			</div>

			<span
				aria-hidden="true"
				class="grid size-9 shrink-0 place-items-center rounded-lg border border-white/25 bg-white/10 text-white transition-[background-color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:bg-white/20 motion-reduce:transition-none sm:size-10"
			>
				<ArrowRight size={16} strokeWidth={1.8} />
			</span>
		</div>
	</a>
{/snippet}

{#snippet compactMediaCard(item: HeroBentoArticleSlot, mobileRail: boolean)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class={[
			'group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/14 bg-navy-deep transition-colors duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-white/30 motion-reduce:transition-none',
			focusClass
		]}
	>
		<div
			class={[
				'relative w-full overflow-hidden bg-[#042342]',
				mobileRail ? 'h-[104px] shrink-0 sm:h-[116px]' : 'min-h-0 flex-1'
			]}
		>
			{#if !failedImages[item.image.source.src] && item.image.source.src}
				<img
					src={item.image.source.src}
					alt={item.image.alt}
					width={item.image.width ?? 640}
					height={item.image.height ?? 360}
					loading="lazy"
					decoding="async"
					onerror={() => markFailed(item.image.source.src)}
					class={[
						'size-full object-cover transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none',
						item.focalPoint === 'top' ? 'object-[50%_20%]' : 'object-center'
					]}
				/>
			{:else}
				{@render imageFallback(item.eyebrow)}
			{/if}
		</div>

		<div class="flex shrink-0 items-center justify-between gap-2.5 px-3.5 py-3 xl:px-4">
			<div class="min-w-0">
				<p class="line-clamp-1 text-xs font-semibold text-[#6DD2FA]">
					{item.eyebrow}
				</p>
				<h3 class="mt-0.5 line-clamp-2 text-xs leading-[1.3] font-semibold text-white xl:text-sm">
					{item.title}
				</h3>
			</div>

			<ArrowRight
				size={15}
				strokeWidth={1.8}
				aria-hidden="true"
				class="shrink-0 text-white/70 transition-[color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none"
			/>
		</div>
	</a>
{/snippet}

{#snippet leadersCard(item: HeroBentoLeadersSlot, mobileRail: boolean)}
	<a
		href={item.target.href}
		data-sveltekit-preload-data="hover"
		class={[
			'group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/14 bg-navy-deep transition-colors duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-white/30 motion-reduce:transition-none',
			focusClass
		]}
	>
		<div
			class={[
				'grid min-w-0 grid-cols-4 gap-1.5 bg-[#042342] p-2.5',
				mobileRail ? 'h-[104px] shrink-0 sm:h-[116px]' : 'min-h-0 flex-1'
			]}
		>
			{#each item.leaders as leader (leader.id)}
				<div
					class="relative min-h-0 overflow-hidden rounded-md bg-komdigi-navy-mid ring-1 ring-white/10"
				>
					{#if !failedImages[leader.photoUrl]}
						<img
							src={leader.photoUrl}
							alt={leader.photoAlt}
							width="240"
							height="320"
							loading="lazy"
							decoding="async"
							onerror={() => markFailed(leader.photoUrl)}
							class="size-full object-cover object-[50%_18%] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
						/>
					{:else}
						<div class="grid size-full place-items-center text-xs font-bold text-white/90">
							{leader.initials}
						</div>
					{/if}
				</div>
			{/each}
		</div>

		<div class="flex shrink-0 items-center justify-between gap-2.5 px-3.5 py-3 xl:px-4">
			<div class="min-w-0">
				<p class="line-clamp-1 text-xs font-semibold text-[#6DD2FA]">
					{item.eyebrow}
				</p>
				<h3 class="mt-0.5 line-clamp-1 text-xs leading-[1.3] font-semibold text-white xl:text-sm">
					{item.title}
				</h3>
				<p class="mt-0.5 line-clamp-1 text-xs text-white/75">
					{item.meta}
				</p>
			</div>

			<ArrowRight
				size={15}
				strokeWidth={1.8}
				aria-hidden="true"
				class="shrink-0 text-white/70 transition-[color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none"
			/>
		</div>
	</a>
{/snippet}

{#snippet sideFeatureVideoCard(item: HeroBentoVideoSlot, mobileRail: boolean)}
	<a
		href={item.target.href}
		target="_blank"
		rel="noopener noreferrer"
		aria-label={`${item.ariaLabel} (buka di tab baru)`}
		class={[
			'group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/14 bg-navy-deep transition-colors duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:border-white/30 motion-reduce:transition-none',
			focusClass
		]}
	>
		<div
			class={[
				'relative w-full shrink-0 overflow-hidden bg-[#042342]',
				mobileRail ? 'h-[104px] sm:h-[116px]' : 'h-[58%] min-h-[160px]'
			]}
		>
			{#if !failedImages[item.thumbnail.source.src] && item.thumbnail.source.src}
				<img
					src={item.thumbnail.source.src}
					alt={item.thumbnail.alt}
					width="480"
					height="360"
					loading="lazy"
					decoding="async"
					onerror={() => markFailed(item.thumbnail.source.src)}
					class="size-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
				/>
			{:else}
				{@render imageFallback(item.eyebrow)}
			{/if}

			<div aria-hidden="true" class="absolute inset-0 bg-[#041B33]/35"></div>

			<span
				aria-hidden="true"
				class="absolute inset-0 m-auto grid place-items-center rounded-full border border-white/40 bg-white text-komdigi-navy-mid transition-transform duration-200 motion-safe:group-hover:scale-[1.05] motion-reduce:transition-none {mobileRail
					? 'size-9'
					: 'size-12'}"
			>
				<Play size={mobileRail ? 14 : 18} fill="currentColor" class="ml-0.5" />
			</span>
		</div>

		<div
			class={[
				'flex min-w-0 flex-1 flex-col justify-between gap-2',
				mobileRail ? 'px-3.5 py-3' : 'p-4 xl:p-5'
			]}
		>
			<div class="min-w-0">
				<p
					class={[
						'line-clamp-1 font-semibold text-[#6DD2FA]',
						mobileRail ? 'text-xs' : 'text-xs font-bold tracking-[.12em] uppercase'
					]}
				>
					{item.eyebrow}
				</p>
				<h3
					class={[
						'mt-1 font-semibold text-white',
						mobileRail
							? 'line-clamp-2 text-xs leading-[1.3]'
							: 'line-clamp-3 text-base leading-[1.28] tracking-[-.02em] xl:text-lg'
					]}
				>
					{item.title}
				</h3>
			</div>

			<div class="flex items-center justify-between gap-2 text-xs text-white/80">
				<span class="truncate">{item.meta}</span>
				<ArrowUpRight
					size={15}
					strokeWidth={1.8}
					aria-hidden="true"
					class="shrink-0 text-white/70 transition-[color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white motion-reduce:transition-none"
				/>
			</div>
		</div>
	</a>
{/snippet}

<div class="flex min-h-0 flex-1 flex-col justify-between gap-3.5 py-2 sm:gap-4 xl:gap-5">
	<!-- Split editorial header -->
	<div class="grid shrink-0 gap-3 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-end lg:gap-8">
		<div class="min-w-0">
			<div class="flex items-center gap-2.5">
				<span class="h-px w-5 shrink-0 bg-[#D8AA43]" aria-hidden="true"></span>
				<p class="text-xs font-bold tracking-[.16em] text-white/85 uppercase">
					{data.eyebrow}
				</p>
			</div>

			<h2
				class="mt-2 max-w-[20ch] text-[clamp(1.65rem,6.5vw,2.35rem)] leading-[1.02] font-semibold tracking-[-.04em] text-white sm:text-[clamp(2rem,4vw,2.75rem)] xl:text-[clamp(2.25rem,3vw,3.15rem)]"
			>
				{data.title.first}
				<span class="block text-[#58C7F4]">{data.title.second}</span>
			</h2>
		</div>

		<div class="min-w-0 lg:max-w-[490px] lg:justify-self-end">
			<p class="line-clamp-2 text-xs leading-[1.55] font-medium text-white/85 sm:text-sm">
				{data.description}
			</p>

			<div class="mt-3 flex flex-wrap gap-2.5">
				{#each data.actions as action (action.label)}
					{#if action.kind === 'primary'}
						<Button
							href={action.target.href}
							size="lg"
							data-sveltekit-preload-data="hover"
							class="group h-11 cursor-pointer rounded-lg bg-white px-5 text-xs font-semibold tracking-normal text-komdigi-navy-mid normal-case shadow-none hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-white/80 sm:text-sm"
						>
							{action.label}
							<ArrowRight
								size={15}
								strokeWidth={1.8}
								aria-hidden="true"
								class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
							/>
						</Button>
					{:else}
						<Button
							href={action.target.href}
							variant="outline"
							size="lg"
							data-sveltekit-preload-data="hover"
							class="h-11 cursor-pointer rounded-lg border-white/28 bg-white/[0.06] px-4 text-xs font-semibold tracking-normal text-white normal-case shadow-none hover:border-white/50 hover:bg-white/[0.12] hover:text-white focus-visible:ring-2 focus-visible:ring-[#58C7F4] sm:px-5 sm:text-sm"
						>
							<span
								aria-hidden="true"
								class="grid size-5 shrink-0 place-items-center rounded-full bg-alert-red text-white"
							>
								<TriangleAlert size={11} strokeWidth={2.2} />
							</span>
							{action.label}
						</Button>
					{/if}
				{/each}
			</div>
		</div>
	</div>

	<!-- Desktop Bento Grid (3 asymmetric columns) -->
	<div
		class="hidden min-h-0 flex-1 gap-3 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-4 2xl:max-h-[540px]"
	>
		{@render leadCard(data.slots.lead)}

		<div class="col-start-2 row-start-1 min-h-0 min-w-0">
			{@render compactMediaCard(data.slots.compactTop, false)}
		</div>

		<div class="col-start-2 row-start-2 min-h-0 min-w-0">
			{#if data.slots.compactBottom.variant === 'leaders'}
				{@render leadersCard(data.slots.compactBottom, false)}
			{:else}
				{@render compactMediaCard(data.slots.compactBottom, false)}
			{/if}
		</div>

		<div class="col-start-3 row-span-2 min-h-0 min-w-0">
			{#if data.slots.sideFeature.variant === 'video'}
				{@render sideFeatureVideoCard(data.slots.sideFeature, false)}
			{:else}
				{@render compactMediaCard(data.slots.sideFeature, false)}
			{/if}
		</div>
	</div>

	<!-- Mobile & Tablet: Lead card + horizontal snap rail -->
	<div class="flex min-w-0 flex-col gap-3 lg:hidden">
		{@render leadCard(data.slots.lead)}

		<div
			class="bento-rail flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible"
			aria-label="Sorotan kegiatan, organisasi, dan publikasi"
		>
			<div class="w-[78%] max-w-[272px] shrink-0 snap-start sm:w-auto sm:max-w-none">
				{@render compactMediaCard(data.slots.compactTop, true)}
			</div>

			<div class="w-[78%] max-w-[272px] shrink-0 snap-start sm:w-auto sm:max-w-none">
				{#if data.slots.compactBottom.variant === 'leaders'}
					{@render leadersCard(data.slots.compactBottom, true)}
				{:else}
					{@render compactMediaCard(data.slots.compactBottom, true)}
				{/if}
			</div>

			<div class="w-[78%] max-w-[272px] shrink-0 snap-start sm:w-auto sm:max-w-none">
				{#if data.slots.sideFeature.variant === 'video'}
					{@render sideFeatureVideoCard(data.slots.sideFeature, true)}
				{:else}
					{@render compactMediaCard(data.slots.sideFeature, true)}
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	.bento-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.bento-rail::-webkit-scrollbar {
		display: none;
	}
</style>