<script lang="ts">
	import { page } from '$app/state';
	import { NavigationMenu } from 'bits-ui';
	import { ArrowUpRight, ChevronDown, TriangleAlert } from '@lucide/svelte';

	import { navigation } from './data/navigation';
	import komdigiLogo from './static/Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_(2024).svg';

	let { heroMode = false } = $props<{ heroMode?: boolean }>();

	const triggerBase =
		'group relative inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[9px] px-2.5 text-[12px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#006FB4]/20 2xl:px-3 2xl:text-[13px]';

	const directBase =
		'relative inline-flex min-h-11 items-center rounded-[9px] px-2.5 text-[12px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#006FB4]/20 2xl:px-3 2xl:text-[13px]';

	function isActive(href: string) {
		const target = new URL(href, page.url);
		if (target.pathname !== page.url.pathname) return false;
		if (target.hash) return page.url.hash === target.hash;
		return target.pathname === '/' && page.url.pathname === '/' && !page.url.hash;
	}

	function description(label: string) {
		switch (label) {
			case 'Profil':
				return 'Mengenal Balmon, organisasi, tugas dan wilayah kerja.';
			case 'Layanan':
				return 'Akses layanan spektrum dan bantuan masyarakat.';
			case 'Informasi Publik':
				return 'Informasi resmi, regulasi, SOP dan dokumen publik.';
			case 'Publikasi':
				return 'Berita, pengumuman, galeri dan edukasi spektrum.';
			default:
				return '';
		}
	}
</script>

<header
	class={[
		'sticky top-0 z-50 hidden w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 xl:block',
		heroMode
			? 'border-b border-white/60 bg-white/80 shadow-[0_8px_30px_rgba(21,55,77,.045)] backdrop-blur-xl backdrop-saturate-150'
			: 'border-b border-[#DCE7EE]/80 bg-white/95 shadow-[0_8px_32px_rgba(28,65,87,.035)] backdrop-blur-xl backdrop-saturate-150'
	]}
>
	<!-- Brand line -->
	<div
		class={[
			'h-[2px] bg-[linear-gradient(90deg,#174F82_0%,#006FB4_58%,#01AFEE_72%,#D8AA43_90%,#9B0010_100%)] transition-opacity duration-300',
			heroMode ? 'opacity-0' : 'opacity-100'
		]}
	></div>

	<nav
		class="mx-auto flex h-[84px] w-full max-w-[1600px] items-center px-6 2xl:px-10"
		aria-label="Navigasi utama"
		data-sveltekit-preload-data="hover"
	>
		<!-- Brand -->
		<a
			href="/"
			class="group flex max-w-[345px] shrink-0 items-center"
			aria-label="Balmon Pekanbaru - Beranda"
		>
			<div class="flex size-[52px] shrink-0 items-center justify-center">
				<img
					src={komdigiLogo}
					alt="Logo Kementerian Komunikasi dan Digital Republik Indonesia"
					width="52"
					height="52"
					class="size-full object-contain transition-transform duration-150 group-hover:scale-[1.025]"
				/>
			</div>

			<div
				class={[
					'mx-4 h-10 w-px transition-colors duration-300',
					heroMode ? 'bg-[#D6E1E7]/90' : 'bg-[#DCE7EE]'
				]}
			></div>

			<div class="min-w-0">
				<p
					class={[
						'mb-1 text-[9px] font-bold tracking-[.17em] uppercase transition-colors duration-300',
						heroMode ? 'text-[#174F82]' : 'text-[#006FB4]'
					]}
				>
					KOMDIGI
				</p>

				<p
					class={[
						'text-[10.5px] leading-[1.45] font-semibold tracking-[-.01em] transition-colors duration-300 2xl:text-[11px]',
						heroMode
							? 'text-[#263E4D] group-hover:text-[#174F82]'
							: 'text-[#263641] group-hover:text-[#006FB4]'
					]}
				>
					<span class="block whitespace-nowrap">Balai Monitor Spektrum Frekuensi Radio</span>
					<span class="block">Kelas I Pekanbaru</span>
				</p>
			</div>
		</a>

		<!-- Navigation -->
		<div class="ml-auto flex min-w-0 items-center">
			<NavigationMenu.Root
				class="relative"
				delayDuration={120}
				skipDelayDuration={250}
			>
				<NavigationMenu.List class="relative flex items-center gap-0.5">
					{#each navigation as item}
						<NavigationMenu.Item value={item.label}>
							{#if item.children}
								<NavigationMenu.Trigger
									class={[
										triggerBase,
										heroMode
											? 'text-[#536671] hover:bg-white/75 hover:text-[#174F82] data-[state=open]:bg-white data-[state=open]:text-[#174F82]'
											: 'text-[#53616C] hover:bg-[#F4F8FA] hover:text-[#006FB4] data-[state=open]:bg-[#F4F8FA] data-[state=open]:text-[#006FB4]',
										isActive(item.href) &&
											(heroMode ? 'text-[#174F82]' : 'text-[#006FB4]')
									]}
								>
									{item.label}

									<ChevronDown
										size={15}
										strokeWidth={1.8}
										class="transition-transform duration-150 group-data-[state=open]:rotate-180"
									/>

									{#if isActive(item.href)}
										<span
											class={[
												'absolute right-2.5 bottom-[3px] left-2.5 h-[2px] rounded-full',
												heroMode ? 'bg-[#D8AA43]' : 'bg-[#006FB4]'
											]}
										></span>
									{/if}
								</NavigationMenu.Trigger>

								<NavigationMenu.Content class="absolute top-0 left-0 w-[318px]">
									<div
										class="relative overflow-hidden rounded-2xl border border-[#DAE6ED] bg-white shadow-[0_24px_64px_rgba(24,57,77,.12),0_5px_18px_rgba(24,57,77,.05)]"
									>
										<!-- Melayu accent -->
										<div
											class="pointer-events-none absolute top-4 right-4 flex h-4 items-end gap-[2px] opacity-40"
											aria-hidden="true"
										>
											<span
												class="h-2 w-[7px] bg-[#D8AA43]/60 [clip-path:polygon(50%_0%,100%_100%,0%_100%)]"
											></span>
											<span
												class="h-[15px] w-[7px] bg-[#D8AA43] [clip-path:polygon(50%_0%,100%_100%,0%_100%)]"
											></span>
											<span
												class="h-2 w-[7px] bg-[#D8AA43]/60 [clip-path:polygon(50%_0%,100%_100%,0%_100%)]"
											></span>
										</div>

										<div class="border-b border-[#E7EEF3] px-5 pt-5 pb-4">
											<div class="flex items-center gap-2">
												<span class="size-1.5 rounded-full bg-[#D8AA43]"></span>

												<p
													class="text-[10px] font-bold tracking-[.15em] text-[#174F82] uppercase"
												>
													{item.label}
												</p>
											</div>

											<p
												class="mt-2 max-w-[255px] text-[12px] leading-[1.6] text-[#73808A]"
											>
												{description(item.label)}
											</p>
										</div>

										<div class="p-2">
											{#each item.children as child}
												<NavigationMenu.Link
													href={child.href}
													active={isActive(child.href)}
													aria-current={isActive(child.href) ? 'page' : undefined}
													class={[
														'group flex min-h-[46px] items-center justify-between gap-3 rounded-[10px] px-3 text-[12.5px] font-medium text-[#394954] outline-none transition-colors duration-150 hover:bg-[#F3F7F9] hover:text-[#174F82] focus-visible:bg-[#F3F7F9] focus-visible:ring-2 focus-visible:ring-[#006FB4]/20',
														isActive(child.href) &&
															'bg-[#EDF5F9] text-[#174F82]'
													]}
												>
													<div class="flex min-w-0 items-center gap-3">
														<span
															class={[
																'size-[5px] shrink-0 rounded-full bg-[#C5D2D9] transition-colors group-hover:bg-[#174F82]',
																isActive(child.href) &&
																	'bg-[#174F82] shadow-[0_0_0_3px_rgba(23,79,130,.09)]'
															]}
														></span>

														<span class="truncate">{child.label}</span>
													</div>

													<ArrowUpRight
														size={15}
														strokeWidth={1.7}
														class="shrink-0 text-[#93A1AA] transition duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#174F82]"
													/>
												</NavigationMenu.Link>
											{/each}
										</div>

										<div class="border-t border-[#E7EEF3] bg-[#F9FBFC] p-2">
											<NavigationMenu.Link
												href={item.href}
												class="group flex min-h-10 items-center justify-between rounded-[9px] px-3 text-[11.5px] font-semibold text-[#174F82] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006FB4]/20"
											>
												<span>Lihat semua {item.label}</span>

												<ArrowUpRight
													size={14}
													strokeWidth={1.7}
													class="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
												/>
											</NavigationMenu.Link>
										</div>
									</div>
								</NavigationMenu.Content>
							{:else}
								<NavigationMenu.Link
									href={item.href}
									active={isActive(item.href)}
									aria-current={isActive(item.href) ? 'page' : undefined}
									class={[
										directBase,
										heroMode
											? 'text-[#536671] hover:bg-white/75 hover:text-[#174F82]'
											: 'text-[#53616C] hover:bg-[#F4F8FA] hover:text-[#006FB4]',
										isActive(item.href) &&
											(heroMode ? 'text-[#174F82]' : 'text-[#006FB4]')
									]}
								>
									{item.label}

									{#if isActive(item.href)}
										<span
											class={[
												'absolute right-2.5 bottom-[3px] left-2.5 h-[2px] rounded-full',
												heroMode ? 'bg-[#D8AA43]' : 'bg-[#006FB4]'
											]}
										></span>
									{/if}
								</NavigationMenu.Link>
							{/if}
						</NavigationMenu.Item>
					{/each}
				</NavigationMenu.List>

				<div class="absolute top-full left-0 z-[70] flex w-full justify-center pt-2">
					<NavigationMenu.Viewport
						class="relative h-[var(--bits-navigation-menu-viewport-height)] w-[var(--bits-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-2xl transition-[width,height] duration-200"
					/>
				</div>
			</NavigationMenu.Root>

			<div
				class={[
					'mx-3 h-7 w-px transition-colors duration-300 2xl:mx-4',
					heroMode ? 'bg-[#D6E1E7]/90' : 'bg-[#DFE8ED]'
				]}
			></div>

			<a
				href="/layanan/pengaduan-gangguan"
				class="group inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[#9B0010] px-3.5 text-[12px] font-semibold whitespace-nowrap text-white shadow-[0_6px_20px_rgba(155,0,16,.15)] transition duration-150 hover:-translate-y-px hover:bg-[#82000D] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#9B0010]/20 focus-visible:ring-offset-2 motion-reduce:transform-none"
			>
				<TriangleAlert size={17} strokeWidth={1.8} />

				<span class="2xl:hidden">Pengaduan</span>
				<span class="hidden 2xl:inline">Pengaduan Gangguan</span>
			</a>
		</div>
	</nav>

	<div
		class={[
			'pointer-events-none absolute right-0 bottom-[-1px] left-0 h-px transition-opacity duration-300',
			'bg-[linear-gradient(90deg,transparent_42%,rgba(216,170,67,.32)_50%,transparent_58%)]',
			heroMode ? 'opacity-0' : 'opacity-100'
		]}
	></div>
</header>