<script lang="ts">
	import type { PageProps } from './$types';
	import {
		AlertCircle,
		ArrowLeft,
		CheckCircle2,
		Clock,
		Mail,
		MapPin,
		Phone,
		ShieldCheck,
		TriangleAlert
	} from '@lucide/svelte';

	let { data }: PageProps = $props();
	const complaint = $derived(data.complaint);
	const contact = $derived(data.contact);
</script>

<svelte:head>
	<title>Pengaduan Gangguan Frekuensi Radio | Balmon Pekanbaru</title>
	<meta
		name="description"
		content="Prosedur resmi, persyaratan pelaporan, dan kanal kontak pengaduan gangguan interferensi frekuensi radio di wilayah Provinsi Riau."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1040px] px-4 sm:px-6 lg:px-8">
		<!-- Back Button -->
		<a
			href="/layanan"
			class="inline-flex items-center gap-2 text-[12px] font-semibold text-[#174F82] transition hover:text-[#0A3258]"
		>
			<ArrowLeft size={14} />
			Kembali ke Katalog Layanan
		</a>

		<!-- Header -->
		<header class="mt-6 border-b border-[#E3EBF0] pb-8">
			<div class="inline-flex items-center gap-2 rounded-full bg-[#FFF4E6] px-3 py-1 text-[10px] font-bold tracking-wider text-[#A06717] uppercase">
				<TriangleAlert size={13} />
				{complaint.eyebrow}
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,3.8vw,2.75rem)] leading-[1.15] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				{complaint.title}
			</h1>

			<p class="mt-3 max-w-[800px] text-[13.5px] leading-[1.75] text-[#526977] sm:text-[14.5px]">
				{complaint.description}
			</p>
		</header>

		<!-- Alert Box: Prioritas Keselamatan -->
		<div class="mt-8 flex items-start gap-4 rounded-xl border border-[#CFE1EE] bg-[#EEF6FB] p-5 text-[#103E65]">
			<ShieldCheck size={22} class="shrink-0 text-[#1761A0]" />
			<div class="text-[13px] leading-[1.65]">
				<p class="font-bold">Prioritas Khusus Keselamatan Jiwa (Safety of Life)</p>
				<p class="mt-1 text-[#41627D]">
					Laporan interferensi pada frekuensi navigasi penerbangan (Aeronautical), komunikasi maritim (GMDSS), SAR, dan nomor darurat ditindaklanjuti secara instan oleh Unit Reaksi Cepat Balmon Pekanbaru.
				</p>
			</div>
		</div>

		<!-- Grid: Persyaratan & Alur -->
		<div class="mt-10 grid gap-8 md:grid-cols-2">
			<!-- Persyaratan Laporan -->
			<section
				aria-labelledby="heading-syarat"
				class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-7"
			>
				<div class="flex items-center gap-2.5">
					<span class="h-3.5 w-1 rounded-full bg-[#C7942F]"></span>
					<h2 id="heading-syarat" class="text-[16px] font-semibold text-[#102F46]">
						Informasi yang Harus Disiapkan
					</h2>
				</div>
				<p class="mt-2 text-[12.5px] text-[#647984]">
					Kelengkapan data berikut mempercepat tim teknis mengidentifikasi sinyal pengganggu di lapangan:
				</p>

				<ul class="mt-5 space-y-3">
					{#each complaint.requiredInformation as info}
						<li class="flex items-start gap-3 text-[12.5px] leading-[1.6] text-[#415763]">
							<CheckCircle2 size={16} class="mt-0.5 shrink-0 text-[#178239]" />
							<span>{info}</span>
						</li>
					{/each}
				</ul>
			</section>

			<!-- Alur Penanganan -->
			<section
				aria-labelledby="heading-alur"
				class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-7"
			>
				<div class="flex items-center gap-2.5">
					<span class="h-3.5 w-1 rounded-full bg-[#174F82]"></span>
					<h2 id="heading-alur" class="text-[16px] font-semibold text-[#102F46]">
						Tahapan Penanganan Gangguan
					</h2>
				</div>
				<p class="mt-2 text-[12.5px] text-[#647984]">
					Standar operasional prosedur (SOP) penyelesaian interferensi oleh Balmon Pekanbaru:
				</p>

				<div class="mt-5 space-y-4">
					{#each complaint.steps as step}
						<div class="rounded-xl bg-[#F8FAFC] p-3.5 border border-[#EDF2F6]">
							<h3 class="text-[13px] font-semibold text-[#102F46]">
								{step.title}
							</h3>
							<p class="mt-1 text-[12px] leading-[1.6] text-[#526977]">
								{step.detail}
							</p>
						</div>
					{/each}
				</div>
			</section>
		</div>

		<!-- Kanal Resmi Pengaduan -->
		<section
			aria-labelledby="heading-kanal"
			class="mt-10 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8"
		>
			<h2 id="heading-kanal" class="text-[18px] font-semibold text-[#102F46]">
				Kanal Resmi Penyampaian Aduan
			</h2>
			<p class="mt-1.5 text-[13px] text-[#647984]">
				Pilih kanal komunikasi tercepat yang paling mudah dijangkau oleh stasiun Anda:
			</p>

			<div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<!-- Telepon -->
				<div class="rounded-xl border border-[#E8EFF4] p-5 transition hover:border-[#174F82]/30">
					<span class="grid size-9 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
						<Phone size={18} />
					</span>
					<p class="mt-3 text-[11px] font-bold tracking-wider text-[#8C9FA9] uppercase">
						Hotline Telepon
					</p>
					<p class="mt-1 text-[14px] font-bold text-[#102F46]">
						{complaint.channels.phone}
					</p>
					<p class="mt-1 text-[11.5px] text-[#647984]">
						Senin – Jumat pada jam kerja kantor
					</p>
				</div>

				<!-- Email -->
				<div class="rounded-xl border border-[#E8EFF4] p-5 transition hover:border-[#174F82]/30">
					<span class="grid size-9 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
						<Mail size={18} />
					</span>
					<p class="mt-3 text-[11px] font-bold tracking-wider text-[#8C9FA9] uppercase">
						Email Resmi Aduan
					</p>
					<p class="mt-1 text-[13px] font-bold text-[#102F46] break-all">
						{complaint.channels.email}
					</p>
					<p class="mt-1 text-[11.5px] text-[#647984]">
						Kirimkan dokumen laporan teknis & foto/rekaman
					</p>
				</div>

				<!-- Lokasi Langsung -->
				<div class="rounded-xl border border-[#E8EFF4] p-5 sm:col-span-2 lg:col-span-1 transition hover:border-[#174F82]/30">
					<span class="grid size-9 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
						<MapPin size={18} />
					</span>
					<p class="mt-3 text-[11px] font-bold tracking-wider text-[#8C9FA9] uppercase">
						Loket Pelayanan Langsung
					</p>
					<p class="mt-1 text-[12.5px] font-medium leading-[1.5] text-[#102F46]">
						{complaint.channels.office}
					</p>
				</div>
			</div>
		</section>
	</div>
</div>

