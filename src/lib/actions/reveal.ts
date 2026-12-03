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
