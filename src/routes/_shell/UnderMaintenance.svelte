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

	<meta
		name="description"
		content={description}
	/>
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
			<p
				class="text-[9px] font-bold tracking-[0.16em] text-[#174F82] uppercase sm:text-[10px]"
			>
				{statusLabel}
			</p>

			<!-- Heading -->
			<h1
				id="maintenance-title"
				class="mt-4 max-w-[560px] text-[clamp(2.7rem,5vw,5.4rem)] leading-[0.9] font-semibold tracking-[-0.07em] text-[#102F46]"
			>
				{title}
			</h1>

			<!-- Description -->
			<p
				class="mt-5 max-w-[440px] text-[13px] leading-6 text-[#657985] sm:text-[14px]"
			>
				{description}
			</p>

			<!-- Divider -->
			<div class="mt-7 h-px w-12 bg-[#C7942F]"></div>

			<!-- Actions -->
			<div class="mt-6 flex flex-wrap items-center gap-3">
				<a
					href="/"
					class="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#123F69] px-5 text-[12px] font-semibold text-white transition duration-200 hover:bg-[#0B3154] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01AFEE]/30 focus-visible:ring-offset-2 sm:min-h-12 sm:text-[13px]"
				>
					Kembali ke Beranda
				</a>

				<button
					type="button"
					onclick={goBack}
					class="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#CCD9E0] bg-transparent px-5 text-[12px] font-semibold text-[#536671] transition duration-200 hover:border-[#174F82] hover:text-[#174F82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01AFEE]/25 focus-visible:ring-offset-2 sm:min-h-12 sm:text-[13px]"
				>
					Kembali
				</button>
			</div>

			<!-- Brand -->
			<p
				class="mt-8 text-[8px] font-semibold tracking-[0.16em] text-[#9AA6AD] uppercase"
			>
				Balmon Pekanbaru · KOMDIGI
			</p>
		</div>

		<!-- =====================================================
			VIDEO
		===================================================== -->

		<div class="order-1 lg:order-2">
			<div
				class="relative overflow-hidden rounded-[18px] bg-[#E8EEF2]"
			>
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
				<p
					class="text-[8px] font-medium tracking-[0.12em] text-[#89979F] uppercase"
				>
					Balmon Pekanbaru
				</p>

				<p
					class="text-[8px] font-medium tracking-[0.08em] text-[#A1ADB4] uppercase"
				>
					Currently updating
				</p>
			</div>
		</div>
	</div>
</section>