import { animate, inView } from 'motion';
import { motionConfig, reducedMotionQuery } from '../motion/config';

type RevealOptions = {
	distance?: number;
	duration?: number;
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const media = window.matchMedia(reducedMotionQuery);
	if (media.matches) return;

	const originalOpacity = node.style.opacity;
	const originalTransform = node.style.transform;
	const originalTransition = node.style.transition;
	let animation: ReturnType<typeof animate> | undefined;
	let stopObserving = () => {};
	let disposed = false;

	const restore = () => {
		node.style.opacity = originalOpacity;
		node.style.transform = originalTransform;
		node.style.transition = originalTransition;
	};

	const revealNow = () => {
		animation?.stop();
		stopObserving();
		restore();
	};

	const onPreferenceChange = (event: MediaQueryListEvent) => {
		if (event.matches) revealNow();
	};
	media.addEventListener('change', onPreferenceChange);
	node.addEventListener('focusin', revealNow);

	node.style.opacity = '0';
	node.style.transform = `translateY(${options.distance ?? motionConfig.distance}px)`;
	node.style.transition = 'none';

	stopObserving = inView(
		node,
		() => {
			animation = animate(
				node,
				{ opacity: 1, transform: 'translateY(0px)' },
				{
					duration: options.duration ?? motionConfig.duration,
					ease: motionConfig.ease
				}
			);
			void animation.then(
				() => {
					if (!disposed) restore();
				},
				() => {}
			);
		},
		{ amount: 0.15 }
	);

	return {
		destroy() {
			disposed = true;
			stopObserving();
			animation?.stop();
			media.removeEventListener('change', onPreferenceChange);
			node.removeEventListener('focusin', revealNow);
			restore();
		}
	};
}
