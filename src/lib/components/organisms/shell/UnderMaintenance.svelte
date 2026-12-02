<script lang="ts">
	type Variant = '404' | 'maintenance' | 'error';

	let {
		title,
		description,
		variant = 'maintenance'
	} = $props<{
		title: string;
		description: string;
		variant?: Variant;
	}>();

	const statusLabel = $derived(
		variant === '404'
			? '404 · Halaman Belum Tersedia'
			: variant === 'error'
				? 'Terjadi Kendala'
				: 'Sedang Dalam Pengembangan'
	);

	function goBack() {
		if (window.history.length > 1) {
			window.history.back();
			return;
		}

		window.location.href = '/';
	}
</script>

<svelte:head>
	<title>{title} · Balmon Pekanbaru</title>

	<meta name="description" content={description} />
</svelte:head>

<section
	class="flex min-h-[calc(100svh-72px)] items-center bg-[#F8FAFB] px-5 py-8 sm:px-8 lg:min-h-[calc(100svh-87px)] lg:px-12"
	aria-labelledby="maintenance-title"
>
	<div
		class="mx-auto grid w-full max-w-[1280px] items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 xl:gap-20"
	>
		<!-- =====================================================
			CONTENT
		===================================================== -->

		<div class="order-2 lg:order-1">
			<!-- Eyebrow -->
			<p class="text-xs font-bold tracking-[0.14em] text-komdigi-royal uppercase">
				{statusLabel}
			</p>

			<!-- Heading -->
			<h1
				id="maintenance-title"
				class="mt-4 max-w-[560px] text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.05em] text-primary-navy"
			>
				{title}
			</h1>

			<!-- Description -->
			<p class="mt-5 max-w-[460px] text-sm leading-6 text-ink-muted sm:text-base">
				{description}
			</p>

			<!-- Divider -->
			<div class="mt-7 h-px w-12 bg-institutional-gold"></div>

			<!-- Actions -->
			<div class="mt-6 flex flex-wrap items-center gap-3">
				<a
					href="/"
					class="inline-flex min-h-11 items-center justify-center rounded-lg bg-komdigi-navy-mid px-5 text-sm font-semibold text-white transition duration-200 hover:bg-[#0B3154] focus-visible:ring-2 focus-visible:ring-[#01AFEE]/30 focus-visible:ring-offset-2 focus-visible:outline-none sm:min-h-12"
				>
					Kembali ke Beranda
				</a>

				<a
					href="/layanan"
					class="inline-flex min-h-11 items-center justify-center rounded-lg border border-border-subtle bg-white px-5 text-sm font-semibold text-komdigi-navy-mid transition duration-200 hover:border-komdigi-royal hover:text-komdigi-royal focus-visible:ring-2 focus-visible:ring-[#01AFEE]/25 focus-visible:ring-offset-2 focus-visible:outline-none sm:min-h-12"
				>
					Layanan Publik
				</a>

				<button
					type="button"
					onclick={goBack}
					class="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#CCD9E0] bg-transparent px-5 text-sm font-semibold text-ink-muted transition duration-200 hover:border-komdigi-royal hover:text-komdigi-royal focus-visible:ring-2 focus-visible:ring-[#01AFEE]/25 focus-visible:ring-offset-2 focus-visible:outline-none sm:min-h-12"
				>
					Kembali
				</button>
			</div>

			<!-- Brand -->
			<p class="mt-8 text-xs font-semibold tracking-[0.14em] text-ink-muted uppercase">
				Balmon Pekanbaru · KOMDIGI
			</p>
		</div>

		<!-- =====================================================
			VIDEO
		===================================================== -->

		<div class="order-1 lg:order-2">
			<div class="relative overflow-hidden rounded-[18px] bg-[#E8EEF2]">
				<video
					class="block aspect-[16/10] w-full object-cover"
					src="/maintanance.mp4"
					autoplay
					muted
					loop
					playsinline
					preload="auto"
					aria-label="Video halaman sedang dalam pengembangan"
				></video>
			</div>

			<!-- Caption -->
			<div class="mt-3 flex items-center justify-between">
				<p class="text-xs font-medium tracking-[0.1em] text-ink-muted uppercase">
					Balmon Pekanbaru
				</p>

				<p class="text-xs font-medium tracking-[0.06em] text-ink-muted uppercase">Status Layanan</p>
			</div>
		</div>
	</div>
</section>
