<script lang="ts">
	import type { PageProps } from './$types';
	import { Activity, Crosshair, RadioTower, Ruler, ShieldCheck } from '@lucide/svelte';

	let { data }: PageProps = $props();
	const profile = $derived(data.profile);

	const icons = {
		'shield-check': ShieldCheck,
		activity: Activity,
		ruler: Ruler,
		crosshair: Crosshair
	} as const;
</script>

<svelte:head>
	<title>Profil Balmon Pekanbaru | KOMDIGI</title>
	<meta
		name="description"
		content="Profil, tugas pokok, fungsi, visi, misi, dan struktur organisasi Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
		<!-- Page Header -->
		<header class="border-b border-[#E3EBF0] pb-8 sm:pb-10">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					{profile.eyebrow}
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				{profile.name}
			</h1>

			<p class="mt-3 max-w-[800px] text-[13px] leading-[1.7] text-[#526977] sm:text-[14px]">
				{profile.parentAgency}
			</p>

			<!-- Quick Anchor Nav -->
			<nav aria-label="Navigasi bagian profil" class="mt-6 flex flex-wrap gap-2 pt-2">
				<a
					href="#tentang"
					class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
				>
					Tentang Balmon
				</a>
				<a
					href="#visi-misi"
					class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
				>
					Visi & Misi
				</a>
				<a
					href="#tugas-fungsi"
					class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
				>
					Tugas & Fungsi
				</a>
				<a
					href="#struktur-organisasi"
					class="rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#174F82] transition hover:border-[#174F82] hover:bg-[#F3F7F9]"
				>
					Struktur Organisasi
				</a>
			</nav>
		</header>

		<!-- Sections -->
		<div class="mt-10 space-y-12 sm:mt-14 sm:space-y-16">
			<!-- 01. TENTANG -->
			<section
				id="tentang"
				aria-labelledby="heading-tentang"
				class="scroll-mt-24 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8 lg:p-10"
			>
				<h2
					id="heading-tentang"
					class="text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[24px]"
				>
					Tentang Balmon Pekanbaru
				</h2>

				<p class="mt-4 text-[13.5px] leading-[1.8] text-[#415763] sm:text-[14.5px]">
					{profile.about}
				</p>

				<div class="mt-6 rounded-xl bg-[#F4F8FA] p-5 sm:p-6">
					<p class="text-[11px] font-bold tracking-[.1em] text-[#174F82] uppercase">
						Kedudukan & Wilayah Kerja
					</p>
					<p class="mt-2 text-[13px] leading-[1.65] text-[#526977]">
						Sebagai UPT di bawah Kementerian Komunikasi dan Digital, wilayah kerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru mencakup seluruh kabupaten dan kota di Provinsi Riau, memastikan tertib penggunaan frekuensi maritim, penerbangan, seluler, dan penyiaran.
					</p>
				</div>
			</section>

			<!-- 02. VISI & MISI -->
			<section
				id="visi-misi"
				aria-labelledby="heading-visi-misi"
				class="scroll-mt-24 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8 lg:p-10"
			>
				<h2
					id="heading-visi-misi"
					class="text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[24px]"
				>
					Visi & Misi
				</h2>

				<div class="mt-6">
					<h3 class="text-[12px] font-bold tracking-[.12em] text-[#C7942F] uppercase">
						Visi
					</h3>
					<blockquote
						class="mt-2 border-l-2 border-[#C7942F] pl-4 text-[15px] font-medium leading-[1.6] text-[#102F46] sm:text-[16px]"
					>
						“{profile.vision}”
					</blockquote>
				</div>

				<div class="mt-8 border-t border-[#EAEFF3] pt-6">
					<h3 class="text-[12px] font-bold tracking-[.12em] text-[#174F82] uppercase">
						Misi
					</h3>
					<ol class="mt-4 space-y-3">
						{#each profile.missions as mission, idx}
							<li class="flex items-start gap-3.5 text-[13.5px] leading-[1.65] text-[#415763] sm:text-[14px]">
								<span
									class="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#EDF4F8] text-[11px] font-bold text-[#174F82]"
								>
									{idx + 1}
								</span>
								<span>{mission}</span>
							</li>
						{/each}
					</ol>
				</div>
			</section>

			<!-- 03. TUGAS & FUNGSI -->
			<section
				id="tugas-fungsi"
				aria-labelledby="heading-tugas-fungsi"
				class="scroll-mt-24 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8 lg:p-10"
			>
				<h2
					id="heading-tugas-fungsi"
					class="text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[24px]"
				>
					Tugas Pokok & Fungsi
				</h2>

				<div class="mt-6 grid gap-4 sm:grid-cols-2">
					{#each profile.functions as item}
						{@const Icon = icons[item.icon as keyof typeof icons] ?? RadioTower}
						<div class="rounded-xl border border-[#E3EBF0] bg-[#FAFDFE] p-5 transition hover:border-[#174F82]/30">
							<div class="flex items-center gap-3">
								<span class="grid size-9 place-items-center rounded-lg bg-[#EDF4F8] text-[#174F82]">
									<Icon size={18} strokeWidth={1.8} />
								</span>
								<h3 class="text-[15px] font-semibold text-[#102F46]">
									{item.title}
								</h3>
							</div>
							<p class="mt-3 text-[12.5px] leading-[1.65] text-[#526977]">
								{item.description}
							</p>
						</div>
					{/each}
				</div>

				<div class="mt-8 border-t border-[#EAEFF3] pt-6">
					<h3 class="text-[12px] font-bold tracking-[.12em] text-[#174F82] uppercase">
						Dasar Hukum
					</h3>
					<ul class="mt-3 space-y-2">
						{#each profile.legalBasis as basis}
							<li class="flex items-start gap-2.5 text-[12.5px] leading-[1.6] text-[#526977]">
								<span class="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#C7942F]"></span>
								<span>{basis}</span>
							</li>
						{/each}
					</ul>
				</div>
			</section>

			<!-- 04. STRUKTUR ORGANISASI -->
			<section
				id="struktur-organisasi"
				aria-labelledby="heading-struktur"
				class="scroll-mt-24 rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-[0_4px_20px_rgba(16,47,70,.03)] sm:p-8 lg:p-10"
			>
				<div class="flex items-center justify-between">
					<h2
						id="heading-struktur"
						class="text-[20px] font-semibold tracking-[-.025em] text-[#102F46] sm:text-[24px]"
					>
						{profile.organization.title}
					</h2>
					<span class="rounded-full bg-[#EDF4F8] px-3 py-1 text-[10px] font-bold tracking-wider text-[#174F82] uppercase">
						UPT Kelas I
					</span>
				</div>

				<p class="mt-3 text-[13.5px] leading-[1.7] text-[#526977]">
					{profile.organization.description}
				</p>

				<div class="mt-6 space-y-3.5">
					{#each profile.organization.units as unit}
						<div class="rounded-xl border border-[#E3EBF0] p-4 sm:p-5">
							<div class="flex flex-wrap items-center justify-between gap-2">
								<h3 class="text-[14px] font-semibold text-[#102F46] sm:text-[15px]">
									{unit.name}
								</h3>
								<span class="text-[11px] font-medium text-[#174F82]">
									{unit.role}
								</span>
							</div>
							<p class="mt-2 text-[12.5px] leading-[1.6] text-[#647984]">
								{unit.description}
							</p>
						</div>
					{/each}
				</div>
			</section>
		</div>
	</div>
</div>
