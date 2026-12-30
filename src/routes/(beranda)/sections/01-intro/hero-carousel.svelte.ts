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