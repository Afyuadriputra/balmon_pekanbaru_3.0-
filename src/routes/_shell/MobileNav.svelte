
<script lang="ts">
  import { page } from '$app/state';
  import { browser } from '$app/environment';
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
  import Brand from './Brand.svelte';
  import ComplaintCTA from './ComplaintCTA.svelte';

  let { heroMode = false } = $props<{ heroMode?: boolean }>();

  const prefs = getAccessibilityContext();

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

  function isActive(href: string) {
    const target = new URL(href, page.url);

    if (target.pathname !== page.url.pathname) {
      return false;
    }

    if (target.hash) {
      return target.hash === page.url.hash;
    }

    if (target.search) {
      return (
        browser &&
        [...target.searchParams].every(
          ([key, value]) =>
            page.url.searchParams.get(key) === value
        )
      );
    }

    return (
      !page.url.hash &&
      (!browser || !page.url.searchParams.has('kategori'))
    );
  }

  function isItemActive(item: (typeof navigation)[number]) {
    const path = page.url.pathname;

    if (item.href === '/') {
      return path === '/';
    }

    return (
      path === item.href ||
      path.startsWith(item.href + '/') ||
      (item.href === '/publikasi' && path === '/edukasi')
    );
  }

  function toggleSection(label: string) {
    openSection =
      openSection === label ? null : label;
  }

  function closeNavigation() {
    menuOpen = false;
    openSection = null;
  }

  $effect(() => {
    if (!menuOpen) {
      openSection = null;
    }
  });
</script>

<header
  class={[
    'sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none xl:hidden',

    heroMode
      ? 'border-transparent bg-transparent shadow-none backdrop-blur-none'
      : 'border-[#E3EBF0] bg-white/95 shadow-[0_3px_16px_rgba(16,47,70,.03)] backdrop-blur-xl'
  ]}
>
  <div class="flex h-[68px] items-center gap-3 px-4 sm:px-5">

    <!-- Brand -->
    <div class="min-w-0 flex-1">
      <Brand compact {heroMode} />
    </div>

    <!-- Accessibility Quick Trigger -->
    <button
      type="button"
      onclick={() => prefs.openPanel()}
      aria-label="Pengaturan Aksesibilitas"
      aria-haspopup="dialog"
      aria-expanded={prefs.panelOpen}
      class={[
        'relative grid size-11 shrink-0 place-items-center rounded-[10px] border transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none active:scale-[.97] motion-reduce:transition-none',

        heroMode
          ? 'border-white/20 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/30'
          : 'border-[#DCE7EE] bg-white text-[#17344A] hover:bg-[#F3F7F9] focus-visible:ring-[#1761A0]/20'
      ]}
    >
      <Accessibility
        size={19}
        strokeWidth={1.8}
        aria-hidden="true"
      />

      {#if !prefs.isDefault}
        <span
          class="absolute top-1.5 right-1.5 size-2 rounded-full bg-[#C7942F]"
          aria-hidden="true"
        ></span>
      {/if}
    </button>

    <!-- Mobile Drawer -->
    <Dialog.Root bind:open={menuOpen}>

      <Dialog.Trigger
        aria-label="Buka navigasi"
        class={[
          'grid size-11 shrink-0 place-items-center rounded-[10px] border transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(.2,0,0,1)] focus-visible:ring-2 focus-visible:outline-none active:scale-[.97] motion-reduce:transition-none',

          heroMode
            ? 'border-white/20 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/30'
            : 'border-[#DCE7EE] bg-white text-[#17344A] hover:bg-[#F3F7F9] focus-visible:ring-[#1761A0]/20'
        ]}
      >
        <Menu
          size={19}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </Dialog.Trigger>

      <Dialog.Portal>

        <!-- Overlay -->
        <Dialog.Overlay
          class="fixed inset-0 z-[90] bg-[#102531]/28 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
        />

        <!-- Drawer Content -->
        <Dialog.Content
          class="fixed inset-y-0 right-0 z-[100] flex w-[min(100vw,390px)] flex-col border-l border-[#E3EBF0] bg-white shadow-[-12px_0_40px_rgba(16,47,70,.10)] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] focus:outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none"
        >

          <!-- Drawer Header -->
          <div class="flex min-h-[76px] items-center justify-between gap-4 px-5">

            <div class="min-w-0">
              <Dialog.Title
                class="text-[0.8125rem] font-semibold tracking-[-.02em] text-[#17344A]"
              >
                Menu Utama
              </Dialog.Title>

              <Dialog.Description
                class="mt-1 text-[0.5625rem] text-[#7A8B95]"
              >
                Balmon Pekanbaru
              </Dialog.Description>
            </div>

            <Dialog.Close
              aria-label="Tutup navigasi"
              class="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#F4F7F9] text-[#526775] transition-colors hover:bg-[#EAF0F3] hover:text-[#123F69] focus-visible:ring-2 focus-visible:ring-[#1761A0]/20 focus-visible:outline-none"
            >
              <X
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Dialog.Close>
          </div>

          <Separator class="bg-[#E3EBF0]" />

          <!-- Navigation List -->
          <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">

            <nav
              aria-label="Navigasi mobile"
              data-sveltekit-preload-data="hover"
            >
              <ul class="space-y-1">

                {#each navigation as item (item.href)}
                  {@const Icon = mobileIcons[item.mobileIcon]}

                  <li>
                    {#if item.children}

                      <!-- Parent Navigation -->
                      <button
                        type="button"
                        onclick={() => toggleSection(item.label)}
                        aria-expanded={openSection === item.label}
                        aria-current={isItemActive(item) ? 'page' : undefined}
                        aria-controls={'mobile-section-' + item.label.replaceAll(' ', '-')}
                        class={[
                          'flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3.5 text-left text-[0.8125rem] font-semibold transition-colors duration-150 hover:bg-[#F3F7F9] focus-visible:ring-2 focus-visible:ring-[#1761A0]/20 focus-visible:outline-none',

                          isItemActive(item)
                            ? 'bg-[#EDF4F8] text-[#123F69]'
                            : 'text-[#415763]'
                        ]}
                      >
                        <span class="flex min-w-0 items-center gap-3">

                          <!-- Active Indicator -->
                          <span
                            class={[
                              'h-5 w-0.5 shrink-0 rounded-full',

                              isItemActive(item)
                                ? 'bg-[#9E6910]'
                                : 'bg-transparent'
                            ]}
                            aria-hidden="true"
                          ></span>

                          <!-- Mobile Menu Icon -->
                          <Icon
                            size={20}
                            strokeWidth={1.8}
                            class={[
                              'shrink-0 transition-colors duration-150',

                              isItemActive(item)
                                ? 'text-[#006FB4]'
                                : 'text-[#718591]'
                            ]}
                            aria-hidden="true"
                          />

                          <!-- Label -->
                          <span class="min-w-0 break-words">
                            {item.label}
                          </span>
                        </span>

                        <!-- Expand Icon -->
                        <ChevronDown
                          size={16}
                          strokeWidth={1.8}
                          class={[
                            'shrink-0 transition-transform duration-150 motion-reduce:transition-none',

                            openSection === item.label
                              ? 'rotate-180'
                              : ''
                          ]}
                          aria-hidden="true"
                        />
                      </button>

                      <!-- Children -->
                      <div
                        id={'mobile-section-' + item.label.replaceAll(' ', '-')}
                        inert={openSection !== item.label}
                        class={[
                          'grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',

                          openSection === item.label
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        ]}
                      >
                        <div class="min-h-0">

                          <div class="ml-[22px] border-l border-[#E1E9EE] py-1 pl-3">

                            {#each item.children as child (child.href)}
                              {@const SubIcon = submenuIcons[child.icon]}
                              <a
                                href={child.href}
                                onclick={closeNavigation}
                                aria-current={isActive(child.href) ? 'page' : undefined}
                                class={[
                                  'flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 hover:bg-[#F4F8FA] hover:text-[#006FB4] focus-visible:ring-2 focus-visible:ring-[#006FB4]/30 focus-visible:outline-none',

                                  isActive(child.href)
                                    ? 'bg-[#EDF4F8] text-[#006FB4] font-semibold'
                                    : 'text-[#475569]'
                                ]}
                              >
                                {#if SubIcon}
                                  <SubIcon
                                    size={17}
                                    strokeWidth={1.8}
                                    class={[
                                      'shrink-0 transition-colors duration-150',

                                      isActive(child.href)
                                        ? 'text-[#006FB4]'
                                        : 'text-[#64748B]'
                                    ]}
                                    aria-hidden="true"
                                  />
                                {/if}

                                <span class="min-w-0 flex-1 break-words leading-tight">
                                  {child.label}
                                </span>

                                {#if isActive(child.href)}
                                  <span
                                    class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#006FB4]"
                                    aria-hidden="true"
                                  ></span>
                                {/if}
                              </a>
                            {/each}

                            <!-- View All -->
                            <a
                              href={item.href}
                              onclick={closeNavigation}
                              class="mt-1 flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-xs font-semibold text-[#006FB4] transition-colors hover:bg-[#F4F8FA] focus-visible:ring-2 focus-visible:ring-[#006FB4]/30 focus-visible:outline-none"
                            >
                              <span>Lihat Semua</span>

                              <ArrowRight
                                size={14}
                                strokeWidth={1.8}
                                class="shrink-0"
                                aria-hidden="true"
                              />
                            </a>

                          </div>
                        </div>
                      </div>

                    {:else}

                      <!-- Direct Navigation -->
                      <a
                        href={item.href}
                        onclick={closeNavigation}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        class={[
                          'flex min-h-12 items-center gap-3 rounded-xl px-3.5 text-[0.8125rem] font-semibold transition-colors duration-150 hover:bg-[#F3F7F9] focus-visible:ring-2 focus-visible:ring-[#006FB4]/30 focus-visible:outline-none',

                          isActive(item.href)
                            ? 'bg-[#EDF4F8] text-[#123F69]'
                            : 'text-[#415763]'
                        ]}
                      >
                        <!-- Active Indicator -->
                        <span
                          class={[
                            'h-5 w-0.5 shrink-0 rounded-full',

                            isActive(item.href)
                              ? 'bg-[#9E6910]'
                              : 'bg-transparent'
                          ]}
                          aria-hidden="true"
                        ></span>

                        <!-- Mobile Menu Icon -->
                        <Icon
                          size={20}
                          strokeWidth={1.8}
                          class={[
                            'shrink-0 transition-colors duration-150',

                            isActive(item.href)
                              ? 'text-[#1761A0]'
                              : 'text-[#718591]'
                          ]}
                          aria-hidden="true"
                        />

                        <!-- Label -->
                        <span class="min-w-0 break-words">
                          {item.label}
                        </span>
                      </a>

                    {/if}
                  </li>
                {/each}

                <!-- Accessibility Preferences -->
                <li class="pt-2">
                  <button
                    type="button"
                    onclick={() => {
                      closeNavigation();
                      prefs.openPanel();
                    }}
                    aria-label="Buka Pengaturan Aksesibilitas"
                    class="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[#DCE7EE] bg-[#F8FBFD] px-3.5 text-left text-[0.8125rem] font-semibold text-[#102F46] transition-colors duration-150 hover:bg-[#EDF4F8] hover:text-[#006FB4] focus-visible:ring-2 focus-visible:ring-[#006FB4]/30 focus-visible:outline-none"
                  >
                    <span class="flex min-w-0 items-center gap-3">

                      <Accessibility
                        size={20}
                        strokeWidth={1.8}
                        class="shrink-0 text-[#006FB4]"
                        aria-hidden="true"
                      />

                      <span class="min-w-0 break-words">
                        Pengaturan Aksesibilitas
                      </span>
                    </span>

                    <span
                      class="shrink-0 rounded-full bg-[#EDF4F8] px-2 py-0.5 text-[0.6875rem] font-bold text-[#006FB4]"
                    >
                      {prefs.percentage}%
                    </span>
                  </button>
                </li>

              </ul>
            </nav>
          </div>

          <!-- Priority CTA -->
          <div class="shrink-0 border-t border-[#E3EBF0] bg-white p-4">
            <ComplaintCTA />
          </div>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>

  </div>
</header>
