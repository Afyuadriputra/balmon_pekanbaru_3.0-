<script lang="ts">
	import {
		ArrowRight,
		CircleHelp,
		RadioTower,
		ShieldCheck,
		Waves
	} from '@lucide/svelte';

	import type { QuickAccessData } from '../../data/01-intro';

	let {
		data
	}: {
		data: QuickAccessData;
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
>
	{#each data as item (item.label)}
		{@const Icon = icons[item.icon]}

		<a
			href={item.target.href}
			data-sveltekit-preload-data="hover"
			class="quick-link"
		>
			<!-- Service Icon -->
			<span
				class="quick-icon"
				class:priority={item.priority}
				aria-hidden="true"
			>
				<Icon size={20} strokeWidth={1.7} />
			</span>

			<!-- Service Information -->
			<div class="quick-copy">
				<span class="quick-title">
					{item.label}
				</span>

				<span class="quick-description">
					{item.description}
				</span>
			</div>

			<!-- Navigation Arrow -->
			<span
				class="quick-arrow"
				aria-hidden="true"
			>
				<ArrowRight
					size={16}
					strokeWidth={1.7}
				/>
			</span>
		</a>
	{/each}
</nav>

<style>
	/* 01. Quick Access Grid */

	.quick-access {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));

		width: 100%;

		border-top: 1px solid rgba(255, 255, 255, 0.17);
		border-bottom: 1px solid rgba(255, 255, 255, 0.12);
	}

	/* 02. Service Link */

	.quick-link {
		position: relative;

		display: flex;
		align-items: center;

		min-height: 86px;
		min-width: 0;

		gap: 15px;
		padding: 16px;

		border-right: 1px solid rgba(255, 255, 255, 0.12);

		text-decoration: none;

		transition: background-color 180ms ease;
	}

	.quick-link:last-child {
		border-right: 0;
	}

	.quick-link:hover {
		background-color: rgba(255, 255, 255, 0.055);
	}

	.quick-link:active {
		background-color: rgba(88, 199, 244, 0.1);
	}

	/* 03. Service Icon */

	.quick-icon {
		display: grid;
		flex-shrink: 0;
		place-items: center;

		width: 42px;
		height: 42px;

		border-radius: 12px;

		background-color: rgba(88, 199, 244, 0.08);
		color: #58c7f4;

		transition:
			background-color 180ms ease,
			transform 180ms ease,
			color 180ms ease;
	}

	.quick-link:hover .quick-icon {
		background-color: rgba(88, 199, 244, 0.15);
		color: #8cddff;
		transform: translateY(-2px);
	}

	.quick-icon.priority {
		background-color: rgba(239, 68, 68, 0.15);
		color: #fca5a5;
	}

	.quick-link:hover .quick-icon.priority {
		background-color: rgba(239, 68, 68, 0.23);
		color: #fecaca;
	}

	/* 04. Typography */

	.quick-copy {
		flex: 1;
		min-width: 0;
	}

	.quick-title {
		display: block;

		font-size: 0.84rem;
		font-weight: 650;
		line-height: 1.4;

		color: #ffffff;

		overflow-wrap: anywhere;

		transition: color 180ms ease;
	}

	.quick-link:hover .quick-title {
		color: #8cddff;
	}

	.quick-description {
		display: block;

		margin-top: 5px;

		font-size: 0.72rem;
		line-height: 1.5;

		color: #b9ccdf;
	}

	/* 05. Arrow Microinteraction */

	.quick-arrow {
		display: inline-flex;
		align-items: center;
		justify-content: center;

		flex-shrink: 0;

		color: #58c7f4;

		transition:
			transform 180ms ease,
			color 180ms ease;
	}

	.quick-link:hover .quick-arrow {
		transform: translateX(3px);
		color: #b6ebff;
	}

	/* 06. Keyboard Accessibility */

	.quick-link:focus-visible {
		z-index: 1;

		outline: 2px solid #58c7f4;
		outline-offset: -3px;

		background-color: rgba(88, 199, 244, 0.08);
	}

	/* 07. Tablet Layout */

	@media (max-width: 1100px) {
		.quick-access {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.quick-link {
			border-bottom: 1px solid rgba(255, 255, 255, 0.12);
		}

		.quick-link:nth-child(even) {
			border-right: 0;
		}

		.quick-link:nth-last-child(-n + 2) {
			border-bottom: 0;
		}
	}

	/* 08. Mobile Layout */

	@media (max-width: 480px) {
		.quick-link {
			min-height: 76px;

			padding: 12px 8px;
			gap: 10px;
		}

		.quick-icon {
			width: 34px;
			height: 34px;

			border-radius: 9px;
		}

		.quick-title {
			font-size: 0.78rem;
		}

		.quick-description {
			margin-top: 4px;
			font-size: 0.68rem;
		}

		.quick-arrow {
			display: none;
		}
	}

	/* 09. Reduced Motion Accessibility */

	@media (prefers-reduced-motion: reduce) {
		.quick-link,
		.quick-icon,
		.quick-title,
		.quick-arrow {
			transition: none;
		}

		.quick-link:hover .quick-icon,
		.quick-link:hover .quick-arrow {
			transform: none;
		}
	}
</style>