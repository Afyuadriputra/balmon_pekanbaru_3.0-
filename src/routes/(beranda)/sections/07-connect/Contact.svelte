<script lang="ts">
	import {
		ArrowRight,
		ArrowUpRight,
		AtSign,
		BookOpen,
		CircleHelp,
		Clock3,
		Mail,
		MapPinned,
		MessageCircle,
		Phone,
		TriangleAlert
	} from '@lucide/svelte';

	const latitude = 0.4410711688313704;
	const longitude = 101.42136007621846;

	const googleMapsUrl =
		`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

	const googleMapsEmbedUrl =
		`https://www.google.com/maps?q=${latitude},${longitude}&z=17&hl=id&output=embed`;

	let mapLoaded = $state(false);

	const actions = [
		{
			label: 'Edukasi Spektrum',
			description: 'Materi, video, dan pembelajaran',
			href: '/edukasi',
			icon: BookOpen,
			tone: 'blue'
		},
		{
			label: 'FAQ',
			description: 'Pertanyaan yang sering ditanyakan',
			href: '/layanan/faq',
			icon: CircleHelp,
			tone: 'blue'
		},
		{
			label: 'Kontak Kami',
			description: 'Pertanyaan atau konsultasi',
			href: '/kontak',
			icon: MessageCircle,
			tone: 'blue'
		},
		{
			label: 'Pengaduan',
			description: 'Laporkan gangguan frekuensi',
			href: '/layanan/pengaduan-gangguan',
			icon: TriangleAlert,
			tone: 'danger'
		}
	] as const;
</script>

<div class="grid gap-2.5 sm:gap-3">

	<!-- =====================================================
		TOP ACTION ROW
	===================================================== -->

	<div class="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
		{#each actions as action}
			{@const Icon = action.icon}

			<a
				href={action.href}
				class={[
					'group relative flex min-h-[76px] items-start justify-between overflow-hidden rounded-[12px] p-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761A0]/30 focus-visible:ring-offset-2 sm:min-h-[86px] sm:p-3.5',
					action.tone === 'blue' &&
						'bg-white border border-[#E1EAF0] shadow-[0_4px_16px_rgba(16,47,70,.035)] hover:-translate-y-0.5 hover:border-[#C8DCE8] hover:shadow-[0_7px_22px_rgba(16,47,70,.07)]',
					action.tone === 'danger' &&
						'bg-white border border-[#E1EAF0] shadow-[0_4px_16px_rgba(16,47,70,.035)] hover:-translate-y-0.5 hover:border-[#E4C7CB] hover:shadow-[0_7px_22px_rgba(155,0,16,.07)]'
				]}
			>
				<div class="min-w-0">
					<!-- Icon -->
					<span
						class={[
							'grid size-7 place-items-center rounded-full text-white sm:size-8',
							action.tone === 'blue' && 'bg-[#0874D1]',
							action.tone === 'danger' && 'bg-[#D72A38]'
						]}
					>
						<Icon size={14} strokeWidth={1.8} />
					</span>

					<div class="mt-2">
						<h3
							class="text-[9px] leading-tight font-bold text-[#173B53] sm:text-[10px]"
						>
							{action.label}
						</h3>

						<p
							class="mt-0.5 max-w-[130px] text-[7px] leading-[1.35] text-[#526775] sm:text-[8px]"
						>
							{action.description}
						</p>
					</div>
				</div>

				<!-- Arrow -->
				<span
					class="grid size-6 shrink-0 place-items-center rounded-full bg-[#F2F6F9] text-[#1761A0] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
				>
					<ArrowUpRight size={11} strokeWidth={1.8} />
				</span>
			</a>
		{/each}
	</div>

	<!-- =====================================================
		BOTTOM CONTACT / MAP ROW
	===================================================== -->

	<div class="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-2.5">

		<!-- ADDRESS -->
		<div
			class="rounded-[12px] border border-[#E1EAF0] bg-white p-3 shadow-[0_4px_16px_rgba(16,47,70,.035)] sm:p-3.5"
		>
			<div class="flex items-start justify-between">
				<div
					class="grid size-7 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]"
				>
					<MapPinned size={13} strokeWidth={1.8} />
				</div>

				<a
					href={googleMapsUrl}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Buka lokasi Balmon Pekanbaru di Google Maps"
					class="grid size-6 place-items-center rounded-full bg-[#F3F7FA] text-[#1761A0]"
				>
					<ArrowUpRight size={11} strokeWidth={1.8} />
				</a>
			</div>

			<p
				class="mt-3 text-[8px] font-bold tracking-[0.08em] text-[#173B53] uppercase"
			>
				Alamat Kantor
			</p>

			<p
				class="mt-1 text-[8px] leading-[1.5] text-[#526775] sm:text-[9px]"
			>
				Jl. Soekarno - Hatta No. 244,
				Arengka Atas, Pekanbaru,
				Riau 28125
			</p>

			<a
				href={googleMapsUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="mt-3 inline-flex min-h-7 items-center gap-1.5 rounded-md border border-[#BFD5E2] px-2.5 text-[8px] font-semibold text-[#1761A0] transition hover:bg-[#1761A0] hover:text-white"
			>
				<span>Petunjuk Lokasi</span>
				<ArrowRight size={10} strokeWidth={1.8} />
			</a>
		</div>

		<!-- GOOGLE MAPS — SPAN 2 -->
		<div
			class="relative col-span-1 min-h-[190px] overflow-hidden rounded-[12px] border border-[#DDE8EE] bg-[#EAF1F5] shadow-[0_4px_16px_rgba(16,47,70,.035)] sm:col-span-2 sm:min-h-[190px]"
		>
			{#if mapLoaded}
				<iframe
					src={googleMapsEmbedUrl}
					title="Lokasi Balmon Pekanbaru di Google Maps"
					class="absolute inset-0 size-full border-0"
					referrerpolicy="no-referrer-when-downgrade"
					allowfullscreen
				></iframe>
			{:else}
				<button
					type="button"
					onclick={() => (mapLoaded = true)}
					class="absolute inset-0 flex min-h-[190px] w-full flex-col items-center justify-center gap-2 bg-[#EAF1F5] text-sm font-semibold text-[#174F82] transition-colors hover:bg-[#E1EDF3] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0874D1]"
				>
					<MapPinned size={22} strokeWidth={1.8} aria-hidden="true" />
					<span>Muat peta interaktif</span>
				</button>
			{/if}

			<!-- Map badge -->
			<div
				class="pointer-events-none absolute top-2.5 left-2.5 rounded-md bg-white/95 px-2.5 py-1.5 shadow-[0_3px_12px_rgba(0,0,0,.12)] backdrop-blur-sm"
			>
				<div class="flex items-center gap-1.5">
					<MapPinned
						size={10}
						strokeWidth={1.9}
						class="text-[#1761A0]"
					/>

					<span class="text-[8px] font-bold text-[#173B53]">
						Balmon Pekanbaru
					</span>
				</div>
			</div>

			<!-- Google Maps CTA -->
			<a
				href={googleMapsUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="absolute right-2.5 bottom-2.5 inline-flex min-h-7 items-center gap-1.5 rounded-md bg-[#174F82] px-2.5 text-[8px] font-semibold text-white shadow-md transition hover:bg-[#123F69]"
			>
				<span>Buka Google Maps</span>
				<ArrowUpRight size={10} strokeWidth={1.8} />
			</a>
		</div>

		<!-- CONTACT -->
		<div
			class="rounded-[12px] border border-[#E1EAF0] bg-white p-3 shadow-[0_4px_16px_rgba(16,47,70,.035)] sm:p-3.5"
		>
			<p
				class="text-[8px] font-bold tracking-[0.08em] text-[#173B53] uppercase"
			>
				Hubungi Kami
			</p>

			<div class="mt-3 space-y-2.5">

				<!-- Phone -->
				<a
					href="tel:+6276165735"
					class="group flex items-center gap-2"
				>
					<div class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]">
						<Phone size={11} strokeWidth={1.8} />
					</div>

					<span class="text-[8px] font-medium text-[#647984]">
						(0761) 65735
					</span>
				</a>

				<!-- Email -->
				<a
					href="mailto:upt_pekanbaru@postel.go.id"
					class="group flex min-w-0 items-center gap-2"
				>
					<div class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]">
						<Mail size={11} strokeWidth={1.8} />
					</div>

					<span class="truncate text-[8px] font-medium text-[#647984]">
						upt_pekanbaru@postel.go.id
					</span>
				</a>

				<!-- Instagram -->
				<a
					href="https://www.instagram.com/balmon_pekanbaru/"
					target="_blank"
					rel="noopener noreferrer"
					class="group flex items-center gap-2"
				>
					<div class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]">
						<AtSign size={11} strokeWidth={1.8} />
					</div>

					<span class="text-[8px] font-medium text-[#647984]">
						@balmon_pekanbaru
					</span>

					<ArrowUpRight
						size={9}
						strokeWidth={1.8}
						class="ml-auto text-[#9AAAB4]"
					/>
				</a>

				<!-- Hours -->
				<div class="flex items-start gap-2">
					<div class="grid size-6 shrink-0 place-items-center rounded-full bg-[#EDF5FA] text-[#1761A0]">
						<Clock3 size={11} strokeWidth={1.8} />
					</div>

					<span class="text-[8px] leading-[1.4] text-[#647984]">
						Senin – Jumat<br />
						08.00 – 16.00 WIB
					</span>
				</div>
			</div>
		</div>
	</div>
</div>