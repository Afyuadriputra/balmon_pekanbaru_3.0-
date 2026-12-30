# BALMON PEKANBARU
## Adaptive Navbar - Project Context

Generated: 2026-12-30 14:10:33

## package.json

Lines: 73 | Size: 2.1 KB

```json
{
	"name": "balmon-pekanbaru",
	"private": true,
	"version": "0.0.1",
	"type": "module",
	"scripts": {
		"dev": "vite dev",
		"build": "node scripts/contracts/generate-validators.js --check && node scripts/data/validate.js --schema-only && vite build",
		"preview": "vite preview",
		"prepare": "svelte-kit sync || echo ''",
		"check": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json",
		"check:watch": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json --watch",
		"lint": "prettier --check . && eslint .",
		"format": "prettier --write .",
		"test:unit": "vitest",
		"test": "npm run test:unit -- --run && npm run test:e2e",
		"test:e2e": "playwright install && playwright test"
	},
	"devDependencies": {
		"@eslint/js": "latest",
		"@fontsource-variable/noto-sans": "^5.3.0",
		"@internationalized/date": "^3.12.4",
		"@lhci/cli": "^0.15.1",
		"@playwright/test": "^1.60.0",
		"@sveltejs/adapter-auto": "^7.0.1",
		"@sveltejs/kit": "^2.70.4",
		"@sveltejs/vite-plugin-svelte": "^7.1.2",
		"@tailwindcss/vite": "^4.3.0",
		"@types/d3-geo": "^3.1.1",
		"@types/geojson": "^7946.0.16",
		"@types/node": "^22",
		"@vitest/browser-playwright": "^4.1.8",
		"cn": "^0.4.0",
		"eslint": "^10.4.1",
		"eslint-config-prettier": "^10.1.8",
		"eslint-plugin-svelte": "^3.19.0",
		"globals": "^17.6.0",
		"lighthouse": "^13.5.0",
		"playwright": "^1.60.0",
		"prettier": "^3.8.3",
		"prettier-plugin-svelte": "^4.1.0",
		"prettier-plugin-tailwindcss": "^0.8.0",
		"rollup-plugin-visualizer": "^7.1.1",
		"shadcn-svelte": "^1.7.0",
		"sharp": "^0.35.5",
		"svelte": "^5.56.1",
		"svelte-check": "^4.6.0",
		"tailwind-variants": "^3.3.1",
		"tailwindcss": "^4.3.0",
		"tw-animate-css": "^1.4.0",
		"typescript": "^6.0.3",
		"typescript-eslint": "^8.60.1",
		"vite": "^8.3.3",
		"vitest": "^4.1.8",
		"vitest-browser-svelte": "^2.1.1"
	},
	"pnpm": {
		"overrides": {
			"source-map-js": ">=1.2.2",
			"fast-uri": ">=3.1.9"
		}
	},
	"dependencies": {
		"@lucide/svelte": "^1.52.0",
		"ajv": "8.20.0",
		"ajv-formats": "3.0.1",
		"bits-ui": "^2.19.2",
		"d3-geo": "^3.1.1",
		"gsap": "^3.15.0",
		"lenis": "^1.3.26",
		"motion": "^13.4.6"
	}
}

```

---

## src/app.css

Lines: 326 | Size: 9.86 KB

```css
@import 'tailwindcss';
@import 'shadcn-svelte/tailwind.css';

@custom-variant dark (&:is(.dark *));

html {
	font-size: calc(100% * var(--reading-scale, 1));
	font-family: var(--font-primary);
	font-synthesis: none;
	text-rendering: optimizeLegibility;
	scroll-padding-top: 5.5rem;
}

@media (min-width: 1280px) {
	html {
		scroll-padding-top: 6rem;
	}
}

body {
	font-family: inherit;
}

:root {
	--reading-scale: 1;
	--font-primary: 'Noto Sans Variable', ui-sans-serif, system-ui, sans-serif;
	--background: oklch(1 0 0);
	--foreground: oklch(0.147 0.004 49.3);
	--card: oklch(1 0 0);
	--card-foreground: oklch(0.147 0.004 49.3);
	--popover: oklch(1 0 0);
	--popover-foreground: oklch(0.147 0.004 49.3);
	--primary: oklch(0.214 0.009 43.1);
	--primary-foreground: oklch(0.986 0.002 67.8);
	--secondary: oklch(0.96 0.002 17.2);
	--secondary-foreground: oklch(0.214 0.009 43.1);
	--muted: oklch(0.96 0.002 17.2);
	--muted-foreground: oklch(0.547 0.021 43.1);
	--accent: oklch(0.96 0.002 17.2);
	--accent-foreground: oklch(0.214 0.009 43.1);
	--destructive: oklch(0.577 0.245 27.325);
	--border: oklch(0.922 0.005 34.3);
	--input: oklch(0.922 0.005 34.3);
	--ring: oklch(0.714 0.014 41.2);
	--chart-1: oklch(0.87 0 0);
	--chart-2: oklch(0.556 0 0);
	--chart-3: oklch(0.439 0 0);
	--chart-4: oklch(0.371 0 0);
	--chart-5: oklch(0.269 0 0);
	--radius: 0.5rem; /* 8px default button & input radius */
	--sidebar: oklch(0.986 0.002 67.8);
	--sidebar-foreground: oklch(0.147 0.004 49.3);
	--sidebar-primary: oklch(0.214 0.009 43.1);
	--sidebar-primary-foreground: oklch(0.986 0.002 67.8);
	--sidebar-accent: oklch(0.96 0.002 17.2);
	--sidebar-accent-foreground: oklch(0.214 0.009 43.1);
	--sidebar-border: oklch(0.922 0.005 34.3);
	--sidebar-ring: oklch(0.714 0.014 41.2);

	/* Institutional Design System Tokens */
	--color-primary-navy: #102f46;
	--color-navy-deep: #07345c;
	--color-komdigi-navy-mid: #123f69;
	--color-komdigi-royal: #174f82;
	--color-komdigi-blue: #006fb4;
	--color-komdigi-link: #1761a0;
	--color-bright-cyan: #01afee;
	--color-institutional-gold: #c7942f;
	--color-alert-red: #9b0010;
	--color-section-bg: #f8fbfd;
	--color-surface-muted: #f7fafc;
	--color-surface-soft: #eaf3fa;
	--color-border-subtle: #dce7ee;
	--color-muted-text: #526977;

	/* Semantic Ink, Surface & Ergonomic Tokens (UX-M2) */
	--color-ink-primary: #102f46;
	--color-ink-secondary: #17344a;
	--color-ink-body: #415763;
	--color-ink-muted: #526977;
	--color-hero-bg: #052f5a;
	--color-hero-quick-bg: #052d52;
	--color-border-light: #e3ebf0;
	--color-surface-ice: #edf4f8;
	--color-surface-gold-soft: #faf5eb;
	--color-gold-accessible: #936611;
	--size-touch-min: 2.75rem; /* 44px ergonomic touch target */

	/* Motion Tokens: Apple × Swiss Precision */
	--duration-instant: 100ms;
	--duration-fast: 160ms;
	--duration-base: 220ms;
	--duration-route: 180ms;
	--duration-smooth: 400ms;

	--ease-standard: cubic-bezier(0.2, 0, 0, 1);
	--ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
	--ease-exit: cubic-bezier(0.4, 0, 1, 1);

	--motion-distance: 12px;
	--motion-arrow: 2px;
	--motion-card-lift: 2px;
}

.dark {
	--background: oklch(0.147 0.004 49.3);
	--foreground: oklch(0.986 0.002 67.8);
	--card: oklch(0.214 0.009 43.1);
	--card-foreground: oklch(0.986 0.002 67.8);
	--popover: oklch(0.214 0.009 43.1);
	--popover-foreground: oklch(0.986 0.002 67.8);
	--primary: oklch(0.922 0.005 34.3);
	--primary-foreground: oklch(0.214 0.009 43.1);
	--secondary: oklch(0.268 0.011 36.5);
	--secondary-foreground: oklch(0.986 0.002 67.8);
	--muted: oklch(0.268 0.011 36.5);
	--muted-foreground: oklch(0.714 0.014 41.2);
	--accent: oklch(0.268 0.011 36.5);
	--accent-foreground: oklch(0.986 0.002 67.8);
	--destructive: oklch(0.704 0.191 22.216);
	--border: oklch(1 0 0 / 10%);
	--input: oklch(1 0 0 / 15%);
	--ring: oklch(0.547 0.021 43.1);
	--chart-1: oklch(0.87 0 0);
	--chart-2: oklch(0.556 0 0);
	--chart-3: oklch(0.439 0 0);
	--chart-4: oklch(0.371 0 0);
	--chart-5: oklch(0.269 0 0);
	--sidebar: oklch(0.214 0.009 43.1);
	--sidebar-foreground: oklch(0.986 0.002 67.8);
	--sidebar-primary: oklch(0.488 0.243 264.376);
	--sidebar-primary-foreground: oklch(0.986 0.002 67.8);
	--sidebar-accent: oklch(0.268 0.011 36.5);
	--sidebar-accent-foreground: oklch(0.986 0.002 67.8);
	--sidebar-border: oklch(1 0 0 / 10%);
	--sidebar-ring: oklch(0.547 0.021 43.1);
}

@theme inline {
	--font-sans: var(--font-primary);
	--color-sidebar-ring: var(--sidebar-ring);
	--color-sidebar-border: var(--sidebar-border);
	--color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
	--color-sidebar-accent: var(--sidebar-accent);
	--color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
	--color-sidebar-primary: var(--sidebar-primary);
	--color-sidebar-foreground: var(--sidebar-foreground);
	--color-sidebar: var(--sidebar);
	--color-chart-5: var(--chart-5);
	--color-chart-4: var(--chart-4);
	--color-chart-3: var(--chart-3);
	--color-chart-2: var(--chart-2);
	--color-chart-1: var(--chart-1);
	--color-ring: var(--ring);
	--color-input: var(--input);
	--color-border: var(--border);
	--color-destructive: var(--destructive);
	--color-accent-foreground: var(--accent-foreground);
	--color-accent: var(--accent);
	--color-muted-foreground: var(--muted-foreground);
	--color-muted: var(--muted);
	--color-secondary-foreground: var(--secondary-foreground);
	--color-secondary: var(--secondary);
	--color-primary-foreground: var(--primary-foreground);
	--color-primary: var(--primary);
	--color-popover-foreground: var(--popover-foreground);
	--color-popover: var(--popover);
	--color-card-foreground: var(--card-foreground);
	--color-card: var(--card);
	--color-foreground: var(--foreground);
	--color-background: var(--background);
	--radius-sm: calc(var(--radius) * 0.6);
	--radius-md: calc(var(--radius) * 0.8);
	--radius-lg: var(--radius);
	--radius-xl: calc(var(--radius) * 1.4);
	--radius-2xl: calc(var(--radius) * 1.8);
	--radius-3xl: calc(var(--radius) * 2.2);
	--radius-4xl: calc(var(--radius) * 2.6);

	--color-primary-navy: var(--color-primary-navy);
	--color-navy-deep: var(--color-navy-deep);
	--color-komdigi-navy-mid: var(--color-komdigi-navy-mid);
	--color-komdigi-royal: var(--color-komdigi-royal);
	--color-komdigi-blue: var(--color-komdigi-blue);
	--color-komdigi-link: var(--color-komdigi-link);
	--color-bright-cyan: var(--color-bright-cyan);
	--color-institutional-gold: var(--color-institutional-gold);
	--color-alert-red: var(--color-alert-red);
	--color-section-bg: var(--color-section-bg);
	--color-surface-muted: var(--color-surface-muted);
	--color-surface-soft: var(--color-surface-soft);
	--color-border-subtle: var(--color-border-subtle);
	--color-muted-text: var(--color-muted-text);
	--color-ink-primary: var(--color-ink-primary);
	--color-ink-secondary: var(--color-ink-secondary);
	--color-ink-body: var(--color-ink-body);
	--color-ink-muted: var(--color-ink-muted);
	--color-hero-bg: var(--color-hero-bg);
	--color-hero-quick-bg: var(--color-hero-quick-bg);
	--color-border-light: var(--color-border-light);
	--color-surface-ice: var(--color-surface-ice);
	--color-surface-gold-soft: var(--color-surface-gold-soft);
	--color-gold-accessible: var(--color-gold-accessible);
}

@layer base {
	*,
	::after,
	::before,
	::backdrop,
	::file-selector-button {
		border-color: var(--border, currentColor);
	}
	body {
		@apply bg-background text-foreground;
	}
}

@utility hover-lift {
	transition:
		transform var(--duration-fast) var(--ease-standard),
		box-shadow var(--duration-fast) var(--ease-standard);
	@media (prefers-reduced-motion: no-preference) {
		&:hover {
			transform: translateY(-2px);
		}
	}
}

@utility active-press {
	transition: transform var(--duration-instant) var(--ease-standard);
	@media (prefers-reduced-motion: no-preference) {
		&:active {
			transform: scale(0.985);
		}
	}
}

/* Institutional Editorial Typography System: Apple × Swiss Precision */
.editorial-copy {
	overflow-wrap: break-word;
}

.editorial-copy > p,
.editorial-paragraph {
	line-height: 1.75;
	text-align: justify;
	text-align-last: left;
	text-indent: 1em;
	overflow-wrap: break-word;
	hyphens: auto;
}

.editorial-copy > p + p {
	margin-top: 0.75em;
}

/* =========================================================================
   WCAG 2.2 AAA / AA High Contrast Mode System
   ========================================================================= */
html[data-high-contrast='true'],
.high-contrast {
	--background: #ffffff;
	--foreground: #050d14;
	--card: #ffffff;
	--card-foreground: #050d14;
	--popover: #ffffff;
	--popover-foreground: #050d14;
	--primary: #00375f;
	--primary-foreground: #ffffff;
	--secondary: #e6eef5;
	--secondary-foreground: #001f36;
	--muted: #edf2f7;
	--muted-foreground: #102a3d;
	--border: #1a2c38;
	--input: #1a2c38;
	--ring: #00375f;

	--color-primary-navy: #001726;
	--color-komdigi-blue: #004578;
	--color-bright-cyan: #005a9c;
	--color-institutional-gold: #8f6500;
	--color-section-bg: #f4f8fa;
	--color-border-subtle: #4d606e;
	--color-muted-text: #1a2c38;
	--color-ink-primary: #001726;
	--color-ink-secondary: #050d14;
	--color-ink-body: #050d14;
	--color-ink-muted: #1a2c38;
	--color-border-light: #4a6170;
	--color-surface-ice: #e6eef5;
	--color-gold-accessible: #6e4d00;
}

html[data-high-contrast='true'] :is(a, button, input, select, summary):focus-visible {
	outline: 3px solid #000000 !important;
	outline-offset: 3px !important;
}

html[data-high-contrast='true'] a:not([class*='btn']):not([role='button']):hover {
	text-decoration: underline;
	text-decoration-thickness: 2px;
	text-underline-offset: 3px;
}

html[data-high-contrast='true'] .border-\[\#E3EBF0\],
html[data-high-contrast='true'] .border-\[\#DCE7EE\],
html[data-high-contrast='true'] .border-\[\#E2E8F0\] {
	border-color: #4a6170 !important;
}

/* Defer layout and paint for below-the-fold homepage sections and footer */
#about,
#services {
	content-visibility: auto;
	contain-intrinsic-size: auto 1800px;
}

#work-region,
#performance,
#organization-news,
#education-contact,
body > div > footer {
	content-visibility: auto;
	contain-intrinsic-size: auto 800px;
}

```

---

## src/lib/internal.css

Lines: 278 | Size: 5.67 KB

```css
/* Shared editorial rhythm, scoped to internal routes. */
.internal-page {
	background: #f8fbfd;
	color: #415763;
	padding: 2.5rem 1rem 4rem;
	font-size: 1rem;
	line-height: 1.75;
}
.internal-page .page-width {
	width: 100%;
	max-width: 1200px;
	margin-inline: auto;
	min-width: 0;
}
.internal-page .page-header {
	padding-bottom: 2rem;
	border-bottom: 1px solid #dce7ee;
}
.internal-page .eyebrow {
	color: #174f82;
	font-size: 0.75rem;
	font-weight: 650;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}
.internal-page h1 {
	max-width: 24ch;
	margin-top: 0.75rem;
	color: #102f46;
	font-size: clamp(1.875rem, 4vw, 3.25rem);
	font-weight: 650;
	line-height: 1.15;
	letter-spacing: -0.04em;
	overflow-wrap: break-word;
}
.internal-page h2 {
	color: #102f46;
	font-size: clamp(1.375rem, 2.5vw, 1.875rem);
	font-weight: 600;
	line-height: 1.3;
	letter-spacing: -0.025em;
}
.internal-page h3 {
	color: #102f46;
	font-size: 1.0625rem;
	font-weight: 600;
	line-height: 1.45;
}
.internal-page .intro {
	max-width: 65ch;
	margin-top: 1rem;
	color: #526977;
}
.internal-page .editorial-section {
	border-bottom: 1px solid #dce7ee;
	padding-block: 2.5rem;
	scroll-margin-top: 7rem;
}
.internal-page .split {
	display: grid;
	gap: 1.5rem;
	min-width: 0;
}
.internal-page .measure {
	max-width: 65ch;
	min-width: 0;
}
.internal-page .section-links {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin-top: 1.5rem;
}
.internal-page .section-link {
	display: inline-flex;
	min-height: 44px;
	align-items: center;
	padding: 0.5rem 0.875rem;
	border: 1px solid #dce7ee;
	border-radius: 0.5rem;
	background: white;
	color: #174f82;
	font-size: 0.875rem;
	font-weight: 550;
	transition:
		background-color 160ms cubic-bezier(0.2, 0, 0, 1),
		border-color 160ms cubic-bezier(0.2, 0, 0, 1),
		transform 160ms cubic-bezier(0.2, 0, 0, 1);
}
.internal-page .section-link:hover {
	background: #edf4f8;
	border-color: #174f82;
}
.internal-page .section-link:active {
	transform: scale(0.985);
}
.internal-page .section-link[aria-current] {
	background: #174f82;
	border-color: #174f82;
	color: white;
}
.internal-page .action-link {
	display: inline-flex;
	align-items: center;
	gap: 0.5rem;
	min-height: 44px;
	color: #174f82;
	font-size: 0.875rem;
	font-weight: 600;
	text-decoration: underline;
	text-underline-offset: 4px;
	transition: color 160ms cubic-bezier(0.2, 0, 0, 1);
}
.internal-page .action-link:hover {
	color: #006fb4;
}
.internal-page .primary-action {
	cursor: pointer;
	min-height: 44px;
	height: auto;
	white-space: normal;
	padding: 0.75rem 1rem;
	background: #123f69;
	color: white;
	border-radius: 0.5rem;
	font-size: 0.875rem;
	text-transform: none;
	letter-spacing: normal;
	transition:
		background-color 160ms cubic-bezier(0.2, 0, 0, 1),
		transform 160ms cubic-bezier(0.2, 0, 0, 1);
}
.internal-page .primary-action:hover {
	background: #174f82;
}
.internal-page .primary-action:active {
	transform: scale(0.985);
}
.internal-page .complaint-action {
	background: #9b0010;
}
.internal-page .complaint-action:hover {
	background: #7d000d;
}
.internal-page .next-action {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 1rem;
	padding-top: 2rem;
}
.internal-page .meta {
	font-size: 0.8125rem;
	color: #526977;
}
.internal-page .numbered-list {
	list-style: decimal;
	padding-left: 1.5rem;
}
.internal-page .numbered-list li {
	padding-left: 0.5rem;
	padding-block: 0.875rem;
	border-bottom: 1px solid #e3ebf0;
}
.internal-page .numbered-list li::marker {
	color: #174f82;
	font-weight: 600;
}
.internal-page details {
	border-bottom: 1px solid #dce7ee;
}
.internal-page summary {
	min-height: 44px;
	padding-block: 1rem;
	cursor: pointer;
	color: #102f46;
	font-weight: 600;
}
.internal-page details > div {
	padding-bottom: 1.25rem;
}
.internal-page :is(a, button, input, select, summary):focus-visible {
	outline: 2px solid #006fb4;
	outline-offset: 4px;
}
.internal-page :is(h1, h2, h3, h4, p, li, dd, a, figcaption) {
	overflow-wrap: anywhere;
}
.internal-page .news-image {
	aspect-ratio: 16/9;
	width: 100%;
	object-fit: cover;
	background: #edf4f8;
	border-radius: 0.5rem;
}
.internal-page .news-row {
	display: grid;
	gap: 1.25rem;
	padding-block: 1.75rem;
	border-bottom: 1px solid #dce7ee;
}
.internal-page .search-input {
	width: 100%;
	min-height: 44px;
	border: 1px solid #dce7ee;
	border-radius: 0.5rem;
	background: white;
	padding: 0.625rem 0.875rem;
	color: #102f46;
	font-size: 1rem;
}
@media (min-width: 640px) {
	.internal-page {
		padding-inline: 1.5rem;
		padding-top: 3rem;
	}
	.internal-page .news-row {
		grid-template-columns: 3fr 5fr;
		align-items: start;
	}
}
@media (min-width: 1024px) {
	.internal-page {
		padding-inline: 2rem;
		padding-top: 3.5rem;
		padding-bottom: 5rem;
	}
	.internal-page .split {
		grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
		gap: 3rem;
	}
	.internal-page .editorial-section {
		padding-block: 3.5rem;
	}
}
@media (prefers-reduced-motion: reduce) {
	.internal-page *,
	.internal-page *::before,
	.internal-page *::after {
		transition: none !important;
		animation: none !important;
		transform: none !important;
	}
}

.internal-page :is(h2, h3) > a {
	min-width: 0;
	max-width: 100%;
	display: inline-flex;
	align-items: center;
	min-height: 44px;
}

.internal-page .breadcrumb-nav {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 0.375rem;
	margin-bottom: 1rem;
	font-size: 0.875rem;
	color: var(--color-ink-muted, #526977);
}

.internal-page .breadcrumb-nav a {
	display: inline-flex;
	align-items: center;
	min-height: 44px;
	padding-inline: 0.25rem;
	color: var(--color-komdigi-royal, #174f82);
	font-weight: 550;
	text-decoration: underline;
	text-underline-offset: 4px;
}

.internal-page .breadcrumb-nav a:hover {
	color: var(--color-komdigi-blue, #006fb4);
}

```

---

## src/routes/+layout.svelte

Lines: 222 | Size: 6.17 KB

```svelte
<script lang="ts">
	import { page } from '$app/state';
	import { onMount, untrack } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import type Lenis from 'lenis';
	import '@fontsource-variable/noto-sans';
	import notoSansLatinWoff2 from '@fontsource-variable/noto-sans/files/noto-sans-latin-wght-normal.woff2?url';
	import '../app.css';

	import Navbar from '$lib/components/organisms/shell/Navbar.svelte';
	import MobileNav from '$lib/components/organisms/shell/MobileNav.svelte';
	import Footer from '$lib/components/organisms/shell/Footer.svelte';
	import WebsiteFeedbackCTA from '$lib/components/atoms/WebsiteFeedbackCTA.svelte';
	import WebsiteFeedbackDialog from '$lib/components/organisms/shell/WebsiteFeedbackDialog.svelte';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';
	import {
		accessibilityPreferences,
		setAccessibilityContext
	} from '$lib/accessibility/preferences.svelte';
	import {
		pageTransitionController,
		isTransitionEligible,
		preloadTransitionEngine
	} from '$lib/motion/page-transition';

	let { children } = $props();
	let heroMode = $state(page.url.pathname === '/');
	let transitionMounted = $state(false);
	let feedbackDialogOpen = $state(false);
	const isErrorPage = $derived(page.status >= 400);

	setAccessibilityContext(accessibilityPreferences);

	onMount(() => {
		accessibilityPreferences.init();

		// Preload transition engine on first user interaction intent
		const onUserIntent = () => {
			transitionMounted = true;
			preloadTransitionEngine();
			window.removeEventListener('pointerdown', onUserIntent);
			window.removeEventListener('touchstart', onUserIntent);
			window.removeEventListener('keydown', onUserIntent);
		};
		window.addEventListener('pointerdown', onUserIntent, { passive: true, once: true });
		window.addEventListener('touchstart', onUserIntent, { passive: true, once: true });
		window.addEventListener('keydown', onUserIntent, { passive: true, once: true });

		const desktop = window.matchMedia(
			'(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
		);
		let lenis: Lenis | undefined,
			loading = false,
			disposed = false;

		async function updateScroll() {
			if (!desktop.matches) {
				lenis?.destroy();
				lenis = undefined;
				return;
			}

			if (lenis || loading) return;
			loading = true;

			try {
				const { default: Lenis } = await import('lenis');
				if (disposed || !desktop.matches) return;

				lenis = new Lenis({
					autoRaf: true,
					anchors: true,
					smoothWheel: true,
					wheelMultiplier: 0.9
				});
			} finally {
				loading = false;
			}
		}

		const onChange = () => void updateScroll();
		desktop.addEventListener('change', onChange);
		void updateScroll();

		return () => {
			disposed = true;
			window.removeEventListener('pointerdown', onUserIntent);
			window.removeEventListener('touchstart', onUserIntent);
			window.removeEventListener('keydown', onUserIntent);
			desktop.removeEventListener('change', onChange);
			lenis?.destroy();
		};
	});

	$effect(() => {
		const isHome = page.url.pathname === '/';

		return untrack(() => {
			if (!isHome) {
				if (heroMode !== false) {
					heroMode = false;
				}
				return;
			}

			const hero = document.querySelector<HTMLElement>('#hero');
			if (!hero) {
				if (heroMode !== false) {
					heroMode = false;
				}
				return;
			}

			const getNavHeight = () => (window.innerWidth >= 1280 ? 78 : 68);

			// Avoid forced synchronous reflow on initial mount
			if (window.scrollY === 0) {
				heroMode = true;
			} else {
				const navHeight = getNavHeight();
				const heroRect = hero.getBoundingClientRect();
				heroMode = heroRect.bottom > navHeight;
			}

			let observer: IntersectionObserver | undefined;

			const setupObserver = () => {
				observer?.disconnect();
				const currentNavHeight = getNavHeight();
				observer = new IntersectionObserver(
					([entry]) => {
						const isHero = entry.isIntersecting;
						if (heroMode !== isHero) {
							heroMode = isHero;
						}
					},
					{
						rootMargin: `-${currentNavHeight}px 0px 0px 0px`,
						threshold: 0
					}
				);
				observer.observe(hero);
			};

			setupObserver();

			const xlQuery = window.matchMedia('(min-width: 1280px)');
			const onBreakpointChange = () => setupObserver();
			xlQuery.addEventListener('change', onBreakpointChange);

			return () => {
				xlQuery.removeEventListener('change', onBreakpointChange);
				observer?.disconnect();
			};
		});
	});

	onNavigate((navigation) => {
		if (!isTransitionEligible(navigation)) return;

		return new Promise<() => void>((resolve) => {
			pageTransitionController
				.cover()
				.then(() => {
					resolve(() => {
						void pageTransitionController.reveal();
					});
				})
				.catch(() => {
					pageTransitionController.reset();
					resolve(() => {});
				});
		});
	});
</script>

<svelte:head>
	<meta property="og:site_name" content={INSTITUTION_IDENTITY.officialName} />
	<link
		rel="preload"
		as="font"
		type="font/woff2"
		href={notoSansLatinWoff2}
		crossorigin="anonymous"
	/>
</svelte:head>

<a
	href="#main-content"
	class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:items-center focus:rounded-lg focus:bg-[#006FB4] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl focus:ring-2 focus:ring-[#C7942F] focus:ring-offset-2 focus:outline-none"
>
	Lewati ke konten utama
</a>

<Navbar {heroMode} />
<MobileNav {heroMode} />

<main id="main-content" tabindex="-1" class="min-w-0 overflow-x-clip outline-none">
	{@render children()}
</main>

{#if !isErrorPage}
	<Footer onOpenFeedback={() => (feedbackDialogOpen = true)} />
{/if}

<WebsiteFeedbackCTA
	hidden={heroMode || isErrorPage || accessibilityPreferences.panelOpen}
	dialogOpen={feedbackDialogOpen}
	onOpen={() => (feedbackDialogOpen = true)}
/>
<WebsiteFeedbackDialog bind:open={feedbackDialogOpen} />

{#if accessibilityPreferences.panelOpen}
	{#await import('$lib/components/accessibility/AccessibilityPanel.svelte') then { default: AccessibilityPanel }}
		<AccessibilityPanel />
	{/await}
{/if}
{#if transitionMounted}
	{#await import('$lib/components/motion/PageTransitionOverlay.svelte') then { default: PageTransitionOverlay }}
		<PageTransitionOverlay />
	{/await}
{/if}

```

---

## src/routes/(beranda)/+page.svelte

Lines: 26 | Size: 1.02 KB

```svelte
<script lang="ts">
	import type { PageProps } from './$types';

	import IntroSection from './sections/01-intro/IntroSection.svelte';
	import RoleSection from './sections/02-role/RoleSection.svelte';
	import ServicesSection from './sections/03-services/ServicesSection.svelte';
	import CoverageSection from './sections/04-coverage/CoverageSection.svelte';
	import PerformanceSection from './sections/05-performance/PerformanceSection.svelte';
	import UpdatesSection from './sections/06-updates/UpdatesSection.svelte';
	import ConnectSection from './sections/07-connect/ConnectSection.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta name="description" content={data.meta.description} />
</svelte:head>

<IntroSection data={data.intro} />
<RoleSection data={data.role} />
<ServicesSection data={data.services} />
<CoverageSection data={data.coverage} />
<PerformanceSection data={data.performance} />
<UpdatesSection data={data.updates} />
<ConnectSection data={data.connect} />

```

---

## src/lib/components/organisms/shell/Navbar.svelte

Lines: 196 | Size: 8.06 KB

```svelte
<script lang="ts">
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { NavigationMenu } from 'bits-ui';
	import { ChevronDown, Accessibility } from '@lucide/svelte';
	import { getAccessibilityContext } from '$lib/accessibility/preferences.svelte';

	import { navigation } from './data/navigation';
	import Brand from '$lib/components/molecules/Brand.svelte';
	import MegaMenu from './MegaMenu.svelte';
	import ComplaintCTA from '$lib/components/atoms/ComplaintCTA.svelte';

	let { heroMode = false }: { heroMode?: boolean } = $props();

	const prefs = getAccessibilityContext();
	let headerEl = $state<HTMLElement | null>(null);
	let scrolled = $state(false);
	const effectiveHero = $derived(heroMode && !scrolled);

	const triggerBase =
		'group relative inline-flex h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold whitespace-nowrap transition-[color,background-color] duration-150 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none 2xl:px-3.5';

	// [1] Sinkronisasi Hero Mode agar navbar tidak tetap transparan di atas konten
	$effect(() => {
		if (!browser || !heroMode) {
			scrolled = false;
			return;
		}
		let raf = 0;
		const sync = () => {
			raf = 0;
			const hero = document.getElementById('hero');
			const limit = headerEl?.getBoundingClientRect().height ?? 78;
			scrolled = hero ? hero.getBoundingClientRect().bottom <= limit : window.scrollY > 24;
		};
		const onScroll = () => (raf ||= requestAnimationFrame(sync));
		sync();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			if (raf) cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	// [2] Deteksi Rute Aktif (aman untuk prerender SSR)
	function isActive(href: string) {
		const target = new URL(href, page.url);
		if (target.pathname !== page.url.pathname) return false;
		if (target.hash) return target.hash === page.url.hash;
		if (target.search) {
			return (
				browser &&
				[...target.searchParams].every(([key, value]) => page.url.searchParams.get(key) === value)
			);
		}
		return !page.url.hash && (!browser || !page.url.searchParams.has('kategori'));
	}

	function isItemActive(item: (typeof navigation)[number]) {
		const path = page.url.pathname;
		if (item.href === '/') return path === '/';
		return (
			path === item.href ||
			path.startsWith(item.href + '/') ||
			(item.href === '/publikasi' && path === '/edukasi')
		);
	}

	const triggerClass = (active: boolean) => [
		triggerBase,
		effectiveHero
			? 'text-white/85 hover:bg-white/12 hover:text-white focus-visible:ring-white/40 data-[state=open]:bg-white/12 data-[state=open]:text-white'
			: 'text-ink-muted hover:bg-surface-soft hover:text-ink-primary focus-visible:ring-komdigi-royal/35 data-[state=open]:bg-surface-ice data-[state=open]:text-ink-primary',
		active && (effectiveHero ? 'text-white' : 'text-ink-primary')
	];
</script>

<header
	bind:this={headerEl}
	class={[
		'sticky top-0 z-50 hidden w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none xl:block',
		effectiveHero
			? 'border-transparent bg-transparent shadow-none backdrop-blur-none'
			: 'border-border-light bg-white/95 shadow-[0_4px_20px_-14px_rgba(16,47,70,.2)] backdrop-blur-md'
	]}
>
	<nav
		aria-label="Navigasi utama"
		data-sveltekit-preload-data="hover"
		class="mx-auto flex h-[78px] w-full max-w-[1680px] items-center gap-3 px-4 2xl:gap-6 2xl:px-10"
	>
		<!-- [A] Identitas Brand -->
		<div class="w-[330px] shrink-0 2xl:w-[370px]">
			<Brand heroMode={effectiveHero} />
		</div>

		<!-- [B] Menu Utama & Utilitas -->
		<div class="ml-auto flex min-w-0 items-center gap-2 2xl:gap-4">
			<NavigationMenu.Root class="relative" delayDuration={140} skipDelayDuration={250}>
				<NavigationMenu.List class="flex items-center gap-0.5">
					{#each navigation as item (item.label)}
						{@const active = item.children ? isItemActive(item) : isActive(item.href)}
						<NavigationMenu.Item value={item.label}>
							{#if item.children}
								<NavigationMenu.Trigger
									aria-current={active ? 'page' : undefined}
									class={triggerClass(active)}
								>
									<span>{item.label}</span>
									<ChevronDown
										size={14}
										strokeWidth={1.85}
										class="transition-transform duration-150 ease-[cubic-bezier(.2,0,0,1)] group-data-[state=open]:rotate-180 motion-reduce:transition-none"
										aria-hidden="true"
									/>
									<span
										class={[
											'pointer-events-none absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full transition-transform duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
											effectiveHero ? 'bg-[#E5A93C]' : 'bg-institutional-gold',
											active
												? 'scale-x-100'
												: 'scale-x-0 group-hover:scale-x-100 group-data-[state=open]:scale-x-100'
										]}
										aria-hidden="true"
									></span>
								</NavigationMenu.Trigger>

								<MegaMenu {item} {isActive} />
							{:else}
								<NavigationMenu.Link
									href={item.href}
									{active}
									aria-current={active ? 'page' : undefined}
									class={triggerClass(active)}
								>
									<span>{item.label}</span>
									<span
										class={[
											'pointer-events-none absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full transition-transform duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
											effectiveHero ? 'bg-[#E5A93C]' : 'bg-institutional-gold',
											active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
										]}
										aria-hidden="true"
									></span>
								</NavigationMenu.Link>
							{/if}
						</NavigationMenu.Item>
					{/each}
				</NavigationMenu.List>

				<!-- [C] Viewport Tunggal (border & shadow menyatu agar transisi mulus) -->
				<div class="absolute top-full right-0 z-[70] max-w-[calc(100vw-2rem)] pt-2">
					<NavigationMenu.Viewport
						class="relative h-[var(--bits-navigation-menu-viewport-height)] w-[var(--bits-navigation-menu-viewport-width)] origin-top-right overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[0_20px_48px_-16px_rgba(16,47,70,.16)] transition-[width,height,opacity,transform] duration-200 ease-[cubic-bezier(.2,0,0,1)] data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 data-[state=open]:opacity-100 data-ending-style:scale-[0.985] data-ending-style:opacity-0 data-starting-style:scale-[0.985] data-starting-style:opacity-0 motion-reduce:transition-none"
					/>
				</div>
			</NavigationMenu.Root>

			<span
				class={[
					'h-6 w-px transition-colors duration-200 motion-reduce:transition-none',
					effectiveHero ? 'bg-white/20' : 'bg-border-light'
				]}
				aria-hidden="true"
			></span>

			<button
				type="button"
				onclick={() => prefs.togglePanel()}
				aria-label="Pengaturan Aksesibilitas"
				aria-haspopup="dialog"
				aria-expanded={prefs.panelOpen}
				class={[
					'relative inline-flex h-11 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none active:scale-[.97] motion-reduce:transition-none',
					effectiveHero
						? 'border-white/25 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/40'
						: 'border-border-subtle bg-section-bg text-ink-primary hover:border-komdigi-royal/40 hover:bg-surface-ice hover:text-komdigi-royal focus-visible:ring-komdigi-royal/35'
				]}
			>
				<Accessibility size={16} strokeWidth={2} aria-hidden="true" />
				<span class="hidden 2xl:inline">Aksesibilitas</span>
				{#if !prefs.isDefault}
					<span
						class="absolute top-1.5 right-1.5 size-2 rounded-full bg-institutional-gold 2xl:static"
						title="Preferensi aktif ({prefs.percentage}%)"
						aria-hidden="true"
					></span>
				{/if}
			</button>

			<ComplaintCTA compact />
		</div>
	</nav>
</header>
```

---

## src/lib/components/organisms/shell/MegaMenu.svelte

Lines: 103 | Size: 3.95 KB

```svelte
<script lang="ts">
	import { NavigationMenu } from 'bits-ui';
	import { ArrowRight } from '@lucide/svelte';
	import type { NavigationItem } from './data/navigation';
	import { submenuIcons } from './data/navigation-icons';

	let {
		item,
		isActive
	}: {
		item: NavigationItem;
		isActive: (href: string) => boolean;
	} = $props();

	const descriptions: Record<string, string> = {
		Profil: 'Tugas pokok, struktur organisasi, dan wilayah kerja Balmon Pekanbaru.',
		Layanan: 'Akses layanan spektrum frekuensi dan bantuan teknis masyarakat.',
		'Informasi Publik': 'Dokumen resmi, PPID, regulasi, SOP, dan laporan kinerja.',
		Publikasi: 'Berita, kegiatan, pengumuman, dan edukasi spektrum.'
	};
</script>

{#if item.children}
	<NavigationMenu.Content
		class="absolute top-0 left-0 w-[min(680px,calc(100vw-2rem))] transition-opacity duration-150 ease-[cubic-bezier(.2,0,0,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
	>
		<div class="grid bg-white lg:grid-cols-[4fr_7fr]">
			<!-- [A] Ringkasan Bagian -->
			<div class="flex flex-col justify-between gap-5 border-b border-border-light p-6 lg:border-r lg:border-b-0">
				<div>
					<span class="block h-0.5 w-6 rounded-full bg-institutional-gold" aria-hidden="true"></span>
					<p class="mt-4 text-xl leading-tight font-semibold tracking-[-.03em] text-ink-primary">
						{item.label}
					</p>
					{#if descriptions[item.label]}
						<p class="mt-2 text-xs leading-relaxed text-ink-muted">
							{descriptions[item.label]}
						</p>
					{/if}
				</div>

				<NavigationMenu.Link
					href={item.href}
					class="group inline-flex min-h-10 w-fit items-center gap-2 rounded-lg border border-border-subtle px-3.5 text-xs font-semibold text-komdigi-navy-mid transition-colors duration-150 hover:border-komdigi-royal/40 hover:bg-surface-ice focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none"
				>
					<span>Semua {item.label}</span>
					<ArrowRight
						size={13}
						class="transition-transform duration-150 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
						aria-hidden="true"
					/>
				</NavigationMenu.Link>
			</div>

			<!-- [B] Daftar Submenu Ringkas -->
			<div class="grid content-center gap-1 p-3 sm:grid-cols-2 sm:p-4">
				{#each item.children as child (`${child.href}-${child.label}`)}
					{@const SubIcon = submenuIcons[child.icon]}
					{@const active = isActive(child.href)}

					<NavigationMenu.Link
						href={child.href}
						{active}
						aria-current={active ? 'page' : undefined}
						class={[
							'group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset',
							active ? 'bg-surface-ice text-komdigi-blue' : 'text-ink-secondary hover:bg-surface-soft'
						]}
					>
						{#if SubIcon}
							<span
								class={[
									'grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-150',
									active
										? 'bg-komdigi-royal text-white'
										: 'bg-surface-soft text-ink-primary group-hover:bg-surface-ice group-hover:text-komdigi-royal'
								]}
								aria-hidden="true"
							>
								<SubIcon size={16} strokeWidth={1.85} />
							</span>
						{/if}

						<span class="min-w-0 flex-1 text-[0.8125rem] leading-snug font-medium">
							{child.label}
						</span>

						<ArrowRight
							size={13}
							class={[
								'shrink-0 transition-[opacity,transform,color] duration-150 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
								active
									? 'translate-x-0 text-komdigi-royal opacity-100'
									: '-translate-x-0.5 text-ink-muted opacity-40 group-hover:translate-x-0 group-hover:text-komdigi-royal group-hover:opacity-100 group-focus-visible:opacity-100'
							]}
							aria-hidden="true"
						/>
					</NavigationMenu.Link>
				{/each}
			</div>
		</div>
	</NavigationMenu.Content>
{/if}
```

---

## src/lib/components/organisms/shell/MobileNav.svelte

Lines: 348 | Size: 13.57 KB

```svelte
<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { afterNavigate } from '$app/navigation';
	import { Dialog } from 'bits-ui';
	import {
		ArrowRight,
		ChevronDown,
		Menu,
		X,
		Accessibility,
		House,
		Building2,
		ClipboardList,
		Files,
		Newspaper,
		Phone
	} from '@lucide/svelte';

	import { Separator } from '$lib/components/ui/separator/index.js';
	import { getAccessibilityContext } from '$lib/accessibility/preferences.svelte';
	import { navigation } from './data/navigation';
	import { submenuIcons } from './data/navigation-icons';
	import Brand from '$lib/components/molecules/Brand.svelte';
	import ComplaintCTA from '$lib/components/atoms/ComplaintCTA.svelte';

	let { heroMode = false }: { heroMode?: boolean } = $props();

	const prefs = getAccessibilityContext();
	const mobileIcons = {
		house: House,
		building: Building2,
		services: ClipboardList,
		documents: Files,
		news: Newspaper,
		contact: Phone
	};

	let menuOpen = $state(false);
	let openSection = $state<string | null>(null);
	let scrolled = $state(false);
	let headerEl = $state<HTMLElement | null>(null);
	const effectiveHero = $derived(heroMode && !scrolled);

	const sectionId = (label: string) =>
		`mobile-nav-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

	// [1] Scroll Hero Mode (rAF-throttled, hanya aktif bila heroMode true)
	$effect(() => {
		if (!browser || !heroMode) {
			scrolled = false;
			return;
		}
		let raf = 0;
		const sync = () => {
			raf = 0;
			const hero = document.getElementById('hero');
			const limit = headerEl?.getBoundingClientRect().height ?? 68;
			scrolled = hero ? hero.getBoundingClientRect().bottom <= limit : window.scrollY > 24;
		};
		const onScroll = () => (raf ||= requestAnimationFrame(sync));
		sync();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			if (raf) cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	// [2] Auto-expand grup aktif saat drawer dibuka & tutup saat navigasi (termasuk Back/Forward)
	afterNavigate(() => closeNavigation());

	$effect(() => {
		if (!menuOpen) {
			openSection = null;
			return;
		}
		openSection = untrack(
			() => navigation.find((item) => item.children && isItemActive(item))?.label ?? null
		);
	});

	// [3] Deteksi Rute Aktif (aman untuk prerender SSR)
	function isActive(href: string) {
		const target = new URL(href, page.url);
		if (target.pathname !== page.url.pathname) return false;
		if (target.hash) return target.hash === page.url.hash;
		if (target.search) {
			return (
				browser &&
				[...target.searchParams].every(([key, value]) => page.url.searchParams.get(key) === value)
			);
		}
		return !page.url.hash && (!browser || !page.url.searchParams.has('kategori'));
	}

	function isItemActive(item: (typeof navigation)[number]) {
		const path = page.url.pathname;
		if (item.href === '/') return path === '/';
		return (
			path === item.href ||
			path.startsWith(item.href + '/') ||
			(item.href === '/publikasi' && path === '/edukasi')
		);
	}

	function closeNavigation() {
		menuOpen = false;
		openSection = null;
	}

	const headerIconBtn = $derived([
		'relative grid size-11 shrink-0 place-items-center rounded-[10px] border transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none active:scale-[.96] motion-reduce:transition-none',
		effectiveHero
			? 'border-white/25 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/40'
			: 'border-border-subtle bg-white text-ink-primary hover:bg-surface-soft focus-visible:ring-komdigi-royal/35'
	]);

	const rowClass = (active: boolean) => [
		'flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-sm font-semibold transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset',
		active ? 'bg-surface-ice text-ink-primary' : 'text-ink-secondary hover:bg-surface-soft'
	];
</script>

<!-- Baris Item Navigasi Utama (dipakai bersama oleh parent button & link langsung) -->
{#snippet rowInner(label: string, Icon: typeof House, active: boolean)}
	<span class="flex min-w-0 items-center gap-3">
		<span
			class={['h-5 w-0.5 shrink-0 rounded-full', active ? 'bg-institutional-gold' : 'bg-transparent']}
			aria-hidden="true"
		></span>
		<Icon
			size={19}
			strokeWidth={1.85}
			class={['shrink-0 transition-colors duration-150', active ? 'text-komdigi-royal' : 'text-ink-muted']}
			aria-hidden="true"
		/>
		<span class="min-w-0 break-words">{label}</span>
	</span>
{/snippet}

<!-- [A] Top Bar Mobile (h-[68px] selaras dengan sticky bar halaman internal) -->
<header
	bind:this={headerEl}
	class={[
		'sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none xl:hidden',
		effectiveHero
			? 'border-transparent bg-transparent shadow-none backdrop-blur-none'
			: 'border-border-light bg-white/95 shadow-[0_3px_16px_-10px_rgba(16,47,70,.18)] backdrop-blur-md'
	]}
>
	<div
		class="grid h-[68px] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 pr-[max(0.875rem,env(safe-area-inset-right))] pl-[max(0.875rem,env(safe-area-inset-left))] sm:gap-3 sm:px-5"
	>
		<div class="min-w-0">
			<Brand compact heroMode={effectiveHero} />
		</div>

		<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
			<a
				href="/layanan/pengaduan-gangguan"
				class="hidden min-h-11 shrink-0 items-center justify-center rounded-[10px] bg-alert-red px-3 text-xs font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 hover:bg-[#7D000D] focus-visible:ring-2 focus-visible:ring-institutional-gold focus-visible:outline-none active:scale-[.97] min-[480px]:inline-flex"
			>
				Pengaduan
			</a>

			<button
				type="button"
				onclick={() => prefs.togglePanel()}
				aria-label="Pengaturan Aksesibilitas"
				aria-haspopup="dialog"
				aria-expanded={prefs.panelOpen}
				class={headerIconBtn}
			>
				<Accessibility size={19} strokeWidth={1.85} aria-hidden="true" />
				{#if !prefs.isDefault}
					<span
						class="absolute top-1.5 right-1.5 size-2 rounded-full bg-institutional-gold"
						title="Preferensi aktif ({prefs.percentage}%)"
						aria-hidden="true"
					></span>
				{/if}
			</button>

			<!-- [B] Drawer Navigasi -->
			<Dialog.Root bind:open={menuOpen}>
				<Dialog.Trigger aria-label="Buka navigasi" class={headerIconBtn}>
					<Menu size={19} strokeWidth={1.85} aria-hidden="true" />
				</Dialog.Trigger>

				<Dialog.Portal>
					<Dialog.Overlay
						class="fixed inset-0 z-[90] bg-[#102531]/32 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
					/>

					<Dialog.Content
						class="fixed inset-y-0 right-0 z-[100] flex w-[min(100vw,360px)] flex-col overflow-x-hidden border-l border-border-light bg-white shadow-[-12px_0_36px_rgba(16,47,70,.12)] transition-transform duration-250 ease-[cubic-bezier(.16,1,.3,1)] focus:outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none"
					>
						<div class="flex min-h-[68px] items-center justify-between gap-3 px-4 py-2.5">
							<div class="min-w-0">
								<p class="text-[0.625rem] font-bold tracking-[.16em] text-komdigi-link uppercase">
									KOMDIGI
								</p>
								<Dialog.Title class="text-base font-semibold tracking-[-.02em] text-ink-primary">
									Menu Utama
								</Dialog.Title>
								<Dialog.Description class="text-xs text-ink-muted">
									Balai Monitor Kelas I Pekanbaru
								</Dialog.Description>
							</div>

							<Dialog.Close
								aria-label="Tutup navigasi"
								class="grid size-11 shrink-0 place-items-center rounded-[10px] bg-surface-soft text-ink-muted transition-colors hover:bg-surface-ice hover:text-ink-primary focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none"
							>
								<X size={18} strokeWidth={1.85} aria-hidden="true" />
							</Dialog.Close>
						</div>

						<Separator class="bg-border-light" />

						<div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
							<nav aria-label="Navigasi mobile" data-sveltekit-preload-data="hover">
								<ul class="space-y-1">
									{#each navigation as item (item.href)}
										{@const Icon = mobileIcons[item.mobileIcon]}
										{@const activeParent = item.children ? isItemActive(item) : isActive(item.href)}
										{@const expanded = openSection === item.label}

										<li>
											{#if item.children}
												<button
													type="button"
													onclick={() => (openSection = expanded ? null : item.label)}
													aria-expanded={expanded}
													aria-current={activeParent ? 'page' : undefined}
													aria-controls={sectionId(item.label)}
													class={rowClass(activeParent)}
												>
													{@render rowInner(item.label, Icon, activeParent)}
													<ChevronDown
														size={16}
														strokeWidth={1.85}
														class={[
															'shrink-0 text-ink-muted transition-transform duration-150 motion-reduce:transition-none',
															expanded && 'rotate-180 text-komdigi-royal'
														]}
														aria-hidden="true"
													/>
												</button>

												<div
													id={sectionId(item.label)}
													inert={!expanded}
													class={[
														'grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',
														expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
													]}
												>
													<div class="min-h-0">
														<div class="mt-0.5 ml-5 border-l border-border-light py-1 pl-3">
															{#each item.children as child (child.href)}
																{@const SubIcon = submenuIcons[child.icon]}
																{@const childActive = isActive(child.href)}
																<a
																	href={child.href}
																	onclick={closeNavigation}
																	aria-current={childActive ? 'page' : undefined}
																	class={[
																		'flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8125rem] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset',
																		childActive
																			? 'bg-surface-ice font-semibold text-komdigi-blue'
																			: 'font-medium text-ink-muted hover:bg-surface-soft hover:text-ink-primary'
																	]}
																>
																	{#if SubIcon}
																		<SubIcon
																			size={16}
																			strokeWidth={1.85}
																			class={childActive ? 'shrink-0 text-komdigi-royal' : 'shrink-0 text-ink-muted'}
																			aria-hidden="true"
																		/>
																	{/if}
																	<span class="min-w-0 flex-1 leading-snug">{child.label}</span>
																	{#if childActive}
																		<span class="size-1.5 shrink-0 rounded-full bg-komdigi-royal" aria-hidden="true"></span>
																	{/if}
																</a>
															{/each}

															<a
																href={item.href}
																onclick={closeNavigation}
																class="mt-1 flex min-h-11 items-center justify-between gap-2 rounded-lg px-2.5 text-xs font-semibold text-komdigi-royal transition-colors hover:bg-surface-ice focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset"
															>
																<span>Semua {item.label}</span>
																<ArrowRight size={13} strokeWidth={1.9} aria-hidden="true" />
															</a>
														</div>
													</div>
												</div>
											{:else}
												<a
													href={item.href}
													onclick={closeNavigation}
													aria-current={activeParent ? 'page' : undefined}
													class={rowClass(activeParent)}
												>
													{@render rowInner(item.label, Icon, activeParent)}
												</a>
											{/if}
										</li>
									{/each}

									<li class="pt-2">
										<button
											type="button"
											onclick={() => {
												closeNavigation();
												prefs.openPanel();
											}}
											class="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-border-subtle bg-section-bg px-3.5 text-left text-[0.8125rem] font-semibold text-ink-primary transition-colors duration-150 hover:bg-surface-ice hover:text-komdigi-royal focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none"
										>
											<span class="flex min-w-0 items-center gap-2.5">
												<Accessibility size={18} strokeWidth={1.85} class="shrink-0 text-komdigi-royal" aria-hidden="true" />
												<span class="min-w-0 break-words">Aksesibilitas</span>
											</span>
											<span class="shrink-0 rounded-full bg-surface-ice px-2 py-0.5 text-[0.6875rem] font-semibold text-komdigi-royal tabular-nums">
												{prefs.isDefault ? 'Standar' : `${prefs.percentage}%`}
											</span>
										</button>
									</li>
								</ul>
							</nav>
						</div>

						<div class="shrink-0 border-t border-border-light bg-white px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
							<ComplaintCTA />
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</div>
	</div>
</header>
```

---

## src/lib/components/organisms/shell/data/navigation.ts

Lines: 119 | Size: 2.73 KB

```ts
import type { SubmenuIconKey } from './navigation-icons';

export type MobileNavIcon = 'house' | 'building' | 'services' | 'documents' | 'news' | 'contact';

export type NavigationChild = {
	label: string;
	href: string;
	icon: SubmenuIconKey;
};

export type NavigationItem = {
	label: string;
	href: string;
	mobileIcon: MobileNavIcon;
	children?: readonly NavigationChild[];
};

export const navigation = [
	{
		label: 'Beranda',
		href: '/',
		mobileIcon: 'house'
	},

	{
		label: 'Profil',
		href: '/profil',
		mobileIcon: 'building',
		children: [
			{ label: 'Profil Balmon', href: '/profil', icon: 'landmark' },
			{ label: 'Tentang Balmon', href: '/profil#tentang', icon: 'info' },
			{ label: 'Visi & Misi', href: '/profil#visi-misi', icon: 'target' },
			{ label: 'Tugas & Fungsi', href: '/profil#tugas-fungsi', icon: 'list-checks' },
			{ label: 'Struktur Organisasi', href: '/profil#struktur-organisasi', icon: 'network' },
			{ label: 'Wilayah Kerja', href: '/#work-region', icon: 'map-pinned' }
		]
	},

	{
		label: 'Layanan',
		href: '/layanan',
		mobileIcon: 'services',
		children: [
			{ label: 'Semua Layanan', href: '/layanan', icon: 'layout-grid' },
			{ label: 'Portal Layanan Resmi', href: '/layanan#portal-resmi', icon: 'app-window' },
			{ label: 'Pengukuran Spektrum', href: '/layanan#pengukuran', icon: 'scan-search' },
			{ label: 'Konsultasi', href: '/layanan#konsultasi', icon: 'messages-square' },
			{ label: 'Sertifikasi Perangkat', href: '/layanan#sertifikasi', icon: 'badge-check' },
			{ label: 'FAQ', href: '/layanan#faq', icon: 'circle-help' },
			{
				label: 'Pengaduan Gangguan',
				href: '/layanan/pengaduan-gangguan',
				icon: 'message-square-warning'
			}
		]
	},

	{
		label: 'Informasi Publik',
		href: '/informasi-publik',
		mobileIcon: 'documents',
		children: [
			{
				label: 'Informasi Publik',
				href: '/informasi-publik',
				icon: 'files'
			},
			{
				label: 'PPID',
				href: '/informasi-publik/ppid',
				icon: 'folder-open'
			},
			{
				label: 'Regulasi',
				href: '/informasi-publik?kategori=regulasi',
				icon: 'scale'
			},
			{
				label: 'Standar Layanan',
				href: '/informasi-publik?kategori=layanan',
				icon: 'clipboard-check'
			},
			{
				label: 'Laporan',
				href: '/informasi-publik?kategori=laporan',
				icon: 'file-text'
			}
		]
	},

	{
		label: 'Publikasi',
		href: '/publikasi',
		mobileIcon: 'news',
		children: [
			{
				label: 'Portal Publikasi',
				href: '/publikasi',
				icon: 'panels-top-left'
			},
			{
				label: 'Berita & Kegiatan',
				href: '/publikasi/berita',
				icon: 'newspaper'
			},
			{
				label: 'Edukasi Spektrum',
				href: '/edukasi',
				icon: 'book-open'
			}
		]
	},

	{
		label: 'Kontak',
		href: '/kontak',
		mobileIcon: 'contact'
	}
] satisfies readonly NavigationItem[];

```

---

## src/lib/components/organisms/shell/data/navigation-icons.ts

Lines: 64 | Size: 1.38 KB

```ts
import type { Component } from 'svelte';
import type { IconProps } from '@lucide/svelte';
import {
	Landmark,
	Info,
	Target,
	ListChecks,
	Network,
	MapPinned,
	LayoutGrid,
	AppWindow,
	ScanSearch,
	MessagesSquare,
	BadgeCheck,
	CircleQuestionMark,
	MessageSquareWarning,
	Files,
	FolderOpen,
	Scale,
	ClipboardCheck,
	FileText,
	PanelsTopLeft,
	Newspaper,
	BookOpen
} from '@lucide/svelte';

/**
 * Shared registry mapping semantic submenu keys to Lucide Svelte components.
 * Single source of truth for both desktop MegaMenu and mobile drawer.
 *
 * Note: CircleHelp is exported as CircleQuestionMark in @lucide/svelte v1.52.0.
 */
export const submenuIcons = {
	// Profil (6)
	landmark: Landmark,
	info: Info,
	target: Target,
	'list-checks': ListChecks,
	network: Network,
	'map-pinned': MapPinned,

	// Layanan (7)
	'layout-grid': LayoutGrid,
	'app-window': AppWindow,
	'scan-search': ScanSearch,
	'messages-square': MessagesSquare,
	'badge-check': BadgeCheck,
	'circle-help': CircleQuestionMark,
	'message-square-warning': MessageSquareWarning,

	// Informasi Publik (5)
	files: Files,
	'folder-open': FolderOpen,
	scale: Scale,
	'clipboard-check': ClipboardCheck,
	'file-text': FileText,

	// Publikasi (3)
	'panels-top-left': PanelsTopLeft,
	newspaper: Newspaper,
	'book-open': BookOpen
} as const satisfies Record<string, Component<IconProps>>;

export type SubmenuIconKey = keyof typeof submenuIcons;

```

---

## src/lib/components/molecules/Brand.svelte

Lines: 74 | Size: 2.2 KB

```svelte
<script lang="ts">
	import komdigiLogo from '$lib/assets/branding/komdigi-logo.svg';
	import { INSTITUTION_IDENTITY } from '$lib/config/institution';

	let {
		compact = false,
		heroMode = false
	}: {
		compact?: boolean;
		heroMode?: boolean;
	} = $props();
</script>

<a
	href="/"
	title={INSTITUTION_IDENTITY.officialName}
	aria-label={INSTITUTION_IDENTITY.accessibleBrandLabel}
	class={[
		'group flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg py-0.5 sm:gap-3',
		'focus-visible:ring-2 focus-visible:outline-none',
		heroMode ? 'focus-visible:ring-white/35' : 'focus-visible:ring-[#1761A0]/25'
	]}
>
	<img
		src={komdigiLogo}
		alt=""
		width="48"
		height="48"
		class={[
			'shrink-0 object-contain transition-transform duration-150',
			compact ? 'size-9 sm:size-10' : 'size-11',
			'group-active:scale-[.98]'
		]}
	/>

	<span
		aria-hidden="true"
		class={[
			'h-8 w-px shrink-0 transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
			heroMode ? 'bg-white/25' : 'bg-border-subtle'
		]}
	></span>

	<!-- Single visual hierarchy across all viewports; aria-hidden prevents duplicate reading alongside <a aria-label> -->
	<span class="min-w-0 flex-1" aria-hidden="true">
		<span
			class={[
				'block text-[0.6875rem] leading-none font-bold tracking-[.14em] uppercase transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
				heroMode
					? 'inline-block w-fit rounded bg-[#032445]/85 px-1.5 py-0.5 text-[#9BE4FF]'
					: 'text-komdigi-link'
			]}
		>
			{INSTITUTION_IDENTITY.ministryShortName}
		</span>

		<span
			class={[
				'mt-1 block text-xs leading-[1.25] font-semibold tracking-[-0.015em] text-pretty break-words transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none sm:text-[0.8125rem] xl:text-xs xl:leading-[1.28]',
				heroMode ? 'text-white' : 'text-[#17344A]'
			]}
		>
			{INSTITUTION_IDENTITY.officialNameMain}
			<span
				class={[
					'mt-0.5 block font-medium transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
					heroMode ? 'text-white/80' : 'text-[#526977]'
				]}
			>
				{INSTITUTION_IDENTITY.classificationLocation}
			</span>
		</span>
	</span>
</a>

```

---

## src/lib/components/ui/button/button.svelte

Lines: 87 | Size: 3.58 KB

```svelte
<script lang="ts" module>
	import { type VariantProps, tv } from 'tailwind-variants';
	import { cn, type WithElementRef } from '$lib/utils.js';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	export const buttonVariants = tv({
		base: "focus-visible:border-ring focus-visible:ring-ring/30 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 rounded-lg border border-transparent bg-clip-padding text-xs font-semibold uppercase tracking-wider focus-visible:ring-2 aria-invalid:ring-2 active:scale-[0.985] motion-reduce:active:scale-100 [&_svg:not([class*='size-'])]:size-3.5 group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		variants: {
			variant: {
				default: 'bg-primary text-primary-foreground hover:bg-primary/80',
				outline:
					'border-border bg-transparent hover:bg-muted hover:text-foreground dark:hover:bg-input/30 aria-expanded:bg-muted aria-expanded:text-foreground',
				secondary:
					'bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
				ghost:
					'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50 aria-expanded:bg-muted aria-expanded:text-foreground',
				destructive:
					'bg-destructive/10 hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/20 text-destructive focus-visible:border-destructive/40 dark:hover:bg-destructive/30',
				link: 'text-primary underline-offset-4 hover:underline underline'
			},
			size: {
				default:
					'h-10 gap-1.5 px-6 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4',
				xs: "h-7 gap-1 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
				sm: 'h-9 gap-1 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
				lg: 'h-11 gap-1.5 px-8 has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5',
				icon: 'size-10',
				'icon-xs': "size-7 [&_svg:not([class*='size-'])]:size-3",
				'icon-sm': 'size-9',
				'icon-lg': 'size-11'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default'
		}
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = 'default',
		size = 'default',
		ref = $bindable(null),
		href = undefined,
		type = 'button',
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}

```

---

## src/lib/components/atoms/ComplaintCTA.svelte

Lines: 15 | Size: 0.67 KB

```svelte
<script lang="ts">
	import { TriangleAlert } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';

	let { compact = false }: { compact?: boolean } = $props();
</script>

<Button
	href="/layanan/pengaduan-gangguan"
	class="h-11 shrink-0 rounded-[10px] bg-alert-red px-4 text-xs font-semibold text-white shadow-none transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] hover:bg-[#82000D] focus-visible:ring-[#9B0010]/25 motion-reduce:transition-none"
>
	<TriangleAlert size={15} strokeWidth={1.8} />
	<span class={compact ? '2xl:hidden' : 'hidden'}>Pengaduan</span>
	<span class={compact ? 'hidden 2xl:inline' : ''}>Pengaduan Gangguan</span>
</Button>

```

---

## src/lib/components/atoms/WebsiteFeedbackCTA.svelte

Lines: 57 | Size: 2.06 KB

```svelte
<script lang="ts">
	import { onMount } from 'svelte';
	import { MessageSquareText } from '@lucide/svelte';
	import { WEBSITE_FEEDBACK_META } from '$lib/config/feedback';

	let {
		hidden = false,
		dialogOpen = false,
		onOpen
	}: {
		hidden?: boolean;
		dialogOpen?: boolean;
		onOpen: () => void;
	} = $props();

	let footerVisible = $state(false);
	const isVisible = $derived(!hidden && !footerVisible);

	onMount(() => {
		const footerTarget = document.querySelector('footer > div') ?? document.querySelector('footer');
		if (!footerTarget || typeof IntersectionObserver === 'undefined') return;

		// Hide floating CTA when footer is in view so it never overlaps the Back-to-Top button
		const observer = new IntersectionObserver(
			([entry]) => {
				footerVisible = entry.isIntersecting;
			},
			{ rootMargin: '0px 0px 40px 0px', threshold: 0 }
		);

		observer.observe(footerTarget);
		return () => observer.disconnect();
	});
</script>

{#if isVisible}
	<div
		class="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-6 sm:bottom-6"
	>
		<button
			type="button"
			onclick={onOpen}
			aria-label={WEBSITE_FEEDBACK_META.accessibleTriggerLabel}
			aria-haspopup="dialog"
			aria-expanded={dialogOpen}
			class="pointer-events-auto inline-flex size-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-primary-navy text-xs font-semibold text-white shadow-[0_8px_24px_rgba(16,47,70,0.22)] transition-[background-color,transform,box-shadow] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:-translate-y-0.5 hover:bg-komdigi-blue focus-visible:ring-2 focus-visible:ring-[#C7942F] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:h-11 md:w-auto md:rounded-xl md:px-3.5 md:py-2.5"
		>
			<MessageSquareText
				size={18}
				strokeWidth={1.9}
				aria-hidden="true"
				class="shrink-0 md:size-4"
			/>
			<span class="hidden md:inline">{WEBSITE_FEEDBACK_META.ctaLabel}</span>
		</button>
	</div>
{/if}

```

---

## src/routes/(beranda)/sections/01-intro/Hero.svelte

Lines: 516 | Size: 10.17 KB

```svelte

<script lang="ts">
	import { onMount } from 'svelte';

	import type {
		HeroBentoData,
		HeroData,
		QuickAccessData
	} from '../../data/01-intro';

	import {
		createHeroCarousel,
		scheduleImagePreload
	} from './hero-carousel.svelte';

	import HeroBentoSlide from './HeroBentoSlide.svelte';
	import HeroControls from './HeroControls.svelte';
	import HeroEditorialSlide from './HeroEditorialSlide.svelte';
	import QuickAccess from './QuickAccess.svelte';

	let {
		data,
		bento,
		quickAccess
	}: {
		data: HeroData;
		bento: HeroBentoData;
		quickAccess: QuickAccessData;
	} = $props();

	let sectionEl = $state<HTMLElement | null>(null);

	const carousel = createHeroCarousel(2);

	const isSorotan = $derived(
		carousel.activeIndex === 1
	);

	/* =========================================
	   01. CAROUSEL ENVIRONMENT
	========================================= */

	onMount(() => carousel.attachEnvironment());

	/* =========================================
	   02. PRELOAD HERO MEDIA
	========================================= */

	$effect(() => {
		const urls = [
			bento.slots.lead.image.source.src,

			bento.slots.compactTop.image.source.src,

			...(bento.slots.compactBottom.variant === 'leaders'
				? bento.slots.compactBottom.leaders.map(
						(leader) => leader.photoUrl
					)
				: [
						bento.slots.compactBottom.image.source.src
					]),

			bento.slots.sideFeature.variant === 'video'
				? bento.slots.sideFeature.thumbnail.source.src
				: bento.slots.sideFeature.image.source.src
		];

		return scheduleImagePreload(urls);
	});

	/* =========================================
	   03. FOCUS MANAGEMENT
	========================================= */

	function handleFocusOut(event: FocusEvent) {
		const target = event.relatedTarget as Node | null;

		if (!target || !sectionEl?.contains(target)) {
			carousel.setFocused(false);
		}
	}
</script>

<section
	id="hero"
	bind:this={sectionEl}
	aria-labelledby="hero-heading"
	aria-roledescription="carousel"
	class="hero-section"
	class:sorotan={isSorotan}
	data-hero-theme={isSorotan ? 'light' : 'dark'}
	onpointerenter={(event) => {
		if (event.pointerType === 'mouse') {
			carousel.setHovered(true);
		}
	}}
	onpointerleave={() => carousel.setHovered(false)}
	onfocusin={() => carousel.setFocused(true)}
	onfocusout={handleFocusOut}
>
	<h1 id="hero-heading" class="sr-only">
		Balmon Pekanbaru
	</h1>

	<!-- Adaptive Background -->
	<div class="hero-ambient" aria-hidden="true"></div>

	<!-- Shared Hero Container -->
	<div class="hero-shell">

		<!-- Equal-size Slide Stage -->
		<div class="hero-stage">

			<!-- Slide 01: Profil -->
			<div
				id="hero-slide-0"
				role="tabpanel"
				aria-labelledby="hero-tab-0"
				aria-hidden={isSorotan}
				inert={isSorotan}
				class="hero-panel"
				class:active={!isSorotan}
			>
				<HeroEditorialSlide {data} />
			</div>

			<!-- Slide 02: Sorotan -->
			<div
				id="hero-slide-1"
				role="tabpanel"
				aria-labelledby="hero-tab-1"
				aria-hidden={!isSorotan}
				inert={!isSorotan}
				class="hero-panel"
				class:active={isSorotan}
			>
				<HeroBentoSlide data={bento} />
			</div>

		</div>

		<!-- Persistent Carousel Controls -->
		<div class="hero-controls-wrapper">
			<HeroControls
				activeIndex={carousel.activeIndex}
				progress={carousel.progress}
				isAutoPlayAllowed={carousel.isAutoPlayAllowed}
				isUserPaused={carousel.isUserPaused}
				isPaused={carousel.isPaused}
				announcement={carousel.announcement}
				onSelect={(index) => carousel.selectSlide(index)}
				onTogglePause={() => carousel.togglePause()}
			/>
		</div>

		<!-- Persistent Service Dock -->
		<div class="hero-dock">
			<QuickAccess
				data={quickAccess}
				light={isSorotan}
			/>
		</div>

	</div>
</section>

<style>
	/* =========================================
	   01. SHARED HERO DESIGN TOKENS
	========================================= */

	.hero-section {
		/* Shared dimensions */
		--header-offset: 69px;
		--hero-content-width: 1320px;
		--hero-inline-padding: clamp(16px, 3.6vw, 48px);
		--hero-top-padding: 16px;
		--hero-controls-height: 92px;

		/* Profil theme */
		--hero-background: #041b35;
		--hero-foreground: #ffffff;
		--hero-muted: #b9ccdf;
		--hero-accent: #58c7f4;
		--hero-focus: #58c7f4;
		--hero-border: rgba(255, 255, 255, 0.14);

		/* Carousel controls */
		--control-surface: rgba(255, 255, 255, 0.06);
		--control-active: rgba(255, 255, 255, 0.12);
		--control-hover: rgba(255, 255, 255, 0.09);
		--control-text: #ffffff;
		--control-muted: #b9ccdf;
		--control-progress: #58c7f4;

		/* Quick access */
		--dock-surface: transparent;
		--dock-hover: rgba(255, 255, 255, 0.05);
		--dock-text: #ffffff;
		--dock-muted: #b9ccdf;
		--dock-border: rgba(255, 255, 255, 0.14);
		--dock-icon: #58c7f4;
		--dock-priority: #fca5a5;
		--dock-priority-bg: rgba(239, 68, 68, 0.08);

		position: relative;
		isolation: isolate;

		width: 100%;
		min-width: 0;
		min-height: 100svh;

		box-sizing: border-box;

		margin-top: calc(0px - var(--header-offset));
		padding-top: var(--header-offset);

		overflow: clip;

		font-family: inherit;

		background: var(--hero-background);
		color: var(--hero-foreground);

		transition:
			background-color 300ms ease,
			color 150ms ease;
	}

	/* =========================================
	   02. SOROTAN PORCELAIN THEME

	   Only colors change.
	   Sizes remain identical to Profil.
	========================================= */

	.hero-section.sorotan {
		--hero-background: #f5f5f7;
		--hero-foreground: #0a0a0b;
		--hero-muted: #52525b;
		--hero-accent: #0052cc;
		--hero-focus: #0052cc;
		--hero-border: #e2e2e7;

		/* Carousel controls */
		--control-surface: rgba(255, 255, 255, 0.88);
		--control-active: #f5f5f7;
		--control-hover: #e5e5ea;
		--control-text: #0a0a0b;
		--control-muted: #52525b;
		--control-progress: #0a0a0b;

		/* Quick access */
		--dock-surface: #ffffff;
		--dock-hover: #f5f5f7;
		--dock-text: #0a0a0b;
		--dock-muted: #52525b;
		--dock-border: #e5e5ea;
		--dock-icon: #0a0a0b;
		--dock-priority: #9b0010;
		--dock-priority-bg: #fff6f5;
	}

	/* =========================================
	   03. ADAPTIVE BACKGROUND
	========================================= */

	.hero-ambient {
		position: absolute;
		inset: 0;
		z-index: -1;

		pointer-events: none;

		background:
			radial-gradient(
				ellipse at 76% 43%,
				rgba(12, 65, 112, 0.7),
				transparent 58%
			),
			linear-gradient(
				145deg,
				#04172d,
				#052747
			);

		opacity: 1;

		transition: opacity 300ms ease;
	}

	.sorotan .hero-ambient {
		opacity: 0;
	}

	/* =========================================
	   04. SHARED HERO CONTAINER

	   Both slides:
	   - Same width
	   - Same padding
	   - Same minimum height
	========================================= */

	.hero-shell {
		position: relative;

		display: flex;
		flex-direction: column;

		width: min(100%, var(--hero-content-width));
		min-width: 0;

		min-height: calc(
			100svh - var(--header-offset)
		);

		margin-inline: auto;

		padding:
			var(--hero-top-padding)
			var(--hero-inline-padding)
			0;

		box-sizing: border-box;
	}

	/* =========================================
	   05. EQUAL-SIZE CAROUSEL STAGE

	   Both panels occupy the same grid area.
	   The largest panel determines stage height.
	========================================= */

	.hero-stage {
		position: relative;

		display: grid;
		flex: 1 1 auto;

		grid-template-columns: minmax(0, 1fr);

		align-items: stretch;

		width: 100%;
		min-width: 0;
		min-height: 0;
	}

	/* Inactive panels retain layout dimensions */

	.hero-panel {
		grid-area: 1 / 1;

		display: flex;
		flex-direction: column;

		align-self: stretch;

		width: 100%;
		min-width: 0;
		min-height: 0;

		visibility: hidden;
		opacity: 0;

		pointer-events: none;
		z-index: 0;
	}

	/* Only the active panel is interactive */

	.hero-panel.active {
		visibility: visible;
		opacity: 1;

		pointer-events: auto;
		z-index: 1;

		animation: hero-enter 300ms
			cubic-bezier(.2, 0, 0, 1) both;
	}

	@keyframes hero-enter {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	/* =========================================
	   06. PERSISTENT CAROUSEL CONTROLS
	========================================= */

	.hero-controls-wrapper {
		display: flex;
		flex-shrink: 0;

		align-items: center;
		justify-content: flex-end;

		width: 100%;
		min-width: 0;

		min-height: var(--hero-controls-height);

		padding-block: 16px 20px;

		box-sizing: border-box;
	}

	/* =========================================
	   07. PERSISTENT SERVICE DOCK
	========================================= */

	.hero-dock {
		position: relative;
		isolation: isolate;

		flex-shrink: 0;

		width: 100%;
		min-width: 0;
	}

	/* Full-bleed background without layout shift */

	.hero-dock::before {
		content: '';

		position: absolute;
		inset: 0 -100vw;
		z-index: -1;

		pointer-events: none;

		background: var(--dock-surface);

		transition: background-color 300ms ease;
	}

	/* =========================================
	   08. LARGE DESKTOP
	========================================= */

	@media (min-width: 1280px) {
		.hero-section {
			--header-offset: 79px;
		}
	}

	/* =========================================
	   09. TABLET
	========================================= */

	@media (max-width: 1023px) {
		.hero-section {
			--hero-inline-padding: 24px;
		}
	}

	/* =========================================
	   10. MOBILE
	========================================= */

	@media (max-width: 640px) {
		.hero-section {
			--hero-inline-padding: 16px;
			--hero-top-padding: 16px;
			--hero-controls-height: 80px;
		}

		.hero-controls-wrapper {
			justify-content: stretch;
			padding-block: 12px 16px;
		}

		.hero-dock {
			width: calc(
				100% + var(--hero-inline-padding) * 2
			);

			margin-inline: calc(
				0px - var(--hero-inline-padding)
			);
		}
	}

	/* =========================================
	   11. REDUCED MOTION
	========================================= */

	@media (prefers-reduced-motion: reduce) {
		.hero-section,
		.hero-ambient,
		.hero-dock::before {
			transition: none;
		}

		.hero-panel.active {
			animation: none;
		}
	}

	/* =========================================
	   12. HIGH CONTRAST
	========================================= */

	:global(html[data-high-contrast='true'] #hero :is(a, button):focus-visible) {
		outline: 3px solid var(--hero-focus) !important;
		outline-offset: 3px !important;
	}
</style>

```

---

## src/routes/(beranda)/sections/01-intro/hero-carousel.svelte.ts

Lines: 241 | Size: 4.57 KB

```ts
export const HERO_ROTATE_INTERVAL_MS = 5_000;

export const HERO_SLIDE_LABELS = [
	{ index: '01', label: 'Profil' },
	{ index: '02', label: 'Sorotan' }
] as const;

export function createHeroCarousel(slideCount: number) {
	if (!Number.isInteger(slideCount) || slideCount < 1) {
		throw new Error('Jumlah slide hero tidak valid.');
	}

	let activeIndex = $state(0);
	let elapsed = $state(0);

	let isUserPaused = $state(false);
	let isHovered = $state(false);
	let isFocused = $state(false);
	let isPageHidden = $state(false);
	let isMenuOpen = $state(false);
	let prefersReducedMotion = $state(false);

	let announcement = $state('');

	const progress = $derived(
		Math.min(100, (elapsed / HERO_ROTATE_INTERVAL_MS) * 100)
	);

	const isAutoPlayAllowed = $derived(
		!prefersReducedMotion && slideCount > 1
	);

	const isPaused = $derived(
		!isAutoPlayAllowed ||
			isUserPaused ||
			isHovered ||
			isFocused ||
			isPageHidden ||
			isMenuOpen
	);

	function selectSlide(index: number, manual = true) {
		if (!Number.isInteger(index)) return;

		activeIndex =
			((index % slideCount) + slideCount) % slideCount;

		elapsed = 0;

		if (manual) {
			isUserPaused = true;

			const label =
				HERO_SLIDE_LABELS[activeIndex]?.label ??
				`Slide ${activeIndex + 1}`;

			announcement =
				`Menampilkan ${label}. Rotasi otomatis dijeda.`;
		}
	}

	function nextSlide(manual = true) {
		selectSlide(activeIndex + 1, manual);
	}

	function prevSlide(manual = true) {
		selectSlide(activeIndex - 1, manual);
	}

	function togglePause() {
		if (!isAutoPlayAllowed) return;

		isUserPaused = !isUserPaused;

		announcement = isUserPaused
			? 'Rotasi otomatis hero dijeda.'
			: 'Rotasi otomatis diizinkan kembali.';
	}

	function setHovered(value: boolean) {
		isHovered = value;
	}

	function setFocused(value: boolean) {
		isFocused = value;
	}

	function attachEnvironment(): () => void {
		if (typeof window === 'undefined') {
			return () => {};
		}

		// Reduced motion
		const motionQuery = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		);

		const syncMotion = () => {
			prefersReducedMotion = motionQuery.matches;
		};

		syncMotion();

		motionQuery.addEventListener('change', syncMotion);

		// Page visibility
		const syncVisibility = () => {
			isPageHidden = document.hidden;
		};

		syncVisibility();

		document.addEventListener(
			'visibilitychange',
			syncVisibility
		);

		// Pause when navigation or modal opens
		const syncOverlay = () => {
			isMenuOpen = Boolean(
				document.querySelector(
					'header nav [data-state="open"]'
				) ||
					document.querySelector('dialog[open]') ||
					document.querySelector(
						'[role="dialog"]:not([aria-hidden="true"]):not([hidden])'
					)
			);
		};

		syncOverlay();

		const observer = new MutationObserver(syncOverlay);

		observer.observe(document.body, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: [
				'data-state',
				'open',
				'aria-hidden',
				'hidden'
			]
		});

		let previousTime = performance.now();

		const timer = window.setInterval(() => {
			const now = performance.now();

			const delta = Math.min(
				Math.max(now - previousTime, 0),
				250
			);

			previousTime = now;

			if (isPaused) return;

			elapsed += delta;

			if (elapsed >= HERO_ROTATE_INTERVAL_MS) {
				nextSlide(false);
			}
		}, 100);

		return () => {
			window.clearInterval(timer);

			motionQuery.removeEventListener(
				'change',
				syncMotion
			);

			document.removeEventListener(
				'visibilitychange',
				syncVisibility
			);

			observer.disconnect();
		};
	}

	return {
		get activeIndex() {
			return activeIndex;
		},

		get progress() {
			return progress;
		},

		get isUserPaused() {
			return isUserPaused;
		},

		get isAutoPlayAllowed() {
			return isAutoPlayAllowed;
		},

		get isPaused() {
			return isPaused;
		},

		get announcement() {
			return announcement;
		},

		selectSlide,
		nextSlide,
		prevSlide,
		togglePause,
		setHovered,
		setFocused,
		attachEnvironment
	};
}

export function scheduleImagePreload(
	urls: readonly string[]
): () => void {
	if (typeof window === 'undefined') {
		return () => {};
	}

	const uniqueUrls = [
		...new Set(urls.filter(Boolean))
	];

	const timer = window.setTimeout(() => {
		for (const url of uniqueUrls) {
			const image = new Image();

			image.decoding = 'async';
			image.src = url;
		}
	}, 1200);

	return () => window.clearTimeout(timer);
}
```

---

## src/routes/(beranda)/sections/01-intro/HeroControls.svelte

Lines: 317 | Size: 5.78 KB

```svelte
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

```

---

## src/routes/(beranda)/sections/01-intro/IntroSection.svelte

Lines: 24 | Size: 0.35 KB

```svelte
<script lang="ts">
	import type {
		IntroData
	} from '../../data/01-intro';

	import Hero from './Hero.svelte';

	let { data }: { data: IntroData } = $props();
</script>

<div class="intro-section">
	<Hero
		data={data.hero}
		bento={data.bento}
		quickAccess={data.quickAccess}
	/>
</div>

<style>
	.intro-section {
		width: 100%;
		min-width: 0;
	}
</style>
```

---

## src/lib/accessibility/preferences.svelte.ts

Lines: 212 | Size: 5.23 KB

```ts
/**
 * Reactive Accessibility Preferences State for Balmon Pekanbaru
 * Manages user reading preferences:
 * - Text Size Scaling (100% to 150%)
 * - High Contrast Mode (WCAG 2.2 AA / AAA compliant)
 * - Single Shared Panel State across Desktop & Mobile triggers
 *
 * Implements Svelte 5 Runes ($state, $derived) and SSR-safe persistence.
 */

import { getContext, setContext } from 'svelte';
import {
	type TextSizeLevel,
	type TextSizeOption,
	DEFAULT_TEXT_SIZE,
	getTextSizeOption,
	getNextTextSize,
	getPrevTextSize,
	isValidTextSizeLevel
} from './text-size';

export const ACCESSIBILITY_STORAGE_KEY = 'balmon:accessibility:v1';
export const ACCESSIBILITY_CONTEXT_KEY = Symbol('balmon:accessibility:preferences');

export interface StoredPreferences {
	readonly textSize: TextSizeLevel;
	readonly highContrast: boolean;
}

export class AccessibilityPreferencesState {
	#textSize = $state<TextSizeLevel>(DEFAULT_TEXT_SIZE);
	#highContrast = $state<boolean>(false);
	#panelOpen = $state<boolean>(false);
	#initialized = false;

	constructor() {
		// Constructor remains SSR-safe: does not access localStorage or DOM
	}

	get textSize(): TextSizeLevel {
		return this.#textSize;
	}

	get highContrast(): boolean {
		return this.#highContrast;
	}

	get panelOpen(): boolean {
		return this.#panelOpen;
	}

	set panelOpen(value: boolean) {
		this.#panelOpen = value;
	}

	get currentOption(): TextSizeOption {
		return getTextSizeOption(this.#textSize);
	}

	get scale(): number {
		return this.currentOption.scale;
	}

	get percentage(): number {
		return this.currentOption.percentage;
	}

	get canIncrease(): boolean {
		return this.#textSize !== 'max';
	}

	get canDecrease(): boolean {
		return this.#textSize !== 'normal';
	}

	get isDefault(): boolean {
		return this.#textSize === DEFAULT_TEXT_SIZE && !this.#highContrast;
	}

	/**
	 * Initializes preferences from localStorage and applies them to document.
	 * Must be called in onMount (browser-only).
	 */
	init(): void {
		if (this.#initialized || typeof window === 'undefined') return;
		this.#initialized = true;

		const stored = this.#loadFromStorage();
		if (stored) {
			this.#textSize = stored.textSize;
			this.#highContrast = stored.highContrast;
		}

		if (!this.isDefault) {
			this.#syncToDom();
		}
	}

	setTextSize(level: TextSizeLevel): void {
		if (this.#textSize === level || !isValidTextSizeLevel(level)) return;
		this.#textSize = level;
		this.#persist();
		this.#syncToDom();
	}

	increaseTextSize(): void {
		const next = getNextTextSize(this.#textSize);
		if (next !== this.#textSize) {
			this.setTextSize(next);
		}
	}

	decreaseTextSize(): void {
		const prev = getPrevTextSize(this.#textSize);
		if (prev !== this.#textSize) {
			this.setTextSize(prev);
		}
	}

	setHighContrast(enabled: boolean): void {
		if (this.#highContrast === enabled) return;
		this.#highContrast = Boolean(enabled);
		this.#persist();
		this.#syncToDom();
	}

	toggleHighContrast(): void {
		this.setHighContrast(!this.#highContrast);
	}

	reset(): void {
		this.#textSize = DEFAULT_TEXT_SIZE;
		this.#highContrast = false;
		this.#persist();
		this.#syncToDom();
	}

	openPanel(): void {
		this.#panelOpen = true;
	}

	closePanel(): void {
		this.#panelOpen = false;
	}

	togglePanel(): void {
		this.#panelOpen = !this.#panelOpen;
	}

	#loadFromStorage(): StoredPreferences | null {
		try {
			if (typeof window === 'undefined' || !window.localStorage) return null;
			const raw = localStorage.getItem(ACCESSIBILITY_STORAGE_KEY);
			if (!raw) return null;

			const parsed = JSON.parse(raw) as Record<string, unknown>;
			const textSize = isValidTextSizeLevel(parsed.textSize) ? parsed.textSize : DEFAULT_TEXT_SIZE;
			const highContrast = typeof parsed.highContrast === 'boolean' ? parsed.highContrast : false;

			return { textSize, highContrast };
		} catch {
			// LocalStorage inaccessible or corrupted: gracefully fallback
			return null;
		}
	}

	#persist(): void {
		try {
			if (typeof window === 'undefined' || !window.localStorage) return;
			const payload: StoredPreferences = {
				textSize: this.#textSize,
				highContrast: this.#highContrast
			};
			localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(payload));
		} catch {
			// Storage quota exceeded or disabled: fail silently without crashing UI
		}
	}

	#syncToDom(): void {
		if (typeof document === 'undefined') return;
		const root = document.documentElement;

		// Set typography CSS custom property & data attributes
		root.style.setProperty('--reading-scale', String(this.scale));
		root.setAttribute('data-text-size', this.#textSize);

		if (this.#highContrast) {
			root.setAttribute('data-high-contrast', 'true');
			root.classList.add('high-contrast');
		} else {
			root.removeAttribute('data-high-contrast');
			root.classList.remove('high-contrast');
		}
	}
}

// Global singleton instance for easy cross-component access
export const accessibilityPreferences = new AccessibilityPreferencesState();

export function setAccessibilityContext(
	state: AccessibilityPreferencesState = accessibilityPreferences
): AccessibilityPreferencesState {
	setContext(ACCESSIBILITY_CONTEXT_KEY, state);
	return state;
}

export function getAccessibilityContext(): AccessibilityPreferencesState {
	return (
		getContext<AccessibilityPreferencesState>(ACCESSIBILITY_CONTEXT_KEY) ?? accessibilityPreferences
	);
}

```

---

## src/lib/accessibility/text-size.ts

Lines: 84 | Size: 2.34 KB

```ts
/**
 * Accessible Text Size Scaling System for Balmon Pekanbaru
 * Implements 4-tier user-controlled typography scaling:
 * - normal: 100% (1.0)
 * - large: 115% (1.15)
 * - extra-large: 130% (1.30)
 * - max: 150% (1.50)
 *
 * Adheres strictly to SOLID principles: pure domain logic with zero DOM or storage coupling.
 */

export type TextSizeLevel = 'normal' | 'large' | 'extra-large' | 'max';

export interface TextSizeOption {
	readonly level: TextSizeLevel;
	readonly scale: number;
	readonly percentage: number;
	readonly label: string;
	readonly description: string;
}

export const TEXT_SIZE_OPTIONS: readonly TextSizeOption[] = [
	{
		level: 'normal',
		scale: 1.0,
		percentage: 100,
		label: 'Normal',
		description: 'Ukuran font standar default (100%)'
	},
	{
		level: 'large',
		scale: 1.15,
		percentage: 115,
		label: 'Besar',
		description: 'Ukuran font diperbesar 15% (115%) untuk keterbacaan nyaman'
	},
	{
		level: 'extra-large',
		scale: 1.3,
		percentage: 130,
		label: 'Sangat Besar',
		description:
			'Ukuran font diperbesar 30% (130%) untuk pengguna dengan gangguan penglihatan ringan'
	},
	{
		level: 'max',
		scale: 1.5,
		percentage: 150,
		label: 'Ekstra Besar',
		description: 'Ukuran font maksimum built-in diperbesar 50% (150%)'
	}
] as const;

export const DEFAULT_TEXT_SIZE: TextSizeLevel = 'normal';

const LEVEL_ORDER: readonly TextSizeLevel[] = ['normal', 'large', 'extra-large', 'max'] as const;

export function isValidTextSizeLevel(value: unknown): value is TextSizeLevel {
	return typeof value === 'string' && LEVEL_ORDER.includes(value as TextSizeLevel);
}

export function getTextSizeOption(level: unknown): TextSizeOption {
	if (isValidTextSizeLevel(level)) {
		const found = TEXT_SIZE_OPTIONS.find((opt) => opt.level === level);
		if (found) return found;
	}
	return TEXT_SIZE_OPTIONS[0]; // fallback to 'normal'
}

export function getNextTextSize(current: TextSizeLevel): TextSizeLevel {
	const currentIndex = LEVEL_ORDER.indexOf(current);
	if (currentIndex === -1 || currentIndex >= LEVEL_ORDER.length - 1) {
		return current; // already at max or invalid
	}
	return LEVEL_ORDER[currentIndex + 1];
}

export function getPrevTextSize(current: TextSizeLevel): TextSizeLevel {
	const currentIndex = LEVEL_ORDER.indexOf(current);
	if (currentIndex <= 0) {
		return current; // already at normal or invalid
	}
	return LEVEL_ORDER[currentIndex - 1];
}

```

---

## src/lib/components/accessibility/AccessibilityPanel.svelte

Lines: 215 | Size: 8.2 KB

```svelte
<script lang="ts">
	import { Dialog } from 'bits-ui';
	import { Accessibility, Contrast, RotateCcw, X, ZoomIn, ZoomOut, Check } from '@lucide/svelte';
	import { getAccessibilityContext } from '$lib/accessibility/preferences.svelte';
	import { TEXT_SIZE_OPTIONS, type TextSizeLevel } from '$lib/accessibility/text-size';

	const prefs = getAccessibilityContext();

	let announcement = $state('');

	function handleSetSize(level: TextSizeLevel) {
		prefs.setTextSize(level);
		announcement = `Ukuran teks diatur ke ${prefs.currentOption.label} (${prefs.percentage}%)`;
	}

	function handleIncrease() {
		prefs.increaseTextSize();
		announcement = `Ukuran teks diperbesar ke ${prefs.currentOption.label} (${prefs.percentage}%)`;
	}

	function handleDecrease() {
		prefs.decreaseTextSize();
		announcement = `Ukuran teks diperkecil ke ${prefs.currentOption.label} (${prefs.percentage}%)`;
	}

	function handleToggleContrast() {
		prefs.toggleHighContrast();
		announcement = prefs.highContrast
			? 'Mode kontras tinggi diaktifkan'
			: 'Mode kontras tinggi dinonaktifkan';
	}

	function handleReset() {
		prefs.reset();
		announcement =
			'Pengaturan aksesibilitas dikembalikan ke standar (100% Normal, Kontras Standar)';
	}
</script>

<Dialog.Root bind:open={prefs.panelOpen}>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-[110] bg-[#102531]/40 backdrop-blur-xs transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
		/>

		<Dialog.Content
			class="fixed top-1/2 left-1/2 z-[120] max-h-[90vh] w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DCE7EE] bg-white p-6 shadow-[0_20px_50px_rgba(16,47,70,0.18)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none sm:p-7"
		>
			<!-- Accessible Screen Reader Live Region -->
			<div aria-live="polite" aria-atomic="true" class="sr-only">
				{announcement}
			</div>

			<!-- Header -->
			<div class="flex items-start justify-between gap-4 border-b border-[#E3EBF0] pb-4">
				<div class="flex items-center gap-3">
					<div
						class="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EDF4F8] text-[#006FB4]"
						aria-hidden="true"
					>
						<Accessibility size={22} strokeWidth={2} />
					</div>
					<div>
						<Dialog.Title class="text-base font-bold tracking-tight text-[#102F46] sm:text-lg">
							Pengaturan Aksesibilitas
						</Dialog.Title>
						<Dialog.Description class="text-xs text-[#526977]">
							Sesuaikan ukuran teks dan kontras tampilan
						</Dialog.Description>
					</div>
				</div>

				<Dialog.Close
					aria-label="Tutup pengaturan aksesibilitas"
					class="grid size-11 shrink-0 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-[#F3F7F9] hover:text-primary-navy focus-visible:outline-2 focus-visible:outline-komdigi-blue"
				>
					<X size={18} strokeWidth={2} aria-hidden="true" />
				</Dialog.Close>
			</div>

			<div class="space-y-6 pt-5">
				<!-- SECTION 1: UKURAN TEKS -->
				<div>
					<div class="mb-3 flex items-center justify-between">
						<span class="text-xs font-bold tracking-wider text-[#102F46] uppercase">
							Ukuran Teks
						</span>
						<span
							class="inline-flex items-center rounded-full bg-[#FAF5EB] px-2.5 py-0.5 text-xs font-semibold text-[#936611]"
						>
							{prefs.currentOption.label} ({prefs.percentage}%)
						</span>
					</div>

					<!-- Stepper Controls (A- / A+) -->
					<div class="mb-3 flex items-center gap-2">
						<button
							type="button"
							onclick={handleDecrease}
							disabled={!prefs.canDecrease}
							aria-label="Perkecil ukuran teks"
							class="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE7EE] bg-[#F8FBFD] px-4 text-xs font-semibold text-[#102F46] transition-colors hover:bg-[#EDF4F8] hover:text-[#006FB4] focus-visible:outline-2 focus-visible:outline-[#006FB4] disabled:cursor-not-allowed disabled:opacity-40"
						>
							<ZoomOut size={16} strokeWidth={2} aria-hidden="true" />
							<span>Perkecil (A−)</span>
						</button>

						<button
							type="button"
							onclick={handleIncrease}
							disabled={!prefs.canIncrease}
							aria-label="Perbesar ukuran teks"
							class="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE7EE] bg-[#F8FBFD] px-4 text-xs font-semibold text-[#102F46] transition-colors hover:bg-[#EDF4F8] hover:text-[#006FB4] focus-visible:outline-2 focus-visible:outline-[#006FB4] disabled:cursor-not-allowed disabled:opacity-40"
						>
							<ZoomIn size={16} strokeWidth={2} aria-hidden="true" />
							<span>Perbesar (A+)</span>
						</button>
					</div>

					<!-- Direct 4-Tier Level Selector -->
					<div
						class="grid grid-cols-2 gap-2 sm:grid-cols-4"
						role="radiogroup"
						aria-label="Tingkat ukuran font"
					>
						{#each TEXT_SIZE_OPTIONS as opt (opt.level)}
							{@const isActive = prefs.textSize === opt.level}
							<button
								type="button"
								role="radio"
								aria-checked={isActive}
								onclick={() => handleSetSize(opt.level)}
								class={[
									'flex min-h-[44px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all',
									isActive
										? 'border-[#006FB4] bg-[#EDF4F8] font-bold text-[#006FB4] shadow-xs'
										: 'border-[#DCE7EE] bg-white text-[#526977] hover:border-[#B2D1E5] hover:text-[#102F46]'
								]}
							>
								<span class="text-xs">{opt.label}</span>
								<span class="text-xs opacity-80">{opt.percentage}%</span>
							</button>
						{/each}
					</div>
				</div>

				<!-- SECTION 2: KONTRAS TAMPILAN -->
				<div class="border-t border-[#E3EBF0] pt-5">
					<div class="flex items-center justify-between gap-4">
						<div class="flex items-center gap-3">
							<div
								class="grid size-9 shrink-0 place-items-center rounded-lg bg-[#EDF4F8] text-[#102F46]"
								aria-hidden="true"
							>
								<Contrast size={18} strokeWidth={2} />
							</div>
							<div>
								<span class="block text-sm font-semibold text-[#102F46]"> Kontras Tinggi </span>
								<span class="text-xs text-[#526977]">
									Perjelas batas elemen dan warna teks (WCAG AAA)
								</span>
							</div>
						</div>

						<button
							type="button"
							role="switch"
							aria-checked={prefs.highContrast}
							onclick={handleToggleContrast}
							aria-label="Aktifkan mode kontras tinggi"
							class={[
								'relative inline-flex min-h-[44px] min-w-[56px] shrink-0 items-center rounded-full p-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#006FB4]',
								prefs.highContrast ? 'bg-[#006FB4]' : 'bg-[#DCE7EE]'
							]}
						>
							<span
								class={[
									'grid size-7 place-items-center rounded-full bg-white shadow-xs transition-transform duration-200',
									prefs.highContrast
										? 'translate-x-[20px] text-[#006FB4]'
										: 'translate-x-0 text-[#7A8B95]'
								]}
							>
								{#if prefs.highContrast}
									<Check size={14} strokeWidth={2.5} />
								{/if}
							</span>
						</button>
					</div>
				</div>

				<!-- SECTION 3: ATUR ULANG / RESET -->
				<div class="flex items-center justify-between border-t border-[#E3EBF0] pt-4">
					<button
						type="button"
						onclick={handleReset}
						disabled={prefs.isDefault}
						class="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-xs font-semibold text-[#526977] transition-colors hover:bg-[#F3F7F9] hover:text-[#102F46] focus-visible:outline-2 focus-visible:outline-[#006FB4] disabled:cursor-not-allowed disabled:opacity-40"
					>
						<RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
						<span>Atur Ulang ke Standar</span>
					</button>

					<button
						type="button"
						onclick={() => prefs.closePanel()}
						class="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#102F46] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#006FB4] focus-visible:outline-2 focus-visible:outline-[#006FB4]"
					>
						Selesai
					</button>
				</div>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

```

---

## src/lib/components/organisms/shell/WebsiteFeedbackDialog.svelte

Lines: 116 | Size: 4.77 KB

```svelte
<script lang="ts">
	import { Dialog } from 'bits-ui';
	import {
		ClipboardList,
		Clock3,
		ExternalLink,
		MessageSquareText,
		ShieldCheck,
		X
	} from '@lucide/svelte';
	import { WEBSITE_FEEDBACK_META, WEBSITE_FEEDBACK_URL } from '$lib/config/feedback';

	let { open = $bindable(false) }: { open?: boolean } = $props();

	const highlightIcons = {
		duration: Clock3,
		questions: ClipboardList,
		privacy: ShieldCheck
	} as const;
</script>

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-[110] bg-[#102531]/40 backdrop-blur-xs transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
		/>

		<Dialog.Content
			class="fixed inset-x-0 bottom-0 z-[120] max-h-[88dvh] w-full overflow-y-auto rounded-t-2xl border-t border-[#DCE7EE] bg-white px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgba(16,47,70,0.16)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none sm:inset-auto sm:top-1/2 sm:left-1/2 sm:max-h-[90dvh] sm:w-[calc(100%-2rem)] sm:max-w-[440px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border sm:p-6 sm:shadow-[0_20px_50px_rgba(16,47,70,0.18)] sm:data-ending-style:translate-y-0 sm:data-ending-style:scale-95 sm:data-starting-style:translate-y-0 sm:data-starting-style:scale-95"
		>
			<!-- Header -->
			<div class="flex items-start justify-between gap-4 border-b border-[#E3EBF0] pb-4">
				<div class="flex items-start gap-3">
					<div
						class="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EDF4F8] text-[#006FB4]"
						aria-hidden="true"
					>
						<MessageSquareText size={20} strokeWidth={2} />
					</div>
					<div>
						<p class="text-[0.6875rem] font-bold tracking-[0.12em] text-[#006FB4] uppercase">
							{WEBSITE_FEEDBACK_META.eyebrow}
						</p>
						<Dialog.Title
							class="mt-0.5 text-base font-bold tracking-tight text-[#102F46] sm:text-lg"
						>
							{WEBSITE_FEEDBACK_META.dialogTitle}
						</Dialog.Title>
					</div>
				</div>

				<Dialog.Close
					aria-label={WEBSITE_FEEDBACK_META.closeLabel}
					class="grid size-11 shrink-0 place-items-center rounded-lg text-ink-muted transition-colors duration-160 hover:bg-[#F3F7F9] hover:text-primary-navy focus-visible:outline-2 focus-visible:outline-komdigi-blue motion-reduce:transition-none"
				>
					<X size={18} strokeWidth={2} aria-hidden="true" />
				</Dialog.Close>
			</div>

			<!-- Body -->
			<div class="space-y-4 pt-4">
				<Dialog.Description class="text-sm leading-relaxed text-[#415763]">
					{WEBSITE_FEEDBACK_META.dialogDescription}
				</Dialog.Description>

				<ul
					class="space-y-2.5 rounded-xl border border-[#DCE7EE] bg-[#F8FBFD] p-3.5"
					aria-label="Informasi survei"
				>
					{#each WEBSITE_FEEDBACK_META.highlights as item (item.key)}
						{@const Icon = highlightIcons[item.key]}
						<li class="flex items-start gap-3 text-xs leading-relaxed text-[#415763]">
							<span
								class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-[#EDF4F8] text-[#006FB4]"
								aria-hidden="true"
							>
								<Icon size={14} strokeWidth={2} />
							</span>
							<div>
								<span class="font-semibold text-[#102F46]">{item.label}</span>
								<span class="text-[#526977]"> — {item.detail}</span>
							</div>
						</li>
					{/each}
				</ul>

				<p class="text-xs text-[#526977]">
					{WEBSITE_FEEDBACK_META.externalNotice}
				</p>

				<!-- Actions -->
				<div class="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
					<button
						type="button"
						onclick={() => (open = false)}
						class="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#DCE7EE] bg-white px-4 text-xs font-semibold text-[#102F46] transition-colors duration-160 hover:bg-[#F3F7F9] focus-visible:outline-2 focus-visible:outline-[#006FB4] motion-reduce:transition-none"
					>
						{WEBSITE_FEEDBACK_META.secondaryActionLabel}
					</button>

					<a
						href={WEBSITE_FEEDBACK_URL}
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => (open = false)}
						class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-navy px-5 text-xs font-semibold text-white transition-colors duration-160 hover:bg-komdigi-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7942F] motion-reduce:transition-none"
					>
						<span>{WEBSITE_FEEDBACK_META.primaryActionLabel}</span>
						<ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
						<span class="sr-only"> (buka di tab baru)</span>
					</a>
				</div>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

```

---

## src/lib/motion/config.ts

Lines: 43 | Size: 1.28 KB

```ts
/**
 * Motion System Configuration — Balmon Pekanbaru
 * CSS-first aligned motion tokens adhering to:
 * Apple-like Minimalism × Swiss Editorial Design
 */

export const motionConfig = {
	// Standard durations (in seconds for JS Motion library)
	duration: 0.22, // base duration (220ms)
	durationFast: 0.16, // fast duration (160ms)
	durationSmooth: 0.4, // smooth duration (400ms)
	durationInstant: 0.1, // instant duration (100ms)

	// Spatial translation limits
	distance: 12, // max 12px translation for reveals
	arrowMovement: 2, // 2px micro-interaction
	cardLift: 2, // max 2px card lift
	imageHoverScale: 1.015, // max 1.015 scale
	tapScale: 0.985, // 0.98–0.99 tap feedback

	// Stagger timing
	stagger: 0.04,

	// Curated cubic-bezier curves
	ease: [0.2, 0, 0, 1] as const, // Standard easing
	easeEnter: [0.16, 1, 0.3, 1] as const, // Enter easing
	easeExit: [0.4, 0, 1, 1] as const // Exit easing
};

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

/**
 * Balmon Spectral Page Transition Tokens
 * UX-M8: Calibrated under 250ms total cycle (Doherty Threshold & Motion Frequency Gate)
 */
export const pageTransitionConfig = {
	coverDuration: 0.08,
	drawDuration: 0.08,
	echoGlowDuration: 0.04,
	undrawDuration: 0.06,
	revealDuration: 0.1,
	maxSafetyTimeoutMs: 1200
};

```

---

## src/lib/motion/page-transition.ts

Lines: 425 | Size: 10.71 KB

```ts
/**
 * Balmon Spectral Page Transition Controller
 * Implements GSAP-driven dual-stroke curtain and wave transition:
 * Phase A (Run-In): Curtain covers left-to-right, wave drawn B->N with spectral tracer
 * Phase B (Full Cover): SvelteKit route DOM update synchronization
 * Phase C (Run-After Exit): Wave undrawn B->N with tracer, curtain reveals new page
 * Phase D (Reset): Full cleanup and return to idle state
 *
 * Performance Optimized:
 * - GSAP dynamically imported off critical initial SSR/hydration bundle
 * - 300-point LUT pre-computation deferred to requestIdleCallback
 * - Fallback instant cleanup without requiring GSAP to be parsed
 */

import type { gsap as GsapType } from 'gsap';

export type TransitionPhase = 'idle' | 'covering' | 'covered' | 'revealing';

export interface TransitionElements {
	curtain: HTMLElement;
	crestIn: HTMLElement;
	crestOut: HTMLElement;
	svg: SVGElement;
	mainWave: SVGPathElement;
	echoGlow: SVGPathElement;
	tracerGlow: SVGCircleElement;
	tracerCore: SVGCircleElement;
}

interface LUTPoint {
	x: number;
	y: number;
	color: string;
}

const SAMPLES = 300;

let gsapPromise: Promise<typeof GsapType> | null = null;
let gsapInstance: typeof GsapType | null = null;

export async function getGsap(): Promise<typeof GsapType> {
	if (gsapInstance) return gsapInstance;
	if (!gsapPromise) {
		gsapPromise = import('gsap').then((m) => {
			gsapInstance = (m.gsap || m.default || m) as typeof GsapType;
			return gsapInstance;
		});
	}
	return gsapPromise;
}

/**
 * Preloads GSAP engine in background when user signals navigation intent (hover/focus/touch).
 */
export function preloadTransitionEngine(): void {
	if (typeof window !== 'undefined') {
		void getGsap();
	}
}

type GsapInstance = typeof GsapType;
type GsapTimeline = ReturnType<GsapInstance['timeline']>;

export class PageTransitionController {
	#elements: TransitionElements | null = null;
	#phase: TransitionPhase = 'idle';
	#pathLength = 0;
	#pathLUT: LUTPoint[] = [];
	#activeTimeline: GsapTimeline | null = null;
	#safetyTimer: ReturnType<typeof setTimeout> | null = null;

	get phase(): TransitionPhase {
		return this.#phase;
	}

	get isTransitioning(): boolean {
		return this.#phase !== 'idle';
	}

	init(elements: TransitionElements): void {
		this.#elements = elements;
		this.#pathLength = 2600;
	}

	#ensureLUT(): void {
		if (this.#pathLUT.length > 0 || !this.#elements) return;

		try {
			const { mainWave } = this.#elements;
			this.#pathLength = mainWave.getTotalLength();
			mainWave.style.strokeDasharray = `${this.#pathLength}`;
			mainWave.style.strokeDashoffset = `${this.#pathLength}`;

			this.#pathLUT = new Array(SAMPLES + 1);
			for (let i = 0; i <= SAMPLES; i++) {
				const distance = (i / SAMPLES) * this.#pathLength;
				const pt = mainWave.getPointAtLength(distance);
				const ratio = i / SAMPLES;
				let color = '#0077c8';
				if (ratio > 0.65) color = '#f5a623';
				else if (ratio > 0.42) color = '#d92525';

				this.#pathLUT[i] = { x: pt.x, y: pt.y, color };
			}
		} catch {
			this.#pathLength = 2600;
		}
	}

	/**
	 * Phase 1: Curtain sweeps in and Balmon SVG draws from B to N with spectral tracer.
	 * Resolves once the screen is fully covered and peak bloom has occurred.
	 */
	async cover(): Promise<void> {
		if (!this.#elements) return;

		this.#ensureLUT();
		const gsap = await getGsap();

		// If already transitioning, reset first
		if (this.#activeTimeline) {
			this.#activeTimeline.kill();
		}
		this.#clearSafetyTimer();

		this.#phase = 'covering';
		const { curtain, crestIn, crestOut, mainWave, echoGlow, tracerGlow, tracerCore, svg } =
			this.#elements;

		const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1280;
		const pathLen = this.#pathLength;
		const lut = this.#pathLUT;

		// Arm safety fallback: if reveal() is never called, reset after 4s
		this.#safetyTimer = setTimeout(() => {
			this.reset();
		}, 4000);

		return new Promise((resolve) => {
			// Initial setup for cover
			mainWave.style.strokeDashoffset = `${pathLen}`;
			gsap.set(curtain, { autoAlpha: 1, opacity: 1, clipPath: 'inset(0% 100% 0% 0%)' });
			gsap.set(crestIn, { x: 0, opacity: 1 });
			gsap.set(crestOut, { x: 0, opacity: 0 });
			gsap.set(svg, { opacity: 1, scale: 1 });
			gsap.set(echoGlow, { opacity: 0 });
			gsap.set([tracerGlow, tracerCore], { opacity: 0 });

			const animStateIn = { progress: 0 };

			const tl = gsap.timeline({
				onComplete: () => {
					this.#phase = 'covered';
					resolve();
				}
			});

			this.#activeTimeline = tl;

			// 1. Curtain sweep in from left to right (260ms)
			tl.to(
				curtain,
				{
					clipPath: 'inset(0% 0% 0% 0%)',
					duration: 0.26,
					ease: 'power3.out'
				},
				0
			);

			// Crest line sweeps across the screen
			tl.to(
				crestIn,
				{
					x: screenWidth,
					duration: 0.26,
					ease: 'power3.out'
				},
				0
			);

			tl.set(crestIn, { opacity: 0 });

			// 2. Balmon SVG draws from B to N with tracer (420ms, starting 60ms into curtain sweep)
			tl.to(
				animStateIn,
				{
					progress: 1,
					duration: 0.42,
					ease: 'power2.inOut',
					onStart: () => {
						tracerGlow.style.opacity = '0.9';
						tracerCore.style.opacity = '1';
					},
					onUpdate: () => {
						const currentDist = animStateIn.progress * pathLen;
						mainWave.style.strokeDashoffset = `${pathLen - currentDist}`;

						if (lut.length > 0) {
							const idx = Math.min(SAMPLES, Math.floor(animStateIn.progress * SAMPLES));
							const point = lut[idx];
							if (point) {
								tracerGlow.setAttribute('cx', `${point.x}`);
								tracerGlow.setAttribute('cy', `${point.y}`);
								tracerCore.setAttribute('cx', `${point.x}`);
								tracerCore.setAttribute('cy', `${point.y}`);
								tracerGlow.setAttribute('fill', point.color);
							}
						}
					}
				},
				0.06
			);

			// 3. Peak bloom: echo glow blooms as the word Balmon completes (180ms)
			tl.to(
				echoGlow,
				{
					opacity: 0.85,
					duration: 0.18,
					ease: 'power2.out'
				},
				0.38
			);
		});
	}

	/**
	 * Phase 2: Run-After Exit & Curtain Reveal.
	 * Undraws Balmon wave following tracer, and wipes curtain out to reveal new page.
	 */
	async reveal(): Promise<void> {
		if (!this.#elements) {
			this.#phase = 'idle';
			return;
		}

		this.#ensureLUT();
		const gsap = await getGsap();

		this.#clearSafetyTimer();
		this.#phase = 'revealing';

		const { curtain, crestOut, mainWave, echoGlow, tracerGlow, tracerCore } = this.#elements;
		const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1280;
		const pathLen = this.#pathLength;
		const lut = this.#pathLUT;

		return new Promise((resolve) => {
			const animStateOut = { progress: 0 };

			const tl = gsap.timeline({
				onComplete: () => {
					this.reset();
					resolve();
				}
			});

			this.#activeTimeline = tl;

			// Prepare crest out line
			tl.set(crestOut, { x: 0, opacity: 1 }, 0);

			// Echo glow fades out softly (140ms)
			tl.to(
				echoGlow,
				{
					opacity: 0,
					duration: 0.14,
					ease: 'power2.out'
				},
				0
			);

			// KUNCI: Run-After Exit — wave line is drawn away from B to N (360ms)
			tl.to(
				animStateOut,
				{
					progress: 1,
					duration: 0.36,
					ease: 'power2.in',
					onStart: () => {
						tracerGlow.style.opacity = '0.9';
						tracerCore.style.opacity = '1';
					},
					onUpdate: () => {
						const exitDist = animStateOut.progress * pathLen;
						mainWave.style.strokeDashoffset = `${-exitDist}`;

						if (lut.length > 0) {
							const idx = Math.min(SAMPLES, Math.floor(animStateOut.progress * SAMPLES));
							const point = lut[idx];
							if (point) {
								tracerGlow.setAttribute('cx', `${point.x}`);
								tracerGlow.setAttribute('cy', `${point.y}`);
								tracerCore.setAttribute('cx', `${point.x}`);
								tracerCore.setAttribute('cy', `${point.y}`);
								tracerGlow.setAttribute('fill', point.color);
							}
						}
					}
				},
				0.02
			);

			// Fade tracer at the very end of N
			tl.to(
				[tracerGlow, tracerCore],
				{
					opacity: 0,
					duration: 0.08
				},
				0.32
			);

			// Curtain wipes out revealing new page (320ms, overlapping with wave undraw)
			tl.to(
				curtain,
				{
					clipPath: 'inset(0% 0% 0% 100%)',
					duration: 0.32,
					ease: 'power3.inOut'
				},
				0.16
			);

			// Crest out follows the curtain opening edge
			tl.to(
				crestOut,
				{
					x: screenWidth,
					duration: 0.32,
					ease: 'power3.inOut'
				},
				0.16
			);

			tl.set(crestOut, { opacity: 0 });
		});
	}

	/**
	 * Complete reset back to clean idle state
	 */
	reset(): void {
		this.#clearSafetyTimer();
		if (this.#activeTimeline) {
			this.#activeTimeline.kill();
			this.#activeTimeline = null;
		}

		this.#phase = 'idle';

		if (this.#elements) {
			const { curtain, crestIn, crestOut, mainWave, echoGlow, tracerGlow, tracerCore } =
				this.#elements;

			if (gsapInstance) {
				gsapInstance.set(curtain, { autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)' });
				gsapInstance.set([crestIn, crestOut], { opacity: 0, x: 0 });
				gsapInstance.set([tracerGlow, tracerCore], { opacity: 0 });
				gsapInstance.set(echoGlow, { opacity: 0 });
			} else {
				curtain.style.opacity = '0';
				curtain.style.visibility = 'hidden';
				curtain.style.clipPath = 'inset(0% 100% 0% 0%)';
				crestIn.style.opacity = '0';
				crestIn.style.transform = 'translate3d(0, 0, 0)';
				crestOut.style.opacity = '0';
				crestOut.style.transform = 'translate3d(0, 0, 0)';
				tracerGlow.style.opacity = '0';
				tracerCore.style.opacity = '0';
				echoGlow.style.opacity = '0';
			}

			mainWave.style.strokeDashoffset = `${this.#pathLength}`;
		}
	}

	destroy(): void {
		this.reset();
		this.#elements = null;
		this.#pathLUT = [];
	}

	#clearSafetyTimer(): void {
		if (this.#safetyTimer) {
			clearTimeout(this.#safetyTimer);
			this.#safetyTimer = null;
		}
	}
}

export const pageTransitionController = new PageTransitionController();

/**
 * Evaluates whether a navigation event is eligible for the full spectral curtain transition.
 * Only triggers for true client-side pathname changes.
 * Skips for same-pathname navigations (hash, query only), external URLs, or reduced motion.
 */
export function isTransitionEligible(navigation: {
	from: { url: URL } | null;
	to: { url: URL } | null;
	willUnload?: boolean;
}): boolean {
	if (!navigation.from || !navigation.to) return false;
	if (navigation.willUnload) return false;

	// Check prefers-reduced-motion
	if (typeof window !== 'undefined') {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return false;
	}

	const fromUrl = navigation.from.url;
	const toUrl = navigation.to.url;

	// Must be a different pathname (e.g. / to /profil, /profil to /layanan)
	if (fromUrl.pathname === toUrl.pathname) {
		// Same pathname: hash anchor change or query change only -> skip curtain
		return false;
	}

	return true;
}

```

---

## src/lib/components/motion/PageTransitionOverlay.svelte

Lines: 144 | Size: 4.49 KB

```svelte
<script lang="ts">
	import { onMount } from 'svelte';
	import { pageTransitionController } from '$lib/motion/page-transition';

	let curtainEl: HTMLDivElement;
	let crestInEl: HTMLDivElement;
	let crestOutEl: HTMLDivElement;
	let svgEl: SVGSVGElement;
	let mainWaveEl: SVGPathElement;
	let echoGlowEl: SVGPathElement;
	let tracerGlowEl: SVGCircleElement;
	let tracerCoreEl: SVGCircleElement;

	const balmonPath =
		'M 40,160 Q 70,160 90,160 Q 105,90 120,160 Q 135,230 150,160 L 180,160 L 180,80 C 235,75 250,120 220,150 C 255,160 260,225 190,235 L 180,235 C 190,235 220,235 240,215 C 265,190 280,160 300,160 C 330,160 340,140 370,140 C 330,140 320,230 365,230 C 385,230 395,210 395,185 L 395,235 C 405,235 425,180 435,75 L 435,225 C 435,240 450,240 465,220 L 485,160 L 485,235 C 485,190 515,145 540,150 L 540,235 C 540,190 575,145 600,150 L 600,235 C 615,235 635,200 650,175 C 640,150 675,140 700,150 C 725,160 725,225 685,230 C 655,230 650,185 685,160 C 705,145 725,160 740,190 L 760,160 L 760,235 C 760,185 795,145 825,150 L 825,235 C 845,235 860,160 880,160 Q 900,90 920,160 Q 940,230 960,160 L 1000,160';

	onMount(() => {
		pageTransitionController.init({
			curtain: curtainEl,
			crestIn: crestInEl,
			crestOut: crestOutEl,
			svg: svgEl,
			mainWave: mainWaveEl,
			echoGlow: echoGlowEl,
			tracerGlow: tracerGlowEl,
			tracerCore: tracerCoreEl
		});

		return () => {
			pageTransitionController.destroy();
		};
	});
</script>

<!-- Global Page Transition Overlay (WCAG: aria-hidden decorative curtain) -->
<div
	bind:this={curtainEl}
	id="transition-curtain"
	aria-hidden="true"
	role="presentation"
	tabindex="-1"
	class="curtain-backdrop curtain-dark gpu-accelerated pointer-events-none invisible fixed inset-0 z-[120] flex items-center justify-center opacity-0"
>
	<!-- Bilah Ujung Tirai Masuk (Sweep In) -->
	<div
		bind:this={crestInEl}
		id="crest-in"
		class="pointer-events-none absolute top-0 bottom-0 left-0 w-[4px] opacity-0 shadow-[0_0_24px_rgba(0,119,200,0.9)] will-change-transform"
	>
		<div class="h-full w-full bg-gradient-to-b from-[#0077c8] via-[#d92525] to-[#f5a623]"></div>
	</div>

	<!-- Bilah Ujung Tirai Keluar (Sweep Out / Run-After) -->
	<div
		bind:this={crestOutEl}
		id="crest-out"
		class="pointer-events-none absolute top-0 bottom-0 left-0 w-[4px] opacity-0 shadow-[0_0_24px_rgba(245,166,35,0.9)] will-change-transform"
	>
		<div class="h-full w-full bg-gradient-to-b from-[#f5a623] via-[#d92525] to-[#0077c8]"></div>
	</div>

	<!-- Kontainer Tulisan Gelombang "Balmon" -->
	<div class="relative z-10 flex w-full max-w-4xl items-center justify-center px-6 sm:px-8">
		<svg
			bind:this={svgEl}
			id="balmon-svg"
			viewBox="0 0 1040 320"
			class="gpu-accelerated h-auto w-full overflow-visible"
			preserveAspectRatio="xMidYMid meet"
		>
			<defs>
				<!-- Gradien Spektral Balmon (Biru -> Merah -> Emas) -->
				<linearGradient id="balmonSpectralGrad" x1="0%" y1="0%" x2="100%" y2="0%">
					<stop offset="0%" stop-color="#0077c8" />
					<stop offset="35%" stop-color="#0077c8" />
					<stop offset="52%" stop-color="#d92525" />
					<stop offset="70%" stop-color="#f5a623" />
					<stop offset="100%" stop-color="#f5a623" />
				</linearGradient>
			</defs>

			<!-- Jalur Panduan Kontur Samar -->
			<path
				id="balmon-track"
				class="balmon-wave-path"
				fill="none"
				stroke="rgba(255, 255, 255, 0.12)"
				stroke-width="6"
				d={balmonPath}
			/>

			<!-- Lapisan Pendaran Spektral Ringan -->
			<path
				bind:this={echoGlowEl}
				id="echo-glow"
				class="balmon-wave-path opacity-0"
				fill="none"
				stroke="url(#balmonSpectralGrad)"
				stroke-width="14"
				opacity="0.3"
				d={balmonPath}
			/>

			<!-- Jalur Garis Inti Berwarna "Balmon" -->
			<path
				bind:this={mainWaveEl}
				id="balmon-main-wave"
				class="balmon-wave-path"
				fill="none"
				stroke="url(#balmonSpectralGrad)"
				stroke-width="7"
				d={balmonPath}
			/>

			<!-- Titik Pijar Penunjuk Aliran (Tracer Masuk & Keluar) -->
			<circle bind:this={tracerGlowEl} id="tracer-glow" r="13" fill="#0077c8" opacity="0" />
			<circle bind:this={tracerCoreEl} id="tracer-core" r="4.5" fill="#ffffff" opacity="0" />
		</svg>
	</div>
</div>

<style>
	.balmon-wave-path {
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.gpu-accelerated {
		transform: translateZ(0);
		backface-visibility: hidden;
		perspective: 1000px;
	}

	.curtain-backdrop {
		contain: paint;
		backdrop-filter: blur(12px) saturate(140%);
		-webkit-backdrop-filter: blur(12px) saturate(140%);
		will-change: clip-path;
	}

	.curtain-dark {
		background: rgba(2, 6, 23, 0.88);
	}
</style>

```

---

## src/lib/components/templates/InternalPageTemplate.svelte

Lines: 26 | Size: 0.46 KB

```svelte
<script lang="ts">
	import '$lib/internal.css';
	import type { Snippet } from 'svelte';

	let {
		children,
		widthClass = '',
		as = 'div'
	}: {
		children: Snippet;
		widthClass?: string;
		as?: 'div' | 'article';
	} = $props();
</script>

<div class="internal-page">
	{#if as === 'article'}
		<article class="page-width {widthClass}">
			{@render children()}
		</article>
	{:else}
		<div class="page-width {widthClass}">
			{@render children()}
		</div>
	{/if}
</div>

```

---

## src/lib/components/organisms/shell/navigation.task16.1.test.ts

Lines: 114 | Size: 3.74 KB

```ts
import { describe, it, expect } from 'vitest';
import { navigation, type NavigationChild } from './data/navigation';
import { submenuIcons, type SubmenuIconKey } from './data/navigation-icons';

function getAllSubmenuChildren(): NavigationChild[] {
	const result: NavigationChild[] = [];
	for (const item of navigation) {
		if (item.children) {
			for (const child of item.children) {
				result.push(child);
			}
		}
	}
	return result;
}

describe('Task 16.1 — Navigation Architecture & Submenu Icons Contract', () => {
	it('defines exactly 21 submenu items across all navigation parents', () => {
		const allChildren = getAllSubmenuChildren();
		expect(allChildren).toHaveLength(21);
	});

	it('ensures every child has label, href, and a valid semantic icon key', () => {
		const allChildren = getAllSubmenuChildren();
		for (const child of allChildren) {
			expect(child.label).toBeTruthy();
			expect(child.href).toBeTruthy();
			expect(child.icon).toBeTruthy();
			expect(child.icon in submenuIcons).toBe(true);
			const iconKey = child.icon as SubmenuIconKey;
			expect(submenuIcons[iconKey]).toBeDefined();
		}
	});

	it('verifies exact icon assignments match the Task 16.1 specification', () => {
		const expectedIcons: Record<string, string> = {
			// Profil (6)
			'Profil Balmon': 'landmark',
			'Tentang Balmon': 'info',
			'Visi & Misi': 'target',
			'Tugas & Fungsi': 'list-checks',
			'Struktur Organisasi': 'network',
			'Wilayah Kerja': 'map-pinned',

			// Layanan (7)
			'Semua Layanan': 'layout-grid',
			'Portal Layanan Resmi': 'app-window',
			'Pengukuran Spektrum': 'scan-search',
			Konsultasi: 'messages-square',
			'Sertifikasi Perangkat': 'badge-check',
			FAQ: 'circle-help',
			'Pengaduan Gangguan': 'message-square-warning',

			// Informasi Publik (5)
			'Informasi Publik': 'files',
			PPID: 'folder-open',
			Regulasi: 'scale',
			'Standar Layanan': 'clipboard-check',
			Laporan: 'file-text',

			// Publikasi (3)
			'Portal Publikasi': 'panels-top-left',
			'Berita & Kegiatan': 'newspaper',
			'Edukasi Spektrum': 'book-open'
		};

		const allChildren = getAllSubmenuChildren();
		for (const child of allChildren) {
			expect(child.icon).toBe(expectedIcons[child.label]);
		}
	});

	it('maintains desktop primary menu items without submenu icons', () => {
		for (const item of navigation) {
			expect(item).not.toHaveProperty('icon');
			expect(item.mobileIcon).toBeTruthy();
		}
	});

	it('preserves all canonical URLs and hashes without alteration', () => {
		const hrefs: string[] = [];
		for (const item of navigation) {
			hrefs.push(item.href);
			if (item.children) {
				for (const child of item.children) {
					hrefs.push(child.href);
				}
			}
		}
		expect(hrefs).toContain('/');
		expect(hrefs).toContain('/profil');
		expect(hrefs).toContain('/profil#tentang');
		expect(hrefs).toContain('/profil#visi-misi');
		expect(hrefs).toContain('/profil#tugas-fungsi');
		expect(hrefs).toContain('/profil#struktur-organisasi');
		expect(hrefs).toContain('/#work-region');
		expect(hrefs).toContain('/layanan');
		expect(hrefs).toContain('/layanan#portal-resmi');
		expect(hrefs).toContain('/layanan#pengukuran');
		expect(hrefs).toContain('/layanan#konsultasi');
		expect(hrefs).toContain('/layanan#sertifikasi');
		expect(hrefs).toContain('/layanan#faq');
		expect(hrefs).toContain('/layanan/pengaduan-gangguan');
		expect(hrefs).toContain('/informasi-publik');
		expect(hrefs).toContain('/informasi-publik/ppid');
		expect(hrefs).toContain('/informasi-publik?kategori=regulasi');
		expect(hrefs).toContain('/informasi-publik?kategori=layanan');
		expect(hrefs).toContain('/informasi-publik?kategori=laporan');
		expect(hrefs).toContain('/publikasi');
		expect(hrefs).toContain('/publikasi/berita');
		expect(hrefs).toContain('/edukasi');
		expect(hrefs).toContain('/kontak');
	});
});

```

---

