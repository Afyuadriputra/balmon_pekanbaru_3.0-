import { motionConfig, reducedMotionQuery } from '../motion/config';

type RevealOptions = {
	distance?: number;
	duration?: number;
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	if (typeof window === 'undefined') return;
	const media = window.matchMedia(reducedMotionQuery);
	if (media.matches) return;

	let animation: { stop: () => void } | undefined;
	let disposed = false;

	const revealNow = () => {
		observer.disconnect();
		animation?.stop();
		node.style.opacity = '';
		node.style.transform = '';
		node.style.transition = '';
	};

	node.addEventListener('focusin', revealNow, { once: true });

	const observer = new IntersectionObserver(
		async ([entry]) => {
			if (!entry?.isIntersecting) return;
			observer?.disconnect();
			if (disposed) return;

			// Set initial offset right before animation starts to avoid layout thrashing on initial load
			node.style.opacity = '0';
			node.style.transform = `translateY(${options.distance ?? motionConfig.distance}px)`;
			node.style.transition = 'none';

			try {
				const { animate } = await import('motion');
				if (disposed) return;
				animation = animate(
					node,
					{ opacity: 1, transform: 'translateY(0px)' },
					{
						duration: options.duration ?? motionConfig.duration,
						ease: motionConfig.ease
					}
				);
				await animation;
				if (!disposed) revealNow();
			} catch {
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
			animation?.stop();
			revealNow();
		}
	};
}
