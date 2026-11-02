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

		// Defer 300-point LUT computation and GSAP preloading to idle callback
		// This keeps critical path hydration and First Contentful Paint free of SVG geometry work
		if (typeof window !== 'undefined') {
			const schedule =
				typeof window.requestIdleCallback === 'function'
					? window.requestIdleCallback
					: (cb: () => void) => setTimeout(cb, 200);

			schedule(() => {
				this.#ensureLUT();
				void getGsap();
			});
		}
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
