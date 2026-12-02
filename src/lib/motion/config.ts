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
