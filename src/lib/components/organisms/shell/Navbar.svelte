<script lang="ts">
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { NavigationMenu } from 'bits-ui';
	import { ChevronDown, Accessibility } from '@lucide/svelte';
	import { getAccessibilityContext } from '$lib/accessibility/preferences.svelte';

	import { navigation } from './data/navigation';
	import Brand from '$lib/components/molecules/Brand.svelte';
	import MegaMenu from './MegaMenu.svelte';
	import ComplaintCTA from '$lib/components/atoms/ComplaintCTA.svelte';

	let { heroMode = false }: { heroMode?: boolean } = $props();

	const prefs = getAccessibilityContext();
	let headerEl = $state<HTMLElement | null>(null);
	let scrolled = $state(false);
	const effectiveHero = $derived(heroMode && !scrolled);

	const triggerBase =
		'group relative inline-flex h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold whitespace-nowrap transition-[color,background-color] duration-150 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none 2xl:px-3.5';

	// [1] Sinkronisasi Hero Mode agar navbar tidak tetap transparan di atas konten
	$effect(() => {
		if (!browser || !heroMode) {
			scrolled = false;
			return;
		}
		let raf = 0;
		const sync = () => {
			raf = 0;
			const hero = document.getElementById('hero');
			const limit = headerEl?.getBoundingClientRect().height ?? 78;
			scrolled = hero ? hero.getBoundingClientRect().bottom <= limit : window.scrollY > 24;
		};
		const onScroll = () => (raf ||= requestAnimationFrame(sync));
		sync();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			if (raf) cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	// [2] Deteksi Rute Aktif (aman untuk prerender SSR)
	function isActive(href: string) {
		const target = new URL(href, page.url);
		if (target.pathname !== page.url.pathname) return false;
		if (target.hash) return target.hash === page.url.hash;
		if (target.search) {
			return (
				browser &&
				[...target.searchParams].every(([key, value]) => page.url.searchParams.get(key) === value)
			);
		}
		return !page.url.hash && (!browser || !page.url.searchParams.has('kategori'));
	}

	function isItemActive(item: (typeof navigation)[number]) {
		const path = page.url.pathname;
		if (item.href === '/') return path === '/';
		return (
			path === item.href ||
			path.startsWith(item.href + '/') ||
			(item.href === '/publikasi' && path === '/edukasi')
		);
	}

	const triggerClass = (active: boolean) => [
		triggerBase,
		effectiveHero
			? 'text-white/85 hover:bg-white/12 hover:text-white focus-visible:ring-white/40 data-[state=open]:bg-white/12 data-[state=open]:text-white'
			: 'text-ink-muted hover:bg-surface-soft hover:text-ink-primary focus-visible:ring-komdigi-royal/35 data-[state=open]:bg-surface-ice data-[state=open]:text-ink-primary',
		active && (effectiveHero ? 'text-white' : 'text-ink-primary')
	];
</script>

<header
	bind:this={headerEl}
	class={[
		'sticky top-0 z-50 hidden w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none xl:block',
		effectiveHero
			? 'border-transparent bg-transparent shadow-none backdrop-blur-none'
			: 'border-border-light bg-white/95 shadow-[0_4px_20px_-14px_rgba(16,47,70,.2)] backdrop-blur-md'
	]}
>
	<nav
		aria-label="Navigasi utama"
		data-sveltekit-preload-data="hover"
		class="mx-auto flex h-[78px] w-full max-w-[1680px] items-center gap-3 px-4 2xl:gap-6 2xl:px-10"
	>
		<!-- [A] Identitas Brand -->
		<div class="w-[330px] shrink-0 2xl:w-[370px]">
			<Brand heroMode={effectiveHero} />
		</div>

		<!-- [B] Menu Utama & Utilitas -->
		<div class="ml-auto flex min-w-0 items-center gap-2 2xl:gap-4">
			<NavigationMenu.Root class="relative" delayDuration={140} skipDelayDuration={250}>
				<NavigationMenu.List class="flex items-center gap-0.5">
					{#each navigation as item (item.label)}
						{@const active = item.children ? isItemActive(item) : isActive(item.href)}
						<NavigationMenu.Item value={item.label}>
							{#if item.children}
								<NavigationMenu.Trigger
									aria-current={active ? 'page' : undefined}
									class={triggerClass(active)}
								>
									<span>{item.label}</span>
									<ChevronDown
										size={14}
										strokeWidth={1.85}
										class="transition-transform duration-150 ease-[cubic-bezier(.2,0,0,1)] group-data-[state=open]:rotate-180 motion-reduce:transition-none"
										aria-hidden="true"
									/>
									<span
										class={[
											'pointer-events-none absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full transition-transform duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
											effectiveHero ? 'bg-[#E5A93C]' : 'bg-institutional-gold',
											active
												? 'scale-x-100'
												: 'scale-x-0 group-hover:scale-x-100 group-data-[state=open]:scale-x-100'
										]}
										aria-hidden="true"
									></span>
								</NavigationMenu.Trigger>

								<MegaMenu {item} {isActive} />
							{:else}
								<NavigationMenu.Link
									href={item.href}
									{active}
									aria-current={active ? 'page' : undefined}
									class={triggerClass(active)}
								>
									<span>{item.label}</span>
									<span
										class={[
											'pointer-events-none absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full transition-transform duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
											effectiveHero ? 'bg-[#E5A93C]' : 'bg-institutional-gold',
											active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
										]}
										aria-hidden="true"
									></span>
								</NavigationMenu.Link>
							{/if}
						</NavigationMenu.Item>
					{/each}
				</NavigationMenu.List>

				<!-- [C] Viewport Tunggal (border & shadow menyatu agar transisi mulus) -->
				<div class="absolute top-full right-0 z-[70] max-w-[calc(100vw-2rem)] pt-2">
					<NavigationMenu.Viewport
						class="relative h-[var(--bits-navigation-menu-viewport-height)] w-[var(--bits-navigation-menu-viewport-width)] origin-top-right overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[0_20px_48px_-16px_rgba(16,47,70,.16)] transition-[width,height,opacity,transform] duration-200 ease-[cubic-bezier(.2,0,0,1)] data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 data-[state=open]:opacity-100 data-ending-style:scale-[0.985] data-ending-style:opacity-0 data-starting-style:scale-[0.985] data-starting-style:opacity-0 motion-reduce:transition-none"
					/>
				</div>
			</NavigationMenu.Root>

			<span
				class={[
					'h-6 w-px transition-colors duration-200 motion-reduce:transition-none',
					effectiveHero ? 'bg-white/20' : 'bg-border-light'
				]}
				aria-hidden="true"
			></span>

			<button
				type="button"
				onclick={() => prefs.togglePanel()}
				aria-label="Pengaturan Aksesibilitas"
				aria-haspopup="dialog"
				aria-expanded={prefs.panelOpen}
				class={[
					'relative inline-flex h-11 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none active:scale-[.97] motion-reduce:transition-none',
					effectiveHero
						? 'border-white/25 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/40'
						: 'border-border-subtle bg-section-bg text-ink-primary hover:border-komdigi-royal/40 hover:bg-surface-ice hover:text-komdigi-royal focus-visible:ring-komdigi-royal/35'
				]}
			>
				<Accessibility size={16} strokeWidth={2} aria-hidden="true" />
				<span class="hidden 2xl:inline">Aksesibilitas</span>
				{#if !prefs.isDefault}
					<span
						class="absolute top-1.5 right-1.5 size-2 rounded-full bg-institutional-gold 2xl:static"
						title="Preferensi aktif ({prefs.percentage}%)"
						aria-hidden="true"
					></span>
				{/if}
			</button>

			<ComplaintCTA compact />
		</div>
	</nav>
</header>