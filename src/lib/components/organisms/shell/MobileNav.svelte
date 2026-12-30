<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { afterNavigate } from '$app/navigation';
	import { Dialog } from 'bits-ui';
	import {
		ArrowRight,
		ChevronDown,
		Menu,
		X,
		Accessibility,
		House,
		Building2,
		ClipboardList,
		Files,
		Newspaper,
		Phone
	} from '@lucide/svelte';

	import { Separator } from '$lib/components/ui/separator/index.js';
	import { getAccessibilityContext } from '$lib/accessibility/preferences.svelte';
	import { navigation } from './data/navigation';
	import { submenuIcons } from './data/navigation-icons';
	import { findActiveGroupLabel, isParentItemActive, isRouteHrefActive } from './nav-logic';
	import { NavController } from './nav-state.svelte';
	import Brand from '$lib/components/molecules/Brand.svelte';
	import ComplaintCTA from '$lib/components/atoms/ComplaintCTA.svelte';

	let { heroMode = false }: { heroMode?: boolean } = $props();

	const prefs = getAccessibilityContext();
	const nav = new NavController();

	const mobileIcons = {
		house: House,
		building: Building2,
		services: ClipboardList,
		documents: Files,
		news: Newspaper,
		contact: Phone
	};

	let menuOpen = $state(false);
	let openSection = $state<string | null>(null);
	let headerEl = $state<HTMLElement | null>(null);

	const sectionId = (label: string) =>
		`mobile-nav-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

	$effect(() => {
		nav.setRouteContext(page.url.pathname === '/', heroMode);
	});

	$effect(() => {
		nav.setPreferences(prefs.highContrast, prefs.panelOpen);
	});

	$effect(() => {
		nav.setMobileDrawerOpen(menuOpen);
	});

	$effect(() => {
		if (!browser) return;
		return nav.attach(() => headerEl?.getBoundingClientRect().height ?? 68);
	});

	// Close drawer & clean up when viewport switches to desktop (>= 1280px)
	$effect(() => {
		if (!browser) return;
		const xlQuery = window.matchMedia('(min-width: 1280px)');
		const onDesktop = () => {
			if (xlQuery.matches && menuOpen) closeNavigation();
		};
		xlQuery.addEventListener('change', onDesktop);
		return () => xlQuery.removeEventListener('change', onDesktop);
	});

	afterNavigate(() => {
		closeNavigation();
		nav.resetVisibility();
	});

	$effect(() => {
		if (!menuOpen) {
			openSection = null;
			return;
		}
		openSection = untrack(() => findActiveGroupLabel(page.url.pathname));
	});

	function isActive(href: string): boolean {
		return isRouteHrefActive(href, page.url, browser);
	}

	function closeNavigation(): void {
		menuOpen = false;
		openSection = null;
	}

	function handleFocusOut(event: FocusEvent): void {
		const next = event.relatedTarget as Node | null;
		if (!next || !headerEl?.contains(next)) {
			nav.setFocusWithinNav(false);
		}
	}

	const headerIconBtn =
		'relative grid size-11 shrink-0 place-items-center rounded-[10px] border border-[var(--nav-utility-border)] bg-[var(--nav-utility-bg)] text-[var(--nav-foreground)] transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-standard)] hover:bg-[var(--nav-hover)] focus-visible:ring-2 focus-visible:ring-[var(--nav-focus-ring)] focus-visible:outline-none active:scale-[.96] motion-reduce:transition-none';

	const rowClass = (active: boolean) => [
		'flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-[0.9375rem] font-semibold transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset',
		active ? 'bg-surface-ice text-ink-primary' : 'text-ink-secondary hover:bg-surface-soft'
	];
</script>

<!-- Baris Item Navigasi Utama -->
{#snippet rowInner(label: string, Icon: typeof House, active: boolean)}
	<span class="flex min-w-0 items-center gap-3">
		<span
			class={[
				'h-5 w-0.5 shrink-0 rounded-full',
				active ? 'bg-institutional-gold' : 'bg-transparent'
			]}
			aria-hidden="true"
		></span>
		<Icon
			size={19}
			strokeWidth={1.85}
			class={[
				'shrink-0 transition-colors duration-150',
				active ? 'text-komdigi-royal' : 'text-ink-muted'
			]}
			aria-hidden="true"
		/>
		<span class="min-w-0 break-words">{label}</span>
	</span>
{/snippet}

<!-- Stable document-flow reservation -->
<div class="h-[var(--nav-mobile-height)] w-full shrink-0 xl:hidden" aria-hidden="true"></div>

<!-- [A] Top Bar Mobile -->
<header
	bind:this={headerEl}
	data-nav-theme={nav.theme}
	data-nav-visible={nav.visible ? 'true' : 'false'}
	data-nav-compact={nav.compact ? 'true' : 'false'}
	onfocusin={() => nav.setFocusWithinNav(true)}
	onfocusout={handleFocusOut}
	class={[
		'fixed inset-x-0 top-0 z-50 w-full border-b border-[var(--nav-border)] bg-[var(--nav-background)] shadow-[var(--nav-shadow)] transition-[transform,background-color,border-color,box-shadow,backdrop-filter] duration-[var(--nav-transition-duration)] ease-[var(--ease-standard)] motion-reduce:transition-none xl:hidden',
		nav.theme === 'solid' || nav.theme === 'hero-light' ? 'backdrop-blur-md' : 'backdrop-blur-none',
		nav.visible ? 'translate-y-0' : 'pointer-events-none -translate-y-full'
	]}
>
	<div
		class={[
			'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 pr-[max(0.875rem,env(safe-area-inset-right))] pl-[max(0.875rem,env(safe-area-inset-left))] transition-[height] duration-[var(--nav-transition-duration)] ease-[var(--ease-standard)] motion-reduce:transition-none sm:gap-3 sm:px-5',
			nav.compact && !nav.isHeroSurface
				? 'h-[var(--nav-mobile-compact-height)]'
				: 'h-[var(--nav-mobile-height)]'
		]}
	>
		<div class="min-w-0">
			<Brand compact={nav.compact || true} theme={nav.theme} />
		</div>

		<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
			<a
				href="/layanan/pengaduan-gangguan"
				class="hidden min-h-11 shrink-0 items-center justify-center rounded-[10px] bg-alert-red px-3 text-xs font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 hover:bg-[#7D000D] focus-visible:ring-2 focus-visible:ring-institutional-gold focus-visible:outline-none active:scale-[.97] min-[480px]:inline-flex"
			>
				Pengaduan
			</a>

			<button
				type="button"
				onclick={() => prefs.togglePanel()}
				aria-label="Pengaturan Aksesibilitas"
				aria-haspopup="dialog"
				aria-expanded={prefs.panelOpen}
				class={headerIconBtn}
			>
				<Accessibility size={19} strokeWidth={1.85} aria-hidden="true" />
				{#if !prefs.isDefault}
					<span
						class="absolute top-1.5 right-1.5 size-2 rounded-full bg-institutional-gold"
						title="Preferensi aktif ({prefs.percentage}%)"
						aria-hidden="true"
					></span>
				{/if}
			</button>

			<!-- [B] Drawer Navigasi -->
			<Dialog.Root bind:open={menuOpen}>
				<Dialog.Trigger aria-label="Buka navigasi" class={headerIconBtn}>
					<Menu size={19} strokeWidth={1.85} aria-hidden="true" />
				</Dialog.Trigger>

				<Dialog.Portal>
					<Dialog.Overlay
						class="fixed inset-0 z-[90] bg-[#102531]/32 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
					/>

					<Dialog.Content
						class="fixed inset-y-0 right-0 z-[100] flex w-[min(100vw,var(--nav-drawer-width))] flex-col overflow-x-hidden border-l border-border-light bg-[var(--nav-drawer-surface)] shadow-[-12px_0_36px_rgba(16,47,70,.12)] transition-transform duration-250 ease-[cubic-bezier(.16,1,.3,1)] focus:outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none"
					>
						<div class="flex min-h-[68px] items-center justify-between gap-3 px-4 py-2.5">
							<div class="min-w-0">
								<p class="text-[0.625rem] font-bold tracking-[.16em] text-komdigi-link uppercase">
									KOMDIGI
								</p>
								<Dialog.Title class="text-base font-semibold tracking-[-.02em] text-ink-primary">
									Menu Utama
								</Dialog.Title>
								<Dialog.Description class="text-xs text-ink-muted">
									Balai Monitor Kelas I Pekanbaru
								</Dialog.Description>
							</div>

							<Dialog.Close
								aria-label="Tutup navigasi"
								class="grid size-11 shrink-0 place-items-center rounded-[10px] bg-surface-soft text-ink-muted transition-colors hover:bg-surface-ice hover:text-ink-primary focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none"
							>
								<X size={18} strokeWidth={1.85} aria-hidden="true" />
							</Dialog.Close>
						</div>

						<Separator class="bg-border-light" />

						<div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
							<nav aria-label="Navigasi mobile" data-sveltekit-preload-data="hover">
								<ul class="space-y-1">
									{#each navigation as item (item.href)}
										{@const Icon = mobileIcons[item.mobileIcon]}
										{@const activeParent = item.children
											? isParentItemActive(item, page.url.pathname)
											: isActive(item.href)}
										{@const expanded = openSection === item.label}

										<li>
											{#if item.children}
												<button
													type="button"
													onclick={() => (openSection = expanded ? null : item.label)}
													aria-expanded={expanded}
													aria-current={activeParent ? 'page' : undefined}
													aria-controls={sectionId(item.label)}
													class={rowClass(activeParent)}
												>
													{@render rowInner(item.label, Icon, activeParent)}
													<ChevronDown
														size={16}
														strokeWidth={1.85}
														class={[
															'shrink-0 text-ink-muted transition-transform duration-150 motion-reduce:transition-none',
															expanded && 'rotate-180 text-komdigi-royal'
														]}
														aria-hidden="true"
													/>
												</button>

												<div
													id={sectionId(item.label)}
													inert={!expanded}
													class={[
														'grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',
														expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
													]}
												>
													<div class="min-h-0">
														<div class="mt-0.5 ml-5 border-l border-border-light py-1 pl-3">
															{#each item.children as child (child.href)}
																{@const SubIcon = submenuIcons[child.icon]}
																{@const childActive = isActive(child.href)}
																<a
																	href={child.href}
																	onclick={closeNavigation}
																	aria-current={childActive ? 'page' : undefined}
																	class={[
																		'flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.875rem] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset',
																		childActive
																			? 'bg-surface-ice font-semibold text-komdigi-blue'
																			: 'font-medium text-ink-muted hover:bg-surface-soft hover:text-ink-primary'
																	]}
																>
																	{#if SubIcon}
																		<SubIcon
																			size={16}
																			strokeWidth={1.85}
																			class={childActive
																				? 'shrink-0 text-komdigi-royal'
																				: 'shrink-0 text-ink-muted'}
																			aria-hidden="true"
																		/>
																	{/if}
																	<span class="min-w-0 flex-1 leading-snug">{child.label}</span>
																	{#if childActive}
																		<span
																			class="size-1.5 shrink-0 rounded-full bg-komdigi-royal"
																			aria-hidden="true"
																		></span>
																	{/if}
																</a>
															{/each}

															<a
																href={item.href}
																onclick={closeNavigation}
																class="mt-1 flex min-h-11 items-center justify-between gap-2 rounded-lg px-2.5 text-xs font-semibold text-komdigi-royal transition-colors hover:bg-surface-ice focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset"
															>
																<span>Semua {item.label}</span>
																<ArrowRight size={13} strokeWidth={1.9} aria-hidden="true" />
															</a>
														</div>
													</div>
												</div>
											{:else}
												<a
													href={item.href}
													onclick={closeNavigation}
													aria-current={activeParent ? 'page' : undefined}
													class={rowClass(activeParent)}
												>
													{@render rowInner(item.label, Icon, activeParent)}
												</a>
											{/if}
										</li>
									{/each}

									<li class="pt-2">
										<button
											type="button"
											onclick={() => {
												closeNavigation();
												prefs.openPanel();
											}}
											class="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-border-subtle bg-section-bg px-3.5 text-left text-[0.875rem] font-semibold text-ink-primary transition-colors duration-150 hover:bg-surface-ice hover:text-komdigi-royal focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none"
										>
											<span class="flex min-w-0 items-center gap-2.5">
												<Accessibility
													size={18}
													strokeWidth={1.85}
													class="shrink-0 text-komdigi-royal"
													aria-hidden="true"
												/>
												<span class="min-w-0 break-words">Aksesibilitas</span>
											</span>
											<span
												class="shrink-0 rounded-full bg-surface-ice px-2 py-0.5 text-[0.6875rem] font-semibold text-komdigi-royal tabular-nums"
											>
												{prefs.isDefault ? 'Standar' : `${prefs.percentage}%`}
											</span>
										</button>
									</li>
								</ul>
							</nav>
						</div>

						<div
							class="shrink-0 border-t border-border-light bg-white px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]"
						>
							<ComplaintCTA />
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</div>
	</div>
</header>
