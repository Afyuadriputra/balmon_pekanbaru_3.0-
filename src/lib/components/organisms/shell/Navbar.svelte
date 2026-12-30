<script lang="ts">
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { afterNavigate } from '$app/navigation';
	import { NavigationMenu } from 'bits-ui';
	import { ChevronDown, Accessibility } from '@lucide/svelte';
	import { getAccessibilityContext } from '$lib/accessibility/preferences.svelte';

	import { navigation } from './data/navigation';
	import { isParentItemActive, isRouteHrefActive } from './nav-logic';
	import { NavController } from './nav-state.svelte';
	import Brand from '$lib/components/molecules/Brand.svelte';
	import MegaMenu from './MegaMenu.svelte';
	import ComplaintCTA from '$lib/components/atoms/ComplaintCTA.svelte';

	let { heroMode = false }: { heroMode?: boolean } = $props();

	const prefs = getAccessibilityContext();
	const nav = new NavController();

	let headerEl = $state<HTMLElement | null>(null);
	let activeMenuValue = $state('');

	$effect(() => {
		nav.setRouteContext(page.url.pathname === '/', heroMode);
	});

	$effect(() => {
		nav.setPreferences(prefs.highContrast, prefs.panelOpen);
	});

	$effect(() => {
		nav.setMegaMenuOpen(Boolean(activeMenuValue));
	});

	$effect(() => {
		if (!browser) return;
		return nav.attach(() => headerEl?.getBoundingClientRect().height ?? 78);
	});

	afterNavigate(() => {
		activeMenuValue = '';
		nav.resetVisibility();
	});

	function isActive(href: string): boolean {
		return isRouteHrefActive(href, page.url, browser);
	}

	function handleFocusOut(event: FocusEvent): void {
		const next = event.relatedTarget as Node | null;
		if (!next || !headerEl?.contains(next)) {
			nav.setFocusWithinNav(false);
		}
	}

	const triggerBase =
		'group relative inline-flex h-11 items-center gap-1.5 rounded-lg px-2.5 text-[0.84375rem] font-semibold whitespace-nowrap text-[var(--nav-muted)] transition-[color,background-color] duration-150 ease-[var(--ease-standard)] hover:bg-[var(--nav-hover)] hover:text-[var(--nav-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--nav-focus-ring)] focus-visible:outline-none data-[state=open]:bg-[var(--nav-hover)] data-[state=open]:text-[var(--nav-foreground)] motion-reduce:transition-none 2xl:px-3.5';
</script>

<!-- Stable document-flow reservation (prevents CLS when header hides or compacts) -->
<div
	class="hidden h-[var(--nav-reserved-height)] w-full shrink-0 xl:block"
	aria-hidden="true"
></div>

<header
	bind:this={headerEl}
	data-nav-theme={nav.theme}
	data-nav-visible={nav.visible ? 'true' : 'false'}
	data-nav-compact={nav.compact ? 'true' : 'false'}
	onfocusin={() => nav.setFocusWithinNav(true)}
	onfocusout={handleFocusOut}
	class={[
		'fixed inset-x-0 top-0 z-50 hidden w-full border-b border-[var(--nav-border)] bg-[var(--nav-background)] shadow-[var(--nav-shadow)] transition-[transform,background-color,border-color,box-shadow,backdrop-filter] duration-[var(--nav-transition-duration)] ease-[var(--ease-standard)] motion-reduce:transition-none xl:block',
		nav.theme === 'solid' || nav.theme === 'hero-light' ? 'backdrop-blur-md' : 'backdrop-blur-none',
		nav.visible ? 'translate-y-0' : 'pointer-events-none -translate-y-full'
	]}
>
	<nav
		aria-label="Navigasi utama"
		data-sveltekit-preload-data="hover"
		class={[
			'mx-auto flex w-full max-w-[var(--nav-container-width)] items-center gap-3 px-4 transition-[height] duration-[var(--nav-transition-duration)] ease-[var(--ease-standard)] motion-reduce:transition-none 2xl:gap-5 2xl:px-6',
			nav.compact && !nav.isHeroSurface ? 'h-[var(--nav-compact-height)]' : 'h-[var(--nav-height)]'
		]}
	>
		<!-- [A] Identitas Brand -->
		<div class="w-[300px] shrink-0 2xl:w-[340px]">
			<Brand theme={nav.theme} compact={nav.compact && !nav.isHeroSurface} />
		</div>

		<!-- [B] Menu Utama & Utilitas -->
		<div class="ml-auto flex min-w-0 items-center gap-2 2xl:gap-3.5">
			<NavigationMenu.Root
				bind:value={activeMenuValue}
				class="relative"
				delayDuration={140}
				skipDelayDuration={250}
			>
				<NavigationMenu.List class="flex items-center gap-[var(--nav-item-gap)]">
					{#each navigation as item (item.label)}
						{@const active = item.children
							? isParentItemActive(item, page.url.pathname)
							: isActive(item.href)}
						<NavigationMenu.Item value={item.label}>
							{#if item.children}
								<NavigationMenu.Trigger
									aria-current={active ? 'page' : undefined}
									class={[triggerBase, active && 'text-[var(--nav-foreground)]']}
								>
									<span>{item.label}</span>
									<ChevronDown
										size={14}
										strokeWidth={1.85}
										class="transition-transform duration-150 ease-[var(--ease-standard)] group-data-[state=open]:rotate-180 motion-reduce:transition-none"
										aria-hidden="true"
									/>
									<span
										class={[
											'pointer-events-none absolute inset-x-2.5 bottom-1.5 h-0.5 origin-center rounded-full bg-[var(--nav-active)] transition-transform duration-200 ease-[var(--ease-standard)] motion-reduce:transition-none 2xl:inset-x-3.5',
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
									class={[triggerBase, active && 'text-[var(--nav-foreground)]']}
								>
									<span>{item.label}</span>
									<span
										class={[
											'pointer-events-none absolute inset-x-2.5 bottom-1.5 h-0.5 origin-center rounded-full bg-[var(--nav-active)] transition-transform duration-200 ease-[var(--ease-standard)] motion-reduce:transition-none 2xl:inset-x-3.5',
											active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
										]}
										aria-hidden="true"
									></span>
								</NavigationMenu.Link>
							{/if}
						</NavigationMenu.Item>
					{/each}
				</NavigationMenu.List>

				<!-- [C] Viewport Tunggal -->
				<div class="absolute top-full right-0 z-[70] max-w-[calc(100vw-2rem)] pt-2">
					<NavigationMenu.Viewport
						class="relative h-[var(--bits-navigation-menu-viewport-height)] w-[var(--bits-navigation-menu-viewport-width)] origin-top-right overflow-hidden rounded-[var(--nav-panel-radius)] border border-border-subtle bg-[var(--nav-menu-surface)] shadow-[0_20px_48px_-16px_rgba(16,47,70,.16)] transition-[width,height,opacity,transform] duration-200 ease-[var(--ease-standard)] data-ending-style:scale-[0.985] data-ending-style:opacity-0 data-starting-style:scale-[0.985] data-starting-style:opacity-0 data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 data-[state=open]:opacity-100 motion-reduce:transition-none"
					/>
				</div>
			</NavigationMenu.Root>

			<span
				class="h-6 w-px bg-[var(--nav-divider)] transition-colors duration-200 motion-reduce:transition-none"
				aria-hidden="true"
			></span>

			<button
				type="button"
				onclick={() => prefs.togglePanel()}
				aria-label="Pengaturan Aksesibilitas"
				aria-haspopup="dialog"
				aria-expanded={prefs.panelOpen}
				class="relative inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--nav-utility-border)] bg-[var(--nav-utility-bg)] px-3 text-xs font-semibold text-[var(--nav-foreground)] transition-[color,background-color,border-color,transform] duration-150 ease-[var(--ease-standard)] hover:bg-[var(--nav-hover)] focus-visible:ring-2 focus-visible:ring-[var(--nav-focus-ring)] focus-visible:outline-none active:scale-[.97] motion-reduce:transition-none"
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
