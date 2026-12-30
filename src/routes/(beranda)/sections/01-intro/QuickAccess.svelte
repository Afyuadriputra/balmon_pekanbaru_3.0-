
<script lang="ts">
	import {
		ArrowRight,
		CircleHelp,
		RadioTower,
		ShieldCheck,
		Waves
	} from '@lucide/svelte';

	import type {
		QuickAccessData
	} from '../../data/01-intro';

	let {
		data,
		light = false
	}: {
		data: QuickAccessData;
		light?: boolean;
	} = $props();

	const icons = {
		waves: Waves,
		'shield-check': ShieldCheck,
		'radio-tower': RadioTower,
		'circle-help': CircleHelp
	} as const;
</script>

<nav
	aria-label="Akses cepat layanan publik"
	class="quick-access"
	class:light
>
	{#each data as item (item.label)}
		{@const Icon = icons[item.icon]}

		<a
			href={item.target.href}
			data-sveltekit-preload-data="hover"
			class="quick-link"
			class:priority={item.priority}
		>
			<!-- Service Icon -->
			<span class="quick-icon" aria-hidden="true">
				<Icon size={20} strokeWidth={1.6} />
			</span>

			<!-- Service Information -->
			<div class="quick-copy">

				<span class="quick-title">
					{item.label}
				</span>

				<span class="quick-description">
					{item.description}
				</span>

				{#if item.priority}
					<span class="priority-label">
						<span
							class="priority-dot"
							aria-hidden="true"
						></span>

						Prioritas
					</span>
				{/if}

			</div>

			<!-- Navigation Arrow -->
			<span class="quick-arrow" aria-hidden="true">
				<ArrowRight
					size={16}
					strokeWidth={1.6}
				/>
			</span>
		</a>
	{/each}
</nav>

<style>
	/* =========================================
	   01. SHARED SERVICE DESIGN TOKENS

	   Dark and light use identical dimensions.
	========================================= */

	.quick-access {
		--service-height: 116px;
		--service-icon-size: 24px;
		--service-padding-x: 16px;
		--service-padding-y: 20px;
		--service-gap: 12px;

		display: grid;

		grid-template-columns:
			repeat(4, minmax(0, 1fr));

		grid-auto-rows: 1fr;

		width: 100%;
		min-width: 0;

		box-sizing: border-box;

		border-top: 1px solid
			var(--dock-border, rgba(255, 255, 255, 0.14));

		border-bottom: 1px solid
			var(--dock-border, rgba(255, 255, 255, 0.14));

		background: var(--dock-surface, transparent);

		font-family: inherit;

		transition:
			background-color 300ms ease,
			border-color 150ms ease;
	}

	/* =========================================
	   02. SERVICE ITEM
	========================================= */

	.quick-link {
		position: relative;

		display: flex;
		align-items: flex-start;

		width: 100%;
		height: 100%;

		min-width: 0;
		min-height: var(--service-height);

		gap: var(--service-gap);

		padding:
			var(--service-padding-y)
			var(--service-padding-x);

		box-sizing: border-box;

		border-right: 1px solid
			var(--dock-border, rgba(255, 255, 255, 0.14));

		text-decoration: none;

		background: transparent;

		transition:
			background-color 180ms ease,
			border-color 180ms ease;
	}

	.quick-link:last-child {
		border-right: 0;
	}

	.quick-link:hover,
	.quick-link:active {
		background: var(
			--dock-hover,
			rgba(255, 255, 255, 0.05)
		);
	}

	/* =========================================
	   03. SERVICE ICON

	   Identical icon sizes in both themes.
	========================================= */

	.quick-icon {
		display: grid;
		flex-shrink: 0;

		place-items: center;

		width: var(--service-icon-size);
		height: var(--service-icon-size);

		border-radius: 6px;

		background: rgba(88, 199, 244, 0.08);

		color: var(--dock-icon, #58c7f4);

		transition:
			background-color 150ms ease,
			color 150ms ease;
	}

	/* Light theme changes appearance only */

	.light .quick-icon {
		background: transparent;
	}

	/* =========================================
	   04. SERVICE CONTENT

	   Uses the project's existing font.
	========================================= */

	.quick-copy {
		display: flex;
		flex: 1;
		flex-direction: column;

		min-width: 0;

		gap: 5px;
	}

	.quick-title {
		display: block;

		font-family: inherit;
		font-size: 0.875rem;
		font-weight: 650;
		line-height: 1.4;

		overflow-wrap: anywhere;

		color: var(--dock-text, #ffffff);

		transition: color 150ms ease;
	}

	.quick-description {
		display: block;

		font-family: inherit;
		font-size: 0.8125rem;
		font-weight: 400;
		line-height: 1.5;

		overflow-wrap: anywhere;

		color: var(--dock-muted, #b9ccdf);

		transition: color 150ms ease;
	}

	/* =========================================
	   05. NAVIGATION ARROW
	========================================= */

	.quick-arrow {
		display: inline-flex;

		flex-shrink: 0;
		align-self: center;

		color: var(--dock-icon, #58c7f4);

		transition:
			transform 150ms ease,
			color 150ms ease;
	}

	.quick-link:hover .quick-arrow {
		transform: translateX(3px);
	}

	/* =========================================
	   06. PRIORITY SERVICE
	========================================= */

	.quick-link.priority .quick-icon {
		color: var(--dock-priority, #fca5a5);

		background: rgba(239, 68, 68, 0.12);
	}

	.quick-link.priority .quick-arrow {
		color: var(--dock-priority, #fca5a5);
	}

	/* Keep identical space in both themes */

	.priority-label {
		display: inline-flex;
		align-items: center;

		gap: 5px;
		margin-top: 3px;

		font-family: inherit;
		font-size: 0.6875rem;
		font-weight: 600;
		line-height: 1.4;

		text-transform: uppercase;

		color: var(--dock-priority, #fca5a5);

		visibility: hidden;
	}

	.priority-dot {
		display: block;
		flex-shrink: 0;

		width: 6px;
		height: 6px;

		border-radius: 50%;

		background: currentColor;
	}

	/* =========================================
	   07. LIGHT THEME — PORCELAIN DOCK

	   No geometry changes.
	========================================= */

	.light .quick-link.priority {
		box-shadow:
			inset 0 2px 0
			var(--dock-priority, #9b0010);

		background: var(
			--dock-priority-bg,
			#fff6f5
		);
	}

	.light .quick-link.priority:hover {
		background: #ffedeb;
	}

	.light .quick-link.priority .quick-icon {
		background: transparent;
	}

	.light .priority-label {
		visibility: visible;
	}

	/* =========================================
	   08. KEYBOARD ACCESSIBILITY
	========================================= */

	.quick-link:focus-visible {
		z-index: 1;

		outline: 2px solid
			var(--hero-focus, #58c7f4);

		outline-offset: -3px;

		background: var(
			--dock-hover,
			rgba(255, 255, 255, 0.05)
		);
	}

	/* =========================================
	   09. TABLET

	   Shared 2x2 grid for both themes.
	========================================= */

	@media (max-width: 1100px) {
		.quick-access {
			--service-height: 104px;

			grid-template-columns:
				repeat(2, minmax(0, 1fr));
		}

		.quick-link {
			border-bottom: 1px solid
				var(--dock-border);
		}

		.quick-link:nth-child(even) {
			border-right: 0;
		}

		.quick-link:nth-last-child(-n + 2) {
			border-bottom: 0;
		}
	}

	/* =========================================
	   10. MOBILE

	   Identical 2x2 geometry.
	========================================= */

	@media (max-width: 640px) {
		.quick-access {
			--service-height: 100px;
			--service-icon-size: 20px;
			--service-padding-x: 16px;
			--service-padding-y: 16px;
			--service-gap: 8px;
		}

		.quick-link {
			display: grid;

			grid-template-columns:
				minmax(0, 1fr) auto;

			grid-template-rows:
				auto 1fr;

			gap: var(--service-gap);
		}

		.quick-icon {
			grid-column: 1;
			grid-row: 1;

			border-radius: 4px;
		}

		.quick-arrow {
			grid-column: 2;
			grid-row: 1;

			align-self: center;
		}

		.quick-copy {
			grid-column: 1 / -1;
			grid-row: 2;

			align-self: end;

			gap: 4px;
		}

		.quick-title {
			font-size: 0.8125rem;
			font-weight: 600;
			line-height: 1.4;
		}

		/* Visually hide descriptions on both themes.
		   Preserve them for screen readers. */

		.quick-description {
			position: absolute;

			width: 1px;
			height: 1px;

			padding: 0;
			margin: -1px;

			overflow: hidden;

			clip: rect(0, 0, 0, 0);
			clip-path: inset(50%);

			white-space: nowrap;
			border: 0;
		}

		.priority-label {
			font-size: 0.625rem;
			margin-top: 2px;
		}
	}

	/* =========================================
	   11. SMALL MOBILE
	========================================= */

	@media (max-width: 360px) {
		.quick-access {
			--service-padding-x: 12px;
			--service-padding-y: 14px;
			--service-gap: 6px;
		}
	}

	/* =========================================
	   12. REDUCED MOTION
	========================================= */

	@media (prefers-reduced-motion: reduce) {
		.quick-access,
		.quick-link,
		.quick-icon,
		.quick-title,
		.quick-description,
		.quick-arrow {
			transition: none;
		}

		.quick-link:hover .quick-arrow {
			transform: none;
		}
	}
</style>
