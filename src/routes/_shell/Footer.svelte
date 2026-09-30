<script lang="ts">
	import { ArrowRight, ArrowUp } from '@lucide/svelte';

	import { navigation } from './data/navigation';
	import komdigiLogo from './static/Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_(2024).svg';

	const socials = [
		{
			label: 'YouTube',
			href: '#',
			type: 'youtube'
		},
		{
			label: 'Instagram',
			href: 'https://www.instagram.com/balmon_pekanbaru/',
			type: 'instagram'
		},
		{
			label: 'Facebook',
			href: '#',
			type: 'facebook'
		}
	] as const;

	function scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}
</script>

<footer class="overflow-hidden bg-[#07345C] text-white">
	<!-- =====================================================
		CTA IMAGE BANNER
		RATIO BACKGROUND: ± 6.4 : 1
	===================================================== -->

	<section
		class="relative aspect-[6.4/1] min-h-[150px] w-full overflow-hidden sm:min-h-[165px] lg:min-h-[175px]"
		aria-label="Ajakan layanan publik"
	>
		<!--
			IMAGE PLACEHOLDER

			Ganti bagian ini dengan background asli.

			Rasio gambar:
			± 6.4 : 1

			Contoh:
			1920 × 300 px
			2560 × 400 px
		-->
		<div
			class="absolute inset-0 bg-[#0B3154]"
			aria-hidden="true"
		>
			<div
				class="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_70%_45%,rgba(40,126,201,.32),transparent_45%)]"
			>
				<div class="text-center">
					<p
						class="text-[8px] font-bold tracking-[0.16em] text-white/75 uppercase sm:text-[9px]"
					>
						Background Image Placeholder
					</p>

					<p class="mt-1 text-[9px] text-white/25 sm:text-[10px]">
						Rasio 6.4 : 1
					</p>
				</div>
			</div>
		</div>

		<!-- Image scrim -->
		<div
			class="absolute inset-0 bg-gradient-to-r from-[#052847]/95 via-[#07345C]/55 to-[#07345C]/45"
			aria-hidden="true"
		></div>

		<!-- Atmospheric glow -->
		<div
			class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(25,123,201,.28),transparent_38%)]"
			aria-hidden="true"
		></div>

		<!-- CTA CONTENT -->
		<div
			class="relative mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-7 lg:px-10 xl:px-14"
		>
			<!-- BRAND -->
			<div class="flex min-w-0 items-center gap-3 sm:gap-4">
				<div
					class="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 backdrop-blur-sm sm:size-11"
				>
					<img
						src={komdigiLogo}
						alt="Komdigi"
						loading="lazy"
						decoding="async"
						class="size-8 object-contain brightness-0 invert sm:size-9"
					/>
				</div>

				<div class="min-w-0">
					<p
						class="text-[7px] font-semibold tracking-[0.08em] text-white/70 sm:text-[8px]"
					>
						BALAI MONITOR SPEKTRUM
					</p>

					<p
						class="mt-0.5 max-w-[170px] text-[8px] leading-[1.25] font-semibold text-white sm:max-w-[220px] sm:text-[9px]"
					>
						Frekuensi Radio Kelas I Pekanbaru
					</p>
				</div>
			</div>

			<!-- MAIN MESSAGE -->
			<div class="hidden flex-1 text-center md:block">
				<h2
					class="text-[clamp(1.15rem,2vw,1.7rem)] leading-[1.05] font-bold tracking-[-0.035em] text-white"
				>
					Mari Jaga Spektrum
					<span class="block text-[#B8E6FF]">
						untuk Indonesia yang Lebih Terhubung
					</span>
				</h2>
			</div>

			<!-- CTA -->
			<a
				href="/#services"
				class="group inline-flex min-h-9 shrink-0 items-center gap-2 rounded-md bg-white px-3.5 text-[9px] font-bold text-[#174F82] shadow-[0_6px_20px_rgba(0,0,0,.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F2F9FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07345C] sm:min-h-10 sm:px-4 sm:text-[10px]"
			>
				<span>Akses Layanan Publik</span>

				<ArrowRight
					size={13}
					strokeWidth={1.9}
					class="transition-transform duration-200 group-hover:translate-x-0.5"
				/>
			</a>
		</div>
	</section>

	<!-- =====================================================
		MAIN FOOTER
	===================================================== -->

	<div class="border-t border-white/[0.08]">
		<div
			class="mx-auto flex min-h-[92px] w-full max-w-[1440px] items-center gap-6 px-5 py-5 sm:px-7 lg:px-10 xl:px-14"
		>
			<!-- LEFT BRAND STATEMENT -->
			<div class="hidden shrink-0 md:block md:w-[190px] lg:w-[220px]">
				<p
					class="max-w-[150px] text-[10px] leading-[1.45] font-medium text-white/65 lg:text-[11px]"
				>
					Spektrum Tertib
					<span class="block text-white">
						Indonesia Terhubung
					</span>
				</p>
			</div>

			<!-- NAVIGATION -->
			<nav
				aria-label="Footer navigation"
				data-sveltekit-preload-data="hover"
				class="flex min-w-0 flex-1 items-center justify-center"
			>
				<ul
					class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-5 lg:gap-x-7"
				>
					{#each navigation as item}
						<li>
							<a
								href={item.href}
								class="text-[9px] font-medium text-white/75 transition-colors duration-150 hover:text-white focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 sm:text-[10px]"
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<!-- SOCIAL + BACK TO TOP -->
			<div
				class="flex shrink-0 items-center gap-3 border-l border-white/[0.08] pl-4 sm:gap-4 sm:pl-5"
			>
				<!-- Social -->
				<div class="hidden items-center gap-2 sm:flex">
					<p
						class="mr-1 text-[8px] font-medium text-white/75"
					>
						Ikuti Kami
					</p>

					{#each socials as social}
						<a
							href={social.href}
							target={social.href.startsWith('http') ? '_blank' : undefined}
							rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
							aria-label={social.label}
							class="grid size-7 place-items-center rounded-full text-white/65 transition-all duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
						>
							{#if social.type === 'instagram'}
								<!-- Instagram SVG -->
								<svg
									viewBox="0 0 24 24"
									fill="none"
									class="size-[14px]"
									aria-hidden="true"
								>
									<rect
										x="3"
										y="3"
										width="18"
										height="18"
										rx="5"
										stroke="currentColor"
										stroke-width="1.8"
									/>

									<circle
										cx="12"
										cy="12"
										r="4"
										stroke="currentColor"
										stroke-width="1.8"
									/>

									<circle
										cx="17.5"
										cy="6.5"
										r="1"
										fill="currentColor"
									/>
								</svg>
							{:else if social.type === 'youtube'}
								<!-- YouTube SVG -->
								<svg
									viewBox="0 0 24 24"
									fill="currentColor"
									class="size-[15px]"
									aria-hidden="true"
								>
									<path
										d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12s0 5.8.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5 0 .5-5.8.5-5.8s0-5.8-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"
									/>
								</svg>
							{:else if social.type === 'facebook'}
								<!-- Facebook SVG -->
								<svg
									viewBox="0 0 24 24"
									fill="currentColor"
									class="size-[15px]"
									aria-hidden="true"
								>
									<path
										d="M14 8h3V4.5c-.5-.1-1.8-.2-3.3-.2-3.3 0-5.5 2-5.5 5.6V13H5v4h3.2v7h4.2v-7h3.5l.6-4h-4.1V10c0-1.2.3-2 1.6-2Z"
									/>
								</svg>
							{/if}
						</a>
					{/each}
				</div>

				<!-- Back To Top -->
				<button
					type="button"
					onclick={scrollToTop}
					aria-label="Kembali ke atas"
					class="group grid size-9 shrink-0 place-items-center rounded-lg bg-white text-[#174F82] shadow-[0_4px_15px_rgba(0,0,0,.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F1F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07345C] sm:size-10"
				>
					<ArrowUp
						size={16}
						strokeWidth={1.8}
						class="transition-transform duration-200 group-hover:-translate-y-0.5"
					/>
				</button>
			</div>
		</div>

		<!-- COPYRIGHT -->
		<div
			class="border-t border-white/[0.06] px-5 py-3 text-center sm:px-7 lg:px-10"
		>
			<p class="text-[8px] text-white/75 sm:text-[9px]">
				© 2026 Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
				<span class="mx-1.5 text-white/15">·</span>
				Kementerian Komunikasi dan Digital Republik Indonesia
			</p>
		</div>
	</div>
</footer>