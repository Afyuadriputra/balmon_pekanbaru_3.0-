<script lang="ts">
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import type Lenis from 'lenis';
	import '@fontsource-variable/noto-sans';
	import '../app.css';

	import Navbar from './_shell/Navbar.svelte';
	import MobileNav from './_shell/MobileNav.svelte';
	import Footer from './_shell/Footer.svelte';

	let { children } = $props();

	let heroMode = $state(page.url.pathname === '/');
	const isErrorPage = $derived(page.status >= 400);

	onMount(() => {
		const desktop = window.matchMedia('(min-width: 1024px)');
		let lenis: Lenis | undefined;
		let loading = false;
		let disposed = false;

		async function updateScroll() {
			if (!desktop.matches) {
				lenis?.destroy();
				lenis = undefined;
				return;
			}

			if (lenis || loading) return;
			loading = true;
			try {
				const { default: Lenis } = await import('lenis');
				if (disposed || !desktop.matches) return;
				lenis = new Lenis({
					autoRaf: true,
					anchors: true,
					smoothWheel: true,
					wheelMultiplier: 0.9,
					respectReducedMotion: true
				});
			} finally {
				loading = false;
			}
		}

		const onChange = () => void updateScroll();
		desktop.addEventListener('change', onChange);
		void updateScroll();

		return () => {
			disposed = true;
			desktop.removeEventListener('change', onChange);
			lenis?.destroy();
		};
	});

	$effect(() => {
		const pathname = page.url.pathname;
		let observer: IntersectionObserver | undefined;
		let frame = 0;

		heroMode = pathname === '/';
		if (pathname !== '/') return;

		frame = requestAnimationFrame(() => {
			const hero = document.querySelector<HTMLElement>('#hero');

			if (!hero) {
				heroMode = false;
				return;
			}

			observer = new IntersectionObserver(
				([entry]) => {
					heroMode = entry.isIntersecting && entry.intersectionRatio > 0.08;
				},
				{ threshold: [0, 0.08, 1] }
			);

			observer.observe(hero);
		});

		return () => {
			cancelAnimationFrame(frame);
			observer?.disconnect();
		};
	});
</script>

<Navbar {heroMode} />
<MobileNav {heroMode} />

<main>
	{@render children()}
</main>

{#if !isErrorPage}
	<Footer />
{/if}
