export const HERO_ROTATE_INTERVAL_MS = 10_000;

export const HERO_SLIDE_LABELS = [
	{ index: '01', label: 'Profil' },
	{ index: '02', label: 'Sorotan' }
] as const;

export function createHeroCarousel(slideCount: number) {
	let activeIndex = $state(0);
	let isUserPaused = $state(false);
	let isHovered = $state(false);
	let isFocused = $state(false);
	let isPageHidden = $state(false);
	let isMenuOpen = $state(false);
	let prefersReducedMotion = $state(false);
	let cycleKey = $state(0);
	let announcement = $state('');

	const isAutoPlayAllowed = $derived(!prefersReducedMotion && slideCount > 1);
	const isPaused = $derived(
		!isAutoPlayAllowed || isUserPaused || isHovered || isFocused || isPageHidden || isMenuOpen
	);

	function hasOpenOverlay(): boolean {
		return Boolean(
			document.querySelector('header nav [data-state="open"]') ||
				document.querySelector('[role="dialog"]')
		);
	}

	function selectSlide(index: number, manual = true) {
		const next = ((index % slideCount) + slideCount) % slideCount;
		activeIndex = next;
		cycleKey += 1;

		if (manual) {
			isUserPaused = true;
			const label = HERO_SLIDE_LABELS[next]?.label ?? `Slide ${next + 1}`;
			announcement = `Menampilkan ${label}. Rotasi otomatis dijeda.`;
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
		if (!isUserPaused) {
			cycleKey += 1;
		}
		announcement = isUserPaused ? 'Rotasi otomatis hero dijeda.' : 'Rotasi otomatis hero dilanjutkan.';
	}

	function setHovered(value: boolean) {
		isHovered = value;
	}

	function setFocused(value: boolean) {
		isFocused = value;
	}

	function handleCycleComplete() {
		if (typeof document !== 'undefined' && hasOpenOverlay()) {
			isMenuOpen = true;
			return;
		}
		if (isPaused || !isAutoPlayAllowed) return;
		activeIndex = (activeIndex + 1) % slideCount;
		cycleKey += 1;
	}

	function attachEnvironment(): () => void {
		if (typeof window === 'undefined' || typeof document === 'undefined') {
			return () => {};
		}

		const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		const syncMotion = () => {
			prefersReducedMotion = motionQuery.matches;
		};
		syncMotion();
		motionQuery.addEventListener('change', syncMotion);

		const syncVisibility = () => {
			isPageHidden = document.hidden;
		};
		syncVisibility();
		document.addEventListener('visibilitychange', syncVisibility);

		const syncOverlay = () => {
			isMenuOpen = hasOpenOverlay();
		};
		syncOverlay();

		const headerObserver = new MutationObserver(syncOverlay);
		for (const header of document.querySelectorAll('header')) {
			headerObserver.observe(header, {
				subtree: true,
				attributes: true,
				attributeFilter: ['data-state']
			});
		}

		const bodyObserver = new MutationObserver(syncOverlay);
		bodyObserver.observe(document.body, { childList: true });

		return () => {
			motionQuery.removeEventListener('change', syncMotion);
			document.removeEventListener('visibilitychange', syncVisibility);
			headerObserver.disconnect();
			bodyObserver.disconnect();
		};
	}

	return {
		get activeIndex() {
			return activeIndex;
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
		get cycleKey() {
			return cycleKey;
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
		handleCycleComplete,
		attachEnvironment
	};
}

export function scheduleImagePreload(urls: readonly string[]): () => void {
	if (typeof window === 'undefined') return () => {};

	const uniqueUrls = [...new Set(urls.filter(Boolean))];
	if (uniqueUrls.length === 0) return () => {};

	let cancelled = false;
	const run = () => {
		if (cancelled) return;
		for (const url of uniqueUrls) {
			const img = new Image();
			img.decoding = 'async';
			img.src = url;
		}
	};

	const win = window as Window & {
		requestIdleCallback?: (callback: () => void, options?: { timeout?: number }) => number;
		cancelIdleCallback?: (id: number) => void;
	};

	if (typeof win.requestIdleCallback === 'function') {
		const idleId = win.requestIdleCallback(run, { timeout: 3000 });
		return () => {
			cancelled = true;
			win.cancelIdleCallback?.(idleId);
		};
	}

	const timerId = window.setTimeout(run, 2200);
	return () => {
		cancelled = true;
		window.clearTimeout(timerId);
	};
}