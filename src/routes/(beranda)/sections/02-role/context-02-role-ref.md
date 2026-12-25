### `src/app.css`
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

### `src/lib/actions/reveal.ts`
```ts
import { motionConfig, reducedMotionQuery } from '../motion/config';

type RevealOptions = {
	distance?: number;
	duration?: number;
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	if (typeof window === 'undefined') return;
	if (window.matchMedia(reducedMotionQuery).matches) return;

	let animation: Animation | undefined;
	let disposed = false;

	const revealNow = () => {
		observer.disconnect();
		animation?.cancel();
		node.style.opacity = '';
		node.style.transform = '';
	};

	node.addEventListener('focusin', revealNow, { once: true });

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry?.isIntersecting) return;
			observer.disconnect();
			if (disposed) return;

			const dist = options.distance ?? motionConfig.distance;
			const dur = Math.round((options.duration ?? motionConfig.duration) * 1000);
			const easing = `cubic-bezier(${motionConfig.ease.join(',')})`;

			if (typeof node.animate === 'function') {
				animation = node.animate(
					[
						{ opacity: 0, transform: `translateY(${dist}px)` },
						{ opacity: 1, transform: 'translateY(0px)' }
					],
					{ duration: dur, easing, fill: 'none' }
				);
				animation.onfinish = () => {
					if (!disposed) revealNow();
				};
				animation.oncancel = () => {
					if (!disposed) revealNow();
				};
			} else {
				revealNow();
			}
		},
		{ threshold: 0.1, rootMargin: '50px' }
	);

	observer.observe(node);

	return {
		destroy() {
			disposed = true;
			observer.disconnect();
			animation?.cancel();
		}
	};
}
```

