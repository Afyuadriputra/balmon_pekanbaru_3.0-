<script lang="ts">
	import { Pause, Play } from '@lucide/svelte';

	import { HERO_SLIDE_LABELS } from './hero-carousel.svelte';

	let {
		activeIndex,
		progress,
		isAutoPlayAllowed,
		isUserPaused,
		isPaused,
		announcement,
		onSelect,
		onTogglePause
	}: {
		activeIndex: number;
		progress: number;
		isAutoPlayAllowed: boolean;
		isUserPaused: boolean;
		isPaused: boolean;
		announcement: string;

		onSelect: (index: number) => void;
		onTogglePause: () => void;
	} = $props();

	let tabRefs = $state<Array<HTMLButtonElement | null>>([]);

	const progressValue = $derived(
		!isAutoPlayAllowed || isUserPaused ? 100 : Math.max(0, Math.min(progress, 100))
	);

	function handleKeydown(event: KeyboardEvent, index: number) {
		const total = HERO_SLIDE_LABELS.length;

		let nextIndex: number;

		switch (event.key) {
			case 'ArrowRight':
			case 'ArrowDown':
				nextIndex = (index + 1) % total;
				break;

			case 'ArrowLeft':
			case 'ArrowUp':
				nextIndex = (index - 1 + total) % total;
				break;

			case 'Home':
				nextIndex = 0;
				break;

			case 'End':
				nextIndex = total - 1;
				break;

			default:
				return;
		}

		event.preventDefault();

		onSelect(nextIndex);
		tabRefs[nextIndex]?.focus();
	}
</script>

<div class="controls-bar">
	<div role="tablist" aria-label="Pilih tampilan hero" class="slide-tabs">
		{#each HERO_SLIDE_LABELS as slide, index (slide.index)}
			<button
				bind:this={tabRefs[index]}
				id={`hero-tab-${index}`}
				type="button"
				role="tab"
				aria-selected={activeIndex === index}
				aria-controls={`hero-slide-${index}`}
				tabindex={activeIndex === index ? 0 : -1}
				class="slide-tab"
				class:active={activeIndex === index}
				onclick={() => onSelect(index)}
				onkeydown={(event) => handleKeydown(event, index)}
			>
				<span class="tab-label">
					{#if activeIndex === index}
						<span class="active-dot" aria-hidden="true"></span>
					{/if}

					<span class="tab-number">
						{slide.index}
					</span>

					<span>{slide.label}</span>
				</span>

				{#if activeIndex === index}
					<span class="progress-track" aria-hidden="true">
						<span class="progress-value" style:width={`${progressValue}%`}></span>
					</span>
				{/if}
			</button>
		{/each}
	</div>

	{#if isAutoPlayAllowed}
		<span class="control-divider" aria-hidden="true"></span>

		<button
			type="button"
			class="playback-button"
			class:paused={isPaused}
			aria-label={isUserPaused ? 'Aktifkan rotasi otomatis' : 'Jeda rotasi otomatis'}
			title={isUserPaused
				? 'Putar'
				: isPaused
					? 'Rotasi dijeda sementara — klik untuk menjeda manual'
					: 'Jeda'}
			onclick={onTogglePause}
		>
			{#if isUserPaused}
				<Play size={17} strokeWidth={1.7} aria-hidden="true" />
			{:else}
				<Pause size={17} strokeWidth={1.7} aria-hidden="true" />
			{/if}
		</button>
	{/if}

	<span class="sr-only" aria-live="polite">
		{announcement}
	</span>
</div>

<style>
	/* Adaptive carousel control surface */

	.controls-bar {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;

		width: fit-content;
		max-width: 100%;

		gap: 8px;
		padding: 4px;

		border: 1px solid var(--hero-border);
		border-radius: 9999px;

		background: var(--control-surface);
		backdrop-filter: blur(12px);
	}

	.slide-tabs {
		display: flex;
		align-items: center;

		min-width: 0;
		gap: 4px;
	}

	.slide-tab {
		position: relative;

		display: flex;
		align-items: center;
		justify-content: center;

		min-width: 0;
		min-height: 48px;
		padding: 10px 24px;

		border-radius: 9999px;

		color: var(--control-muted);
		cursor: pointer;

		transition:
			background-color 150ms ease,
			color 150ms ease;
	}

	.slide-tab:hover {
		background: var(--control-hover);
		color: var(--control-text);
	}

	.slide-tab.active {
		background: var(--control-active);
		color: var(--control-text);
	}

	.tab-label {
		display: inline-flex;
		align-items: center;
		justify-content: center;

		gap: 6px;

		font-family: inherit;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.025em;

		text-transform: uppercase;
		white-space: nowrap;
	}

	.tab-number {
		font-variant-numeric: tabular-nums;
	}

	.active-dot {
		flex-shrink: 0;

		width: 6px;
		height: 6px;

		border-radius: 50%;
		background: var(--hero-accent);
	}

	.progress-track {
		position: absolute;

		inset-inline: 18px;
		bottom: 5px;

		height: 3px;
		overflow: hidden;

		border-radius: 9999px;
	}

	.progress-value {
		display: block;
		height: 100%;

		background: var(--control-progress);
		border-radius: 9999px;

		transition: width 100ms linear;
	}

	.control-divider {
		flex-shrink: 0;

		width: 1px;
		height: 24px;

		background: var(--hero-border);
	}

	.playback-button {
		display: grid;
		flex-shrink: 0;
		place-items: center;

		width: 44px;
		height: 44px;

		border-radius: 50%;

		background: transparent;
		color: var(--control-text);
		cursor: pointer;

		transition: background-color 150ms ease;
	}

	.playback-button:hover {
		background: var(--control-hover);
	}

	.playback-button.paused {
		opacity: 0.85;
	}

	button:focus-visible {
		outline: 2px solid var(--hero-focus);
		outline-offset: 2px;
	}

	@media (max-width: 640px) {
		.controls-bar {
			width: 100%;
			gap: 4px;
		}

		.slide-tabs {
			flex: 1;
		}

		.slide-tab {
			flex: 1;
			min-height: 44px;
			padding-inline: 10px;
		}

		.tab-label {
			font-size: 0.6875rem;
			gap: 5px;
		}

		.progress-track {
			inset-inline: 14px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.slide-tab,
		.playback-button,
		.progress-value {
			transition: none;
		}
	}
</style>
