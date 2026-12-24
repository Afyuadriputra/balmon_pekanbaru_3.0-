<script lang="ts">
	import { Pause, Play } from '@lucide/svelte';

	import {
		HERO_SLIDE_LABELS
	} from './hero-carousel.svelte';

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

	function handleKeydown(
		event: KeyboardEvent,
		index: number
	) {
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

<div class="hero-controls">

	<div
		role="tablist"
		aria-label="Pilih tampilan hero"
		class="slide-tabs"
	>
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
					<span class="tab-number">
						{slide.index}
					</span>

					{slide.label}
				</span>

				<span class="progress-track" aria-hidden="true">
					{#if activeIndex === index}
						<span
							class="progress-value"
							style:width={`${isUserPaused ||
							!isAutoPlayAllowed
								? 100
								: Math.max(0, Math.min(progress, 100))}%`}
						></span>
					{/if}
				</span>
			</button>
		{/each}
	</div>

	{#if isAutoPlayAllowed}
		<button
			type="button"
			class="playback-button"
			aria-label={isUserPaused
				? 'Aktifkan rotasi otomatis'
				: 'Jeda rotasi otomatis'}
			onclick={onTogglePause}
		>
			<span
				class="status-indicator"
				class:paused={isPaused}
				aria-hidden="true"
			></span>

			{#if isUserPaused}
				<Play size={15} aria-hidden="true" />
				<span>Putar</span>
			{:else}
				<Pause size={15} aria-hidden="true" />
				<span>Jeda</span>
			{/if}
		</button>
	{:else}
		<span class="manual-status">
			Navigasi manual
		</span>
	{/if}

	<span class="sr-only" aria-live="polite">
		{announcement}
	</span>
</div>

<style>
	.hero-controls {
		display: flex;
		align-items: center;
		justify-content: space-between;

		gap: 16px;
	}

	.slide-tabs {
		display: flex;
		gap: 18px;
	}

	.slide-tab {
		display: flex;
		flex-direction: column;
		justify-content: center;

		min-width: 96px;
		min-height: 48px;

		gap: 10px;

		cursor: pointer;

		color: #b9ccdf;
		text-align: left;
	}

	.tab-label {
		display: flex;
		align-items: center;
		gap: 8px;

		font-size: 0.85rem;
		font-weight: 600;
	}

	.tab-number {
		font-variant-numeric: tabular-nums;
		font-weight: 700;
	}

	.slide-tab.active {
		color: #fff;
	}

	.active .tab-number {
		color: #58c7f4;
	}

	.progress-track {
		position: relative;

		display: block;
		width: 100%;
		height: 2px;

		overflow: hidden;

		background: rgba(255, 255, 255, 0.18);
	}

	.active .progress-track {
		background: rgba(88, 199, 244, 0.35);
	}

	.progress-value {
		display: block;
		height: 100%;

		background: #58c7f4;

		transition: width 100ms linear;
	}

	.playback-button {
		display: inline-flex;
		align-items: center;

		min-height: 44px;
		padding: 10px 14px;

		gap: 8px;

		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 9px;

		font-size: 0.8rem;
		font-weight: 600;

		background: rgba(255, 255, 255, 0.05);
		color: #fff;

		cursor: pointer;
	}

	.playback-button:hover {
		border-color: #58c7f4;
		background: rgba(255, 255, 255, 0.09);
	}

	.status-indicator {
		width: 6px;
		height: 6px;

		border-radius: 50%;
		background: #58c7f4;
	}

	.status-indicator.paused {
		background: #d8aa43;
	}

	.manual-status {
		font-size: 0.75rem;
		color: #b9ccdf;
	}

	button:focus-visible {
		outline: 2px solid #58c7f4;
		outline-offset: 3px;
	}

	@media (max-width: 400px) {
		.slide-tabs {
			gap: 12px;
		}

		.slide-tab {
			min-width: 78px;
		}

		.playback-button {
			padding: 10px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.progress-value {
			transition: none;
		}
	}
</style>