<script lang="ts">
	import { page } from '$app/state';
	import { Dialog } from 'bits-ui';
	import { ArrowUpRight, ChevronDown, Menu, TriangleAlert, X } from '@lucide/svelte';

	import { navigation } from './data/navigation';
	import komdigiLogo from './static/Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_(2024).svg';


	let { heroMode = false } = $props<{ heroMode?: boolean }>();

	let menuOpen = $state(false);
	let openSection = $state<string | null>(null);

	function isActive(href: string) {
		const target = new URL(href, page.url);
		if (target.pathname !== page.url.pathname) return false;
		if (target.hash) return page.url.hash === target.hash;
		return target.pathname === '/' && page.url.pathname === '/' && !page.url.hash;
	}

	function toggleSection(label: string) {
		openSection = openSection === label ? null : label;
	}

	function closeNavigation() {
		menuOpen = false;
		openSection = null;
	}

	$effect(() => {
		if (!menuOpen) openSection = null;
	});
</script>

<header
	class={[
		'sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 xl:hidden',
		heroMode
			? 'border-b border-white/60 bg-white/82 shadow-[0_6px_24px_rgba(20,52,72,.04)] backdrop-blur-xl backdrop-saturate-150'
			: 'border-b border-[#DCE7EE]/80 bg-white/95 shadow-[0_5px_24px_rgba(28,65,87,.035)] backdrop-blur-xl backdrop-saturate-150'
	]}
>
	<div
		class={[
			'h-[2px] bg-[linear-gradient(90deg,#174F82_0%,#006FB4_58%,#01AFEE_72%,#D8AA43_90%,#9B0010_100%)] transition-opacity duration-300',
			heroMode ? 'opacity-0' : 'opacity-100'
		]}
	></div>

	<div class="flex h-[70px] items-center justify-between gap-3 px-4 sm:px-5">
		<a
			href="/"
			class="group flex min-w-0 flex-1 items-center"
			aria-label="Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru - Beranda"
		>
			<div class="flex size-10 shrink-0 items-center justify-center">
				<img
					src={komdigiLogo}
					alt="Logo Kementerian Komunikasi dan Digital Republik Indonesia"
					width="40"
					height="40"
					class="size-full object-contain transition-transform duration-150 group-active:scale-[.97]"
				/>
			</div>

			<div
				class={[
					'mx-3 h-8 w-px shrink-0 transition-colors duration-300',
					heroMode ? 'bg-[#D4E0E6]' : 'bg-[#DCE7EE]'
				]}
			></div>

			<div class="min-w-0">
				<p
					class={[
						'text-[9px] leading-none font-bold tracking-[.16em] uppercase transition-colors duration-300',
						heroMode ? 'text-[#174F82]' : 'text-[#006FB4]'
					]}
				>
					KOMDIGI
				</p>

				<p
					class={[
						'mt-1 truncate text-[12px] leading-none font-semibold tracking-[-.01em] transition-colors duration-300',
						heroMode ? 'text-[#263E4D]' : 'text-[#263641]'
					]}
				>
					Balmon Pekanbaru
				</p>
			</div>
		</a>

		<Dialog.Root bind:open={menuOpen}>
			<Dialog.Trigger
				class={[
					'grid size-12 shrink-0 place-items-center rounded-xl border transition-[background-color,border-color,color,transform] duration-150 active:scale-[.96] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#174F82]/20 motion-reduce:transform-none',
					heroMode
						? 'border-[#D6E2E8]/90 bg-white/65 text-[#174F82] shadow-[0_4px_16px_rgba(22,62,91,.04)] hover:bg-white'
						: 'border-[#DCE7EE] bg-[#F8FBFC] text-[#31434E] hover:border-[#B8D7E8] hover:bg-[#F1F6F9] hover:text-[#174F82]'
				]}
				aria-label="Buka navigasi"
			>
				<Menu size={21} strokeWidth={1.8} aria-hidden="true" />
			</Dialog.Trigger>

			<Dialog.Portal>
				<Dialog.Overlay
					class="fixed inset-0 z-[90] bg-[#102531]/35 backdrop-blur-[2px] transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none"
				/>

				<Dialog.Content
					class="fixed inset-y-0 right-0 z-[100] flex w-[min(92vw,420px)] flex-col border-l border-[#DCE7EE] bg-white shadow-[-24px_0_70px_rgba(15,45,63,.14)] transition-[transform,opacity] duration-300 ease-[cubic-bezier(.16,1,.3,1)] data-starting-style:translate-x-full data-ending-style:translate-x-full data-starting-style:opacity-80 data-ending-style:opacity-80 focus:outline-none motion-reduce:transition-none"
				>
					<div class="relative border-b border-[#E7EEF3] px-5 pt-5 pb-4">
						<div class="absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,#174F82_0%,#006FB4_60%,#D8AA43_88%,#9B0010_100%)]"></div>

						<div class="flex items-start justify-between gap-4">
							<div class="flex min-w-0 items-center gap-3">
								<img
									src={komdigiLogo}
									alt=""
									width="46"
									height="46"
									class="size-[46px] shrink-0 object-contain"
								/>

								<div class="min-w-0">
									<p class="text-[9px] font-bold tracking-[.16em] text-[#174F82] uppercase">
										KOMDIGI
									</p>

									<Dialog.Title class="mt-1 max-w-[250px] text-[13px] leading-[1.4] font-semibold tracking-[-.015em] text-[#203541]">
										Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
									</Dialog.Title>
								</div>
							</div>

							<Dialog.Close
								class="grid size-11 shrink-0 place-items-center rounded-xl bg-[#F4F7F9] text-[#526671] transition duration-150 hover:bg-[#ECF2F5] hover:text-[#174F82] active:scale-95 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#174F82]/20"
								aria-label="Tutup navigasi"
							>
								<X size={20} strokeWidth={1.8} aria-hidden="true" />
							</Dialog.Close>
						</div>

						<Dialog.Description class="mt-4 text-[12px] leading-[1.6] text-[#73808A]">
							Akses profil, layanan, informasi publik dan publikasi Balmon Pekanbaru.
						</Dialog.Description>

						<div class="mt-4 flex items-end gap-[3px]" aria-hidden="true">
							<span class="h-2 w-[7px] bg-[#D8AA43]/40 [clip-path:polygon(50%_0%,100%_100%,0%_100%)]"></span>
							<span class="h-[14px] w-[7px] bg-[#D8AA43] [clip-path:polygon(50%_0%,100%_100%,0%_100%)]"></span>
							<span class="h-2 w-[7px] bg-[#D8AA43]/40 [clip-path:polygon(50%_0%,100%_100%,0%_100%)]"></span>
							<div class="ml-2 h-px flex-1 bg-gradient-to-r from-[#D8AA43]/30 to-transparent"></div>
						</div>
					</div>

					<div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
						<nav aria-label="Navigasi mobile" data-sveltekit-preload-data="hover">
							<ul class="space-y-1">
								{#each navigation as item}
									<li>
										{#if item.children}
											<button
												type="button"
												onclick={() => toggleSection(item.label)}
												aria-expanded={openSection === item.label}
												class={[
													'group flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3.5 text-left text-[14px] font-semibold transition-colors duration-150 hover:bg-[#F3F7F9] hover:text-[#174F82] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#174F82]/18',
													isActive(item.href)
														? 'bg-[#EDF4F8] text-[#174F82]'
														: 'text-[#344A57]'
												]}
											>
												<div class="flex min-w-0 items-center gap-3">
													<span
														class={[
															'h-5 w-[3px] shrink-0 rounded-full',
															isActive(item.href) ? 'bg-[#D8AA43]' : 'bg-transparent'
														]}
													></span>

													<span>{item.label}</span>
												</div>

												<ChevronDown
													size={17}
													strokeWidth={1.8}
													class={[
														'shrink-0 transition-transform duration-200',
														openSection === item.label && 'rotate-180'
													]}
												/>
											</button>

											<div
												class={[
													'grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out',
													openSection === item.label
														? 'grid-rows-[1fr] opacity-100'
														: 'grid-rows-[0fr] opacity-0'
												]}
											>
												<div class="min-h-0">
													<div class="mt-1 ml-[21px] border-l border-[#DCE7EE] pl-3">
														<div class="space-y-0.5 py-1">
															{#each item.children as child}
																<a
																	href={child.href}
																	onclick={closeNavigation}
																	aria-current={isActive(child.href) ? 'page' : undefined}
																	class={[
																		'group flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-3 text-[13px] font-medium transition-colors duration-150 hover:bg-[#F3F7F9] hover:text-[#174F82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/18',
																		isActive(child.href)
																			? 'bg-[#EDF4F8] text-[#174F82]'
																			: 'text-[#60727D]'
																	]}
																>
																	<span>{child.label}</span>

																	<ArrowUpRight
																		size={14}
																		strokeWidth={1.7}
																		class="shrink-0 text-[#98A5AD] transition duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#174F82]"
																	/>
																</a>
															{/each}

															<a
																href={item.href}
																onclick={closeNavigation}
																class="mt-1 flex min-h-10 items-center justify-between rounded-[10px] px-3 text-[11.5px] font-semibold text-[#174F82] transition-colors hover:bg-[#F7FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174F82]/18"
															>
																<span>Lihat semua {item.label}</span>
																<ArrowUpRight size={13} strokeWidth={1.7} />
															</a>
														</div>
													</div>
												</div>
											</div>
										{:else}
											<a
												href={item.href}
												onclick={closeNavigation}
												aria-current={isActive(item.href) ? 'page' : undefined}
												class={[
													'flex min-h-12 items-center gap-3 rounded-xl px-3.5 text-[14px] font-semibold transition-colors duration-150 hover:bg-[#F3F7F9] hover:text-[#174F82] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#174F82]/18',
													isActive(item.href)
														? 'bg-[#EDF4F8] text-[#174F82]'
														: 'text-[#344A57]'
												]}
											>
												<span
													class={[
														'h-5 w-[3px] shrink-0 rounded-full',
														isActive(item.href) ? 'bg-[#D8AA43]' : 'bg-transparent'
													]}
												></span>

												<span>{item.label}</span>
											</a>
										{/if}
									</li>
								{/each}
							</ul>
						</nav>
					</div>

					<div class="shrink-0 border-t border-[#E7EEF3] bg-white/95 p-4 backdrop-blur-xl">
						<a
							href="/layanan/pengaduan-gangguan"
							onclick={closeNavigation}
							class="group flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#9B0010] px-5 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(155,0,16,.14)] transition duration-150 hover:bg-[#82000D] hover:shadow-[0_10px_28px_rgba(155,0,16,.18)] active:scale-[.985] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#9B0010]/20 focus-visible:ring-offset-2 motion-reduce:transform-none"
						>
							<TriangleAlert size={18} strokeWidth={1.8} />
							<span>Pengaduan Gangguan</span>

							<ArrowUpRight
								size={15}
								strokeWidth={1.8}
								class="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
							/>
						</a>

						<p class="mt-3 text-center text-[10px] leading-[1.5] text-[#89969E]">
							Layanan informasi dan pengaduan Balmon Pekanbaru
						</p>
					</div>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	</div>

	<div
		class={[
			'pointer-events-none absolute inset-x-0 bottom-[-1px] h-px bg-[linear-gradient(90deg,transparent_35%,rgba(216,170,67,.30)_50%,transparent_65%)] transition-opacity duration-300',
			heroMode ? 'opacity-0' : 'opacity-100'
		]}
	></div>
</header>