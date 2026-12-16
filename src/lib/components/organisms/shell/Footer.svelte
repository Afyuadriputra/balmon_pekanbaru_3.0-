<script lang="ts">
	import { ArrowUp, ExternalLink, MessageSquareText } from '@lucide/svelte';

	import { navigation } from './data/navigation';
	import { WEBSITE_FEEDBACK_META, WEBSITE_FEEDBACK_URL } from '$lib/config/feedback';
	import footerImage from '$lib/assets/branding/footer-banner.webp';

	const socials = [
		{
			label: 'Instagram',
			href: 'https://www.instagram.com/balmon_pekanbaru/',
			type: 'instagram'
		}
	] as const;

	function scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}
</script>

<footer
	class="overflow-hidden bg-[#07345C] text-white [contain-intrinsic-size:350px] [content-visibility:auto]"
>
	<!-- =====================================================
		CTA IMAGE BANNER
		RATIO BACKGROUND: ± 6.4 : 1
	===================================================== -->

	<!-- Footer banner -->
	<section
		class="relative aspect-[6.4/1] w-full overflow-hidden bg-[#07345C]"
		aria-label="Banner Balmon Pekanbaru"
	>
		<img
			src={footerImage}
			alt="Banner Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru"
			width="1920"
			height="300"
			loading="lazy"
			decoding="async"
			class="absolute inset-0 size-full object-contain"
		/>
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
				<p class="max-w-[170px] text-xs leading-[1.45] font-medium text-white/75">
					Spektrum Tertib
					<span class="block text-white"> Indonesia Terhubung </span>
				</p>
			</div>

			<!-- NAVIGATION -->
			<nav
				aria-label="Footer navigation"
				data-sveltekit-preload-data="hover"
				class="flex min-w-0 flex-1 items-center justify-center"
			>
				<ul
					class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-x-5 lg:gap-x-6"
				>
					{#each navigation as item (item.label)}
						<li>
							<a
								href={item.href}
								class="inline-flex min-h-11 items-center px-1.5 text-xs font-medium text-white/80 transition-colors duration-160 hover:text-white focus-visible:rounded focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:outline-none sm:text-sm"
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
					<p class="mr-1 text-xs font-medium text-white/80">Ikuti Kami</p>

					{#each socials as social (social.label)}
						<a
							href={social.href}
							target={social.href.startsWith('http') ? '_blank' : undefined}
							rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
							aria-label={social.label}
							class="grid size-11 place-items-center rounded-full text-white/75 transition-[background-color,color,transform] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:outline-none active:scale-[0.985] motion-reduce:transition-none"
						>
							{#if social.type === 'instagram'}
								<!-- Instagram SVG -->
								<svg viewBox="0 0 24 24" fill="none" class="size-[14px]" aria-hidden="true">
									<rect
										x="3"
										y="3"
										width="18"
										height="18"
										rx="5"
										stroke="currentColor"
										stroke-width="1.8"
									/>

									<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8" />

									<circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
								</svg>
							{:else if social.type === 'youtube'}
								<!-- YouTube SVG -->
								<svg viewBox="0 0 24 24" fill="currentColor" class="size-[15px]" aria-hidden="true">
									<path
										d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12s0 5.8.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5 0 .5-5.8.5-5.8s0-5.8-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"
									/>
								</svg>
							{:else if social.type === 'facebook'}
								<!-- Facebook SVG -->
								<svg viewBox="0 0 24 24" fill="currentColor" class="size-[15px]" aria-hidden="true">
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
					class="group grid size-11 shrink-0 place-items-center rounded-lg bg-white text-[#174F82] shadow-[0_4px_15px_rgba(0,0,0,.12)] transition-[background-color,transform,box-shadow] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:-translate-y-0.5 hover:bg-[#F1F8FC] focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07345C] focus-visible:outline-none active:scale-[0.985] motion-reduce:transition-none"
				>
					<ArrowUp
						size={18}
						strokeWidth={1.8}
						class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
					/>
				</button>
			</div>
		</div>

		<!-- WEBSITE EVALUATION SURVEY -->
		<div class="border-t border-white/[0.06] px-5 py-3 sm:px-7 lg:px-10">
			<div
				class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-white/80"
			>
				<span>Bantu tingkatkan kualitas layanan informasi kami:</span>
				<a
					href={WEBSITE_FEEDBACK_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors duration-160 hover:text-[#7FD4FF] hover:decoration-[#7FD4FF] focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none motion-reduce:transition-none"
				>
					<MessageSquareText size={14} strokeWidth={1.9} aria-hidden="true" />
					<span>{WEBSITE_FEEDBACK_META.footerLabel}</span>
					<ExternalLink size={12} strokeWidth={1.9} class="opacity-85" aria-hidden="true" />
					<span class="sr-only"> (buka di tab baru)</span>
				</a>
				<span class="text-white/70">({WEBSITE_FEEDBACK_META.note})</span>
			</div>
		</div>

		<!-- COPYRIGHT -->
		<div class="border-t border-white/[0.06] px-5 py-3 text-center sm:px-7 lg:px-10">
			<p class="text-xs text-white/80">
				© 2026 Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
				<span class="mx-1.5 text-white/25">·</span>
				Kementerian Komunikasi dan Digital Republik Indonesia
			</p>
		</div>
	</div>
</footer>
