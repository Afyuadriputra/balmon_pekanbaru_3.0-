<script lang="ts">
	import type { PageProps } from './$types';
	import {
		ArrowLeft,
		CheckCircle2,
		Clock,
		Landmark,
		Mail,
		MapPin,
		Phone,
		ShieldCheck
	} from '@lucide/svelte';

	let { data }: PageProps = $props();
	const ppid = $derived(data.ppid);
</script>

<svelte:head>
	<title>PPID Balmon Pekanbaru | Keterbukaan Informasi Publik</title>
	<meta
		name="description"
		content="Layanan Pejabat Pengelola Informasi dan Dokumentasi (PPID) Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru sesuai UU KIP."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1040px] px-4 sm:px-6 lg:px-8">
		<!-- Back to Informasi Publik -->
		<a
			href="/informasi-publik"
			class="inline-flex items-center gap-2 text-[12px] font-semibold text-[#174F82] transition hover:text-[#0A3258]"
		>
			<ArrowLeft size={14} />
			Kembali ke Informasi Publik
		</a>

		<!-- Header -->
		<header class="mt-6 border-b border-[#E3EBF0] pb-8">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					{ppid.eyebrow}
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,3.8vw,2.75rem)] leading-[1.15] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				{ppid.title}
			</h1>

			<p class="mt-3 max-w-[820px] text-[13.5px] leading-[1.75] text-[#526977] sm:text-[14.5px]">
				{ppid.description}
			</p>
		</header>

		<!-- Legal Basis Card -->
		<div class="mt-8 flex items-start gap-3.5 rounded-xl border border-[#CFE1EE] bg-[#EEF6FB] p-5 text-[#103E65]">
			<Landmark size={22} class="shrink-0 text-[#1761A0]" />
			<div class="text-[13px] leading-[1.6]">
				<p class="font-bold">Landasan Hukum Keterbukaan Informasi</p>
				<p class="mt-1 text-[#41627D]">{ppid.legalBasis}</p>
			</div>
		</div>

		<!-- Procedures & Rights -->
		<div class="mt-10 grid gap-8 md:grid-cols-2">
			<!-- Prosedur Permohonan -->
			<section
				aria-labelledby="heading-prosedur"
				class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-7"
			>
				<div class="flex items-center gap-2.5">
					<span class="h-3.5 w-1 rounded-full bg-[#174F82]"></span>
					<h2 id="heading-prosedur" class="text-[16px] font-semibold text-[#102F46]">
						Alur Permohonan Informasi
					</h2>
				</div>
				<p class="mt-2 text-[12.5px] text-[#647984]">
					Langkah mudah bagi pemohon informasi untuk memperoleh dokumen resmi:
				</p>

				<ol class="mt-5 space-y-4">
					{#each ppid.procedures as proc, idx}
						<li class="rounded-xl border border-[#EDF2F6] bg-[#F8FAFC] p-3.5">
							<div class="flex items-center gap-2.5">
								<span class="flex size-5 items-center justify-center rounded-full bg-[#174F82] text-[10px] font-bold text-white">
									{idx + 1}
								</span>
								<h3 class="text-[13px] font-semibold text-[#102F46]">
									{proc.step}
								</h3>
							</div>
							<p class="mt-1.5 text-[12px] leading-[1.6] text-[#526977]">
								{proc.detail}
							</p>
						</li>
					{/each}
				</ol>
			</section>

			<!-- Hak Pemohon Informasi -->
			<section
				aria-labelledby="heading-hak"
				class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-7"
			>
				<div class="flex items-center gap-2.5">
					<span class="h-3.5 w-1 rounded-full bg-[#C7942F]"></span>
					<h2 id="heading-hak" class="text-[16px] font-semibold text-[#102F46]">
						Hak & Perlindungan Pemohon
					</h2>
				</div>
				<p class="mt-2 text-[12.5px] text-[#647984]">
					Ketentuan perlindungan hak pemohon informasi publik sesuai regulasi:
				</p>

				<ul class="mt-5 space-y-3.5">
					{#each ppid.rights as right}
						<li class="flex items-start gap-3 text-[12.5px] leading-[1.65] text-[#415763]">
							<CheckCircle2 size={16} class="mt-0.5 shrink-0 text-[#178239]" />
							<span>{right}</span>
						</li>
					{/each}
				</ul>
			</section>
		</div>

		<!-- Kontak Desk PPID -->
		<section
			aria-labelledby="heading-desk"
			class="mt-10 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8"
		>
			<h2 id="heading-desk" class="text-[18px] font-semibold text-[#102F46]">
				Desk Layanan PPID Balmon Pekanbaru
			</h2>
			<p class="mt-1.5 text-[13px] text-[#647984]">
				Konsultasikan atau ajukan permohonan informasi publik secara langsung atau daring:
			</p>

			<div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<div class="rounded-xl border border-[#E8EFF4] p-5">
					<span class="grid size-9 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
						<Phone size={18} />
					</span>
					<p class="mt-3 text-[11px] font-bold tracking-wider text-[#8C9FA9] uppercase">
						Telepon / Fax
					</p>
					<p class="mt-1 text-[14px] font-bold text-[#102F46]">
						{ppid.contact.phone}
					</p>
					<p class="mt-1 text-[11.5px] text-[#647984]">
						Jam kerja (Senin - Jumat)
					</p>
				</div>

				<div class="rounded-xl border border-[#E8EFF4] p-5">
					<span class="grid size-9 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
						<Mail size={18} />
					</span>
					<p class="mt-3 text-[11px] font-bold tracking-wider text-[#8C9FA9] uppercase">
						Email PPID
					</p>
					<p class="mt-1 text-[13px] font-bold text-[#102F46] break-all">
						{ppid.contact.email}
					</p>
					<p class="mt-1 text-[11.5px] text-[#647984]">
						Permohonan formulir digital
					</p>
				</div>

				<div class="rounded-xl border border-[#E8EFF4] p-5 sm:col-span-2 lg:col-span-1">
					<span class="grid size-9 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
						<MapPin size={18} />
					</span>
					<p class="mt-3 text-[11px] font-bold tracking-wider text-[#8C9FA9] uppercase">
						Lokasi Pelayanan Fisik
					</p>
					<p class="mt-1 text-[12.5px] font-medium leading-[1.5] text-[#102F46]">
						{ppid.contact.deskLocation}
					</p>
				</div>
			</div>
		</section>
	</div>
</div>

