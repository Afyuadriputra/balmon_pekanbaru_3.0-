<script lang="ts">
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { NavigationMenu } from 'bits-ui';
	import { ChevronDown } from '@lucide/svelte';

	import { navigation } from './data/navigation';
	import Brand from './Brand.svelte';
	import MegaMenu from './MegaMenu.svelte';
	import ComplaintCTA from './ComplaintCTA.svelte';

	let { heroMode = false } = $props<{ heroMode?: boolean }>();

	const trigger =
		'group relative inline-flex h-11 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 2xl:px-3 2xl:text-[12.5px]';

	function isActive(href: string) {
		const target = new URL(href, page.url);
		if (target.pathname !== page.url.pathname) return false;
		if (target.hash) return target.hash === page.url.hash;
		if (target.search) return browser && [...target.searchParams].every(([key, value]) => page.url.searchParams.get(key) === value);
		return !page.url.hash && (!browser || !page.url.searchParams.has('kategori'));
	}

	function isItemActive(item: (typeof navigation)[number]) {
		const path = page.url.pathname;
		if (item.href === '/') return path === '/';
		return path === item.href || path.startsWith(item.href + '/') ||
			(item.href === '/publikasi' && path === '/edukasi');
	}

</script>

<header
	class={[
		'sticky top-0 z-50 hidden w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 xl:block',
		heroMode
			? 'border-transparent bg-transparent shadow-none backdrop-blur-none'
			: 'border-[#E3EBF0] bg-white/95 shadow-[0_4px_18px_rgba(16,47,70,.035)] backdrop-blur-xl'
	]}
>
	<nav
		aria-label="Navigasi utama"
		data-sveltekit-preload-data="hover"
		class="mx-auto flex h-[78px] w-full max-w-[1680px] items-center gap-6 px-6 2xl:px-10"
	>
		<!-- Brand -->
		<div class="w-[300px] shrink-0">
			<Brand {heroMode} />
		</div>

		<!-- Navigation -->
		<div class="ml-auto flex min-w-0 items-center gap-4">
			<NavigationMenu.Root
				class="relative"
				delayDuration={120}
				skipDelayDuration={200}
			>
				<NavigationMenu.List class="flex items-center gap-0.5">
					{#each navigation as item}
						<NavigationMenu.Item value={item.label}>
							{#if item.children}
								<NavigationMenu.Trigger
									aria-current={isItemActive(item) ? 'page' : undefined}
									class={[
										trigger,

										heroMode
											? 'text-white/72 hover:bg-white/10 hover:text-white focus-visible:ring-white/30 data-[state=open]:bg-white/10 data-[state=open]:text-white'
											: 'text-[#526775] hover:bg-[#F3F7F9] hover:text-[#123F69] focus-visible:ring-[#1761A0]/20 data-[state=open]:bg-[#F1F6F9] data-[state=open]:text-[#123F69]',

										isItemActive(item)
											? heroMode
												? 'text-white'
												: 'text-[#123F69]'
											: ''
									]}
								>
									{item.label}

									<ChevronDown
										size={14}
										strokeWidth={1.8}
										class="transition-transform duration-150 group-data-[state=open]:rotate-180"
									/>

									{#if isItemActive(item)}
										<span
											class="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#C7942F]"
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
											? 'text-white/72 hover:bg-white/10 hover:text-white focus-visible:ring-white/30'
											: 'text-[#526775] hover:bg-[#F3F7F9] hover:text-[#123F69] focus-visible:ring-[#1761A0]/20',

										isActive(item.href)
											? heroMode
												? 'text-white'
												: 'text-[#123F69]'
											: ''
									]}
								>
									{item.label}

									{#if isActive(item.href)}
										<span
											class="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#C7942F]"
											aria-hidden="true"
										></span>
									{/if}
								</NavigationMenu.Link>
							{/if}
						</NavigationMenu.Item>
					{/each}
				</NavigationMenu.List>

				<!-- Mega viewport -->
				<div
					class="absolute top-full left-1/2 z-[70] -translate-x-1/2 pt-2"
				>
					<NavigationMenu.Viewport
						class="relative h-[var(--bits-navigation-menu-viewport-height)] w-[var(--bits-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-[20px] transition-[width,height] duration-200"
					/>
				</div>
			</NavigationMenu.Root>

			<!-- Divider -->
			<div
				class={[
					'h-7 w-px transition-colors duration-300',
					heroMode ? 'bg-white/20' : 'bg-[#E0E8ED]'
				]}
				aria-hidden="true"
			></div>

			<!-- Priority -->
			<ComplaintCTA compact />
		</div>
	</nav>
</header>