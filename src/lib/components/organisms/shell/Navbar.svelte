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

	let { heroMode = false } = $props<{ heroMode?: boolean }>();
	const prefs = getAccessibilityContext();

	const trigger =
		'group relative inline-flex h-11 items-center gap-1.5 rounded-lg px-2.5 text-[0.8125rem] font-semibold whitespace-nowrap transition-[color,background-color] duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 2xl:px-3.5 2xl:text-sm';

	function isActive(href: string) {
		const target = new URL(href, page.url);
		if (target.pathname !== page.url.pathname) return false;
		if (target.hash) return target.hash === page.url.hash;
		if (target.search)
			return (
				browser &&
				[...target.searchParams].every(([key, value]) => page.url.searchParams.get(key) === value)
			);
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
</script>

<header
	class={[
		'sticky top-0 z-50 hidden w-full overflow-x-clip border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none xl:block',
		heroMode
			? 'border-transparent bg-transparent shadow-none backdrop-blur-none'
			: 'border-[#E3EBF0] bg-white/95 shadow-[0_4px_18px_rgba(16,47,70,.035)] backdrop-blur-xl'
	]}
>
	<nav
		aria-label="Navigasi utama"
		data-sveltekit-preload-data="hover"
		class="mx-auto flex h-[78px] w-full max-w-[1680px] items-center gap-3 px-4 2xl:gap-6 2xl:px-10"
	>
		<!-- Brand -->
		<div class="w-[260px] shrink-0 2xl:w-[300px]">
			<Brand {heroMode} />
		</div>

		<!-- Navigation -->
		<div class="ml-auto flex min-w-0 items-center gap-2 2xl:gap-4">
			<NavigationMenu.Root class="relative" delayDuration={120} skipDelayDuration={200}>
				<NavigationMenu.List class="flex items-center gap-0.5">
					{#each navigation as item (item.label)}
						<NavigationMenu.Item value={item.label}>
							{#if item.children}
								<NavigationMenu.Trigger
									aria-current={isItemActive(item) ? 'page' : undefined}
									class={[
										trigger,

										heroMode
											? 'text-white/85 hover:bg-white/10 hover:text-white focus-visible:ring-white/30 data-[state=open]:bg-white/10 data-[state=open]:text-white'
											: 'text-[#526775] hover:bg-[#F3F7F9] hover:text-[#123F69] focus-visible:ring-[#006FB4]/30 data-[state=open]:bg-[#F1F6F9] data-[state=open]:text-[#123F69]',

										isItemActive(item) ? (heroMode ? 'text-white' : 'text-[#123F69]') : ''
									]}
								>
									{item.label}

									<ChevronDown
										size={14}
										strokeWidth={1.8}
										class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-data-[state=open]:rotate-180 motion-reduce:transition-none"
									/>

									{#if isItemActive(item)}
										<span
											class={[
												'absolute inset-x-2.5 bottom-0 h-0.5 rounded-full transition-colors duration-200',
												heroMode ? 'bg-[#E5A93C]' : 'bg-[#9E6910]'
											]}
											aria-hidden="true"
										></span>
									{/if}
								</NavigationMenu.Trigger>

								<MegaMenu {item} {isActive} />
							{:else}
								<NavigationMenu.Link
									href={item.href}
									active={isActive(item.href)}
									aria-current={isActive(item.href) ? 'page' : undefined}
									class={[
										trigger,

										heroMode
											? 'text-white/85 hover:bg-white/10 hover:text-white focus-visible:ring-white/30'
											: 'text-[#526775] hover:bg-[#F3F7F9] hover:text-[#123F69] focus-visible:ring-[#006FB4]/30',

										isActive(item.href) ? (heroMode ? 'text-white' : 'text-[#123F69]') : ''
									]}
								>
									{item.label}

									{#if isActive(item.href)}
										<span
											class={[
												'absolute inset-x-2.5 bottom-0 h-0.5 rounded-full transition-colors duration-200',
												heroMode ? 'bg-[#E5A93C]' : 'bg-[#9E6910]'
											]}
											aria-hidden="true"
										></span>
									{/if}
								</NavigationMenu.Link>
							{/if}
						</NavigationMenu.Item>
					{/each}
				</NavigationMenu.List>

				<!-- Mega viewport -->
				<div class="absolute top-full right-0 z-[70] pt-2">
					<NavigationMenu.Viewport
						class="relative h-[var(--bits-navigation-menu-viewport-height)] w-[var(--bits-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-[20px] transition-[width,height] duration-200"
					/>
				</div>
			</NavigationMenu.Root>

			<!-- Divider -->
			<div
				class={[
					'h-7 w-px transition-colors duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none',
					heroMode ? 'bg-white/20' : 'bg-[#E0E8ED]'
				]}
				aria-hidden="true"
			></div>

			<!-- Accessibility Trigger Button -->
			<button
				type="button"
				onclick={() => prefs.togglePanel()}
				aria-label="Pengaturan Aksesibilitas"
				aria-haspopup="dialog"
				aria-expanded={prefs.panelOpen}
				class={[
					'relative inline-flex h-11 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-[color,background-color,border-color] duration-200 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none',
					heroMode
						? 'border-white/20 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/30'
						: 'border-[#DCE7EE] bg-[#F8FBFD] text-[#102F46] hover:border-[#006FB4] hover:bg-[#EDF4F8] hover:text-[#006FB4] focus-visible:ring-[#006FB4]/30'
				]}
			>
				<Accessibility size={16} strokeWidth={2} aria-hidden="true" />
				<span class="hidden 2xl:inline">Aksesibilitas</span>
				{#if !prefs.isDefault}
					<span
						class="size-2 rounded-full bg-[#C7942F]"
						title="Preferensi aktif ({prefs.percentage}%)"
					></span>
				{/if}
			</button>

			<!-- Priority -->
			<ComplaintCTA compact />
		</div>
	</nav>
</header>
