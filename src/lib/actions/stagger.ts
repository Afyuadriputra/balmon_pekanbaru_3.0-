import { animate, inView } from 'motion';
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

	const originals = items.map(
		({ style }) => [style.opacity, style.transform, style.transition] as const
	);
	let animations: ReturnType<typeof animate>[] = [];
	let stopObserving = () => {};
	let disposed = false;

	const restore = () => {
		items.forEach((item, index) => {
			item.style.opacity = originals[index][0];
			item.style.transform = originals[index][1];
			item.style.transition = originals[index][2];
		});
	};

	const revealNow = () => {
		animations.forEach((animation) => animation.stop());
		stopObserving();
		restore();
	};
	const onPreferenceChange = (event: MediaQueryListEvent) => {
		if (event.matches) revealNow();
	};
	media.addEventListener('change', onPreferenceChange);
	node.addEventListener('focusin', revealNow);

	items.forEach((item) => {
		item.style.opacity = '0';
		item.style.transform = `translateY(${options.distance ?? motionConfig.distance}px)`;
		item.style.transition = 'none';
	});

	stopObserving = inView(
		node,
		() => {
			animations = items.map((item, index) =>
				animate(
					item,
					{ opacity: 1, transform: 'translateY(0px)' },
					{
						duration: motionConfig.duration,
						delay: (options.delay ?? motionConfig.stagger) * index,
						ease: motionConfig.ease
					}
				)
			);
			void Promise.all(animations).then(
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
			animations.forEach((animation) => animation.stop());
			media.removeEventListener('change', onPreferenceChange);
			node.removeEventListener('focusin', revealNow);
			restore();
		}
	};
}
