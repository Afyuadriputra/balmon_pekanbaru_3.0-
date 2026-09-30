<script lang="ts">
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import Lenis from 'lenis';
	import '../app.css';

	import Navbar from './_shell/Navbar.svelte';
	import MobileNav from './_shell/MobileNav.svelte';
	import Footer from './_shell/Footer.svelte';

	let { children } = $props();

	let heroMode = $state(page.url.pathname === '/');
	const isErrorPage = $derived(page.status >= 400);

	onMount(() => {
		const lenis = new Lenis({
			autoRaf: true,
			anchors: true,
			smoothWheel: true,
			wheelMultiplier: 0.9,
			respectReducedMotion: true
		});

		return () => lenis.destroy();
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
