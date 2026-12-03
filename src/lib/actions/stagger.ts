import { motionConfig, reducedMotionQuery } from '../motion/config';

type StaggerOptions = {
	selector?: string;
	delay?: number;
	distance?: number;
};

export function stagger(node: HTMLElement, options: StaggerOptions = {}) {
	const items = Array.from(
		node.querySelectorAll<HTMLElement>(options.selector ?? '[data-motion-item]')
	);
	if (!items.length) return;

	const media = window.matchMedia(reducedMotionQuery);
	if (media.matches) return;

	let animations: Animation[] = [];
	let disposed = false;

	const revealNow = () => {
		observer.disconnect();
		animations.forEach((a) => a.cancel());
		animations = [];
	};
	const onPreferenceChange = (event: MediaQueryListEvent) => {
		if (event.matches) revealNow();
	};
	media.addEventListener('change', onPreferenceChange);
	node.addEventListener('focusin', revealNow);

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry?.isIntersecting) return;
			observer.disconnect();
			if (disposed) return;

			const dist = options.distance ?? motionConfig.distance;
			const dur = Math.round(motionConfig.duration * 1000);
			const staggerMs = Math.round((options.delay ?? motionConfig.stagger) * 1000);
			const easing = `cubic-bezier(${motionConfig.ease.join(',')})`;

			animations = items
				.filter(() => typeof HTMLElement.prototype.animate === 'function')
				.map((item, index) =>
					item.animate(
						[
							{ opacity: 0, transform: `translateY(${dist}px)` },
							{ opacity: 1, transform: 'translateY(0px)' }
						],
						{
							duration: dur,
							delay: staggerMs * index,
							easing,
							fill: 'backwards'
						}
					)
				);
		},
		{ threshold: 0.15, rootMargin: '50px' }
	);

	observer.observe(node);

	return {
		destroy() {
			disposed = true;
			observer.disconnect();
			animations.forEach((a) => a.cancel());
			media.removeEventListener('change', onPreferenceChange);
			node.removeEventListener('focusin', revealNow);
		}
	};
}
