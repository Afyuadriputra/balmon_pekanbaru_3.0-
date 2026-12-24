<script lang="ts">
	import { Pause, Play } from '@lucide/svelte';
	import { HERO_SLIDE_LABELS } from './hero-carousel.svelte';

	let {
		activeIndex,
		isAutoPlayAllowed,
		isUserPaused,
		isPaused,
		cycleKey,
		intervalMs,
		announcement,
		onSelect,
		onTogglePause,
		onCycleComplete
	}: {
		activeIndex: number;
		isAutoPlayAllowed: boolean;
		isUserPaused: boolean;
		isPaused: boolean;
		cycleKey: number;
		intervalMs: number;
		announcement: string;
		onSelect: (index: number) => void;
		onTogglePause: () => void;
		onCycleComplete: () => void;
	} = $props();

	let tabRefs = $state<Array<HTMLButtonElement | null>>([null, null]);

	function handleKeydown(event: KeyboardEvent, currentIndex: number) {
		const total = HERO_SLIDE_LABELS.length;
		let targetIndex: number | null = null;

		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
			targetIndex = (currentIndex + 1) % total;
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
			targetIndex = (currentIndex - 1 + total) % total;
		} else if (event.key === 'Home') {
			targetIndex = 0;
		} else if (event.key === 'End') {
			targetIndex = total - 1;
		}

		if (targetIndex === null) return;
		event.preventDefault();
		onSelect(targetIndex);
		tabRefs[targetIndex]?.focus();
	}
</script>

<div class="flex items-center justify-between gap-3">
	<div
		role="tablist"
		aria-label="Pilih tampilan sorotan hero"
		class="flex min-w-0 items-center gap-2 sm:gap-3"
	>
		{#each HERO_SLIDE_LABELS as slide, index (slide.index)}
			{@const isActive = activeIndex === index}
			{@const animateBar = isActive && isAutoPlayAllowed && !isUserPaused}

			<button
				bind:this={tabRefs[index]}
				id={`hero-tab-${index}`}
				type="button"
				role="tab"
				aria-selected={isActive}
				aria-controls={`hero-slide-${index}`}
				tabindex={isActive ? 0 : -1}
				onclick={() => onSelect(index)}
				onkeydown={(event) => handleKeydown(event, index)}
				class={[
					'group flex min-h-11 min-w-[92px] cursor-pointer flex-col justify-center gap-1.5 rounded-lg px-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58C7F4] sm:min-w-[118px]',
					isActive ? 'text-white' : 'text-white/75 hover:text-white'
				]}
			>
				<span class="flex items-baseline gap-1.5 text-xs font-semibold sm:text-sm">
					<span
						class={[
							'font-bold tabular-nums',
							isActive ? 'text-[#58C7F4]' : 'text-white/65 group-hover:text-white/85'
						]}
					>
						{slide.index}
					</span>
					<span>{slide.label}</span>
				</span>

				<span class="block h-[2px] w-full overflow-hidden rounded-full bg-white/20">
					{#if animateBar}
						{#key cycleKey}
							<span
								class="hero-progress-active block size-full origin-left bg-[#58C7F4]"
								style:animation-duration={`${intervalMs}ms`}
								style:animation-play-state={isPaused ? 'paused' : 'running'}
								onanimationend={onCycleComplete}
							></span>
						{/key}
					{:else if isActive}
						<span class="block size-full bg-[#58C7F4]"></span>
					{/if}
				</span>
			</button>
		{/each}
	</div>

	{#if isAutoPlayAllowed}
		<button
			type="button"
			onclick={onTogglePause}
			aria-pressed={isUserPaused}
			aria-label={isUserPaused
				? 'Lanjutkan rotasi otomatis slide hero'
				: 'Jeda rotasi otomatis slide hero'}
			class="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-hero-quick-bg/90 px-3 text-xs font-semibold text-white/95 transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58C7F4]"
		>
			<span
				aria-hidden="true"
				class={['size-1.5 rounded-full', isPaused ? 'bg-[#D8AA43]' : 'bg-[#58C7F4]']}
			></span>
			{#if isUserPaused}
				<Play size={13} strokeWidth={2} aria-hidden="true" />
				<span class="hidden sm:inline">Putar</span>
			{:else}
				<Pause size={13} strokeWidth={2} aria-hidden="true" />
				<span class="hidden sm:inline">Jeda</span>
			{/if}
		</button>
	{:else}
		<p class="shrink-0 text-xs font-medium text-white/75">Navigasi manual</p>
	{/if}

	<span class="sr-only" aria-live="polite">{announcement}</span>
</div>

<style>
	.hero-progress-active {
		animation-name: hero-progress;
		animation-timing-function: linear;
		animation-fill-mode: forwards;
		will-change: transform;
	}

	@keyframes hero-progress {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-progress-active {
			animation: none;
			transform: scaleX(1);
		}
	}
</style>