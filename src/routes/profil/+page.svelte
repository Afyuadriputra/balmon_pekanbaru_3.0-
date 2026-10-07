<script lang="ts">
	import '$lib/internal.css';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import * as Card from '$lib/components/ui/card';
	import * as Accordion from '$lib/components/ui/accordion';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const profile = $derived(data.profile);
</script>

<svelte:head>
	<title>Profil Balmon SFR Kelas I Pekanbaru | Ditjen Infrastruktur Digital KOMDIGI</title>
	<meta name="description" content="Profil resmi, akuntabilitas kinerja, visi-misi, 9 fungsi operasional, dan struktur pimpinan Balmon Pekanbaru." />
</svelte:head>

<div class="min-h-screen bg-[#F8FAFC] text-[#1E293B] antialiased">
	<!-- Hero Header: Fitts's Law & Visual Hierarchy -->
	<header class="border-b border-[#E2E8F0] bg-white py-10 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:py-14">
		<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
			<Badge variant="outline" class="border-[#C7942F] bg-[#FAF5EB] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#936611]">
				{profile.eyebrow}
			</Badge>
			<h1 class="mt-3 text-2xl font-bold tracking-tight text-[#102F46] sm:text-4xl lg:text-[2.65rem]">
				{profile.name}
			</h1>
			<p class="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
				{profile.parentAgency}
			</p>

			<!-- Quick Jump Navigation: Hick's Law & Touch targets >= 44px -->
			<nav class="mt-8 flex flex-wrap gap-2 pt-2" aria-label="Navigasi bagian profil">
				{#each [
					['#institusi', 'Tentang'],
					['#kinerja', 'Kinerja Publik'],
					['#arah-kerja', 'Visi & Misi'],
					['#tugas-fungsi', 'Tugas & Fungsi'],
					['#organisasi', 'Struktur Organisasi'],
					['#regulasi', 'Dasar Hukum']
				] as [hash, label]}
					<a href={hash} class="inline-flex min-h-[44px] items-center rounded-lg border border-[#DCE7EE] bg-[#F1F6F9] px-4 py-2 text-xs font-medium text-[#102F46] transition-colors hover:border-[#102F46] hover:bg-[#102F46] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7942F]">
						{label}
					</a>
				{/each}
			</nav>
		</div>
	</header>

	<main class="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:space-y-20 lg:px-8">
		<!-- Section 01: Institusi & Wilayah Kerja (Golden Ratio Split: 38% / 62%) -->
		<section id="institusi" class="grid items-start gap-8 lg:grid-cols-[1fr_1.618fr]">
			<header>
				<span class="text-xs font-bold uppercase tracking-widest text-[#C7942F]">01 / Entitas</span>
				<h2 class="mt-1 text-2xl font-bold tracking-tight text-[#102F46] sm:text-3xl">Tentang Balmon Pekanbaru</h2>
				<p class="mt-3 text-xs leading-relaxed text-[#64748B]">Unit Pelaksana Teknis Pengendalian Frekuensi Wilayah Riau</p>
			</header>
			<div class="space-y-6">
				<p class="text-sm leading-relaxed text-[#334155] sm:text-base">{profile.about}</p>
				<!-- Common Region & Chunking Cards -->
				<div class="grid gap-4 rounded-xl border border-[#DCE7EE] bg-white p-5 shadow-sm sm:grid-cols-2">
					<div>
						<p class="text-xs font-medium text-[#64748B]">Cakupan Teritori</p>
						<p class="mt-1 text-sm font-semibold text-[#102F46]">{profile.territory.coverage}</p>
						<span class="text-xs text-[#94A3B8]">Luas Wilayah Kerja: {profile.territory.areaKm2}</span>
					</div>
					<div>
						<p class="text-xs font-medium text-[#64748B]">Sarana SMFR Aktif</p>
						<p class="mt-1 text-xs leading-relaxed font-semibold text-[#102F46]">{profile.territory.infrastructure}</p>
					</div>
				</div>
			</div>
		</section>

		<!-- Section 02: Kinerja & Transparansi Publik (Miller's Law 4 Chunks + Von Restorff Isolation) -->
		<section id="kinerja" class="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
			<div class="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#F1F5F9] pb-4">
				<div>
					<span class="text-xs font-bold uppercase tracking-widest text-[#C7942F]">02 / Akuntabilitas</span>
					<h2 class="text-xl font-bold text-[#102F46] sm:text-2xl">Capaian Layanan & Integritas Publik</h2>
				</div>
				<Badge variant="secondary" class="bg-[#EFF6FF] text-[#1D4ED8]">LAKIP 2025 Terverifikasi</Badge>
			</div>
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each profile.metrics as metric}
					<div class="flex flex-col justify-between rounded-xl border p-4 transition-all hover:shadow-md {metric.highlight ? 'border-[#C7942F] bg-[#FAF5EB]/50' : 'border-[#E2E8F0] bg-[#FAFCFF]'}">
						<span class="text-xs font-medium text-[#64748B]">{metric.label}</span>
						<p class="my-2 text-2xl font-extrabold tracking-tight sm:text-3xl {metric.highlight ? 'text-[#936611]' : 'text-[#102F46]'}">
							{metric.value}
						</p>
						<span class="text-xs text-[#475569]">{metric.caption}</span>
					</div>
				{/each}
			</div>
		</section>

		<!-- Section 03: Visi & Misi (Aesthetic-Usability Effect) -->
		<section id="arah-kerja" class="grid items-start gap-8 lg:grid-cols-[1fr_1.618fr]">
			<header>
				<span class="text-xs font-bold uppercase tracking-widest text-[#C7942F]">03 / Arah Strategis</span>
				<h2 class="mt-1 text-2xl font-bold tracking-tight text-[#102F46] sm:text-3xl">Visi & Misi</h2>
				<p class="mt-2 text-xs text-[#64748B]">Selaras Renstra Ditjen Infrastruktur Digital</p>
			</header>
			<div class="space-y-6">
				<div class="rounded-xl border-l-4 border-[#C7942F] bg-white p-5 shadow-sm">
					<span class="text-xs font-semibold uppercase tracking-wider text-[#936611]">Visi</span>
					<p class="mt-2 text-base font-medium leading-relaxed text-[#102F46] sm:text-lg">"{profile.vision}"</p>
				</div>
				<div>
					<h3 class="mb-3 text-sm font-bold uppercase tracking-wide text-[#102F46]">Misi Utama</h3>
					<ul class="space-y-3">
						{#each profile.missions as mission, idx}
							<li class="flex items-start gap-3 rounded-lg border border-[#F1F5F9] bg-white p-3.5 shadow-xs">
								<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#102F46] text-xs font-bold text-white">{idx + 1}</span>
								<p class="text-xs leading-relaxed text-[#334155] sm:text-sm">{mission}</p>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</section>

		<!-- Section 04: Tugas & Fungsi (Law of Proximity & Modular Card Grid) -->
		<section id="tugas-fungsi" class="space-y-6">
			<div class="border-b border-[#E2E8F0] pb-4">
				<span class="text-xs font-bold uppercase tracking-widest text-[#C7942F]">04 / Mandat Operasional</span>
				<h2 class="text-2xl font-bold tracking-tight text-[#102F46] sm:text-3xl">9 Tugas & Fungsi Pokok</h2>
				<p class="mt-1 text-xs text-[#64748B]">Berdasarkan Permenkominfo No. 1/2022 jo. Permenkomdigi No. 1/2025</p>
			</div>
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each profile.functions as item}
					<Card.Root class="border-[#DCE7EE] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#102F46] hover:shadow-md">
						<Card.Header class="pb-2">
							<Badge variant="outline" class="w-fit border-[#102F46]/20 bg-[#F1F6F9] text-[10px] font-bold text-[#102F46]">
								FUNGSI {item.code}
							</Badge>
							<Card.Title class="mt-2 text-base font-bold text-[#102F46]">{item.title}</Card.Title>
						</Card.Header>
						<Card.Content>
							<p class="text-xs leading-relaxed text-[#475569] sm:text-sm">{item.description}</p>
						</Card.Content>
					</Card.Root>
				{/each}
			</div>
		</section>

		<!-- Section 05: Struktur Organisasi & Pimpinan (Serial Position & Law of Similarity) -->
		<section id="organisasi" class="grid items-start gap-8 lg:grid-cols-[1fr_1.618fr]">
			<header>
				<span class="text-xs font-bold uppercase tracking-widest text-[#C7942F]">05 / Tata Kelola</span>
				<h2 class="mt-1 text-2xl font-bold tracking-tight text-[#102F46] sm:text-3xl">{profile.organization.title}</h2>
				<p class="mt-3 text-xs leading-relaxed text-[#64748B] sm:text-sm">{profile.organization.description}</p>
			</header>
			<div class="space-y-3">
				{#each profile.organization.leaders as leader, i}
					<div class="flex flex-col justify-between rounded-xl border border-[#DCE7EE] bg-white p-4 shadow-2xs transition-colors hover:border-[#C7942F] sm:flex-row sm:items-center">
						<div>
							<span class="text-xs font-semibold text-[#C7942F]">{leader.role}</span>
							<h3 class="text-sm font-bold text-[#102F46] sm:text-base">{leader.name}</h3>
						</div>
						<Badge variant="secondary" class="mt-2 w-fit bg-[#F1F5F9] text-[11px] font-normal text-[#475569] sm:mt-0">
							{leader.grade}
						</Badge>
					</div>
				{/each}
			</div>
		</section>

<!-- Section 06: Regulasi & Dasar Hukum -->
		<section id="regulasi" class="rounded-2xl border border-[#DCE7EE] bg-white p-6 shadow-2xs sm:p-8">
			<span class="text-xs font-bold uppercase tracking-widest text-[#C7942F]">06 / Landasan Yuridis</span>
			<h2 class="mt-1 text-xl font-bold text-[#102F46] sm:text-2xl">Dasar Hukum & Regulasi</h2>
			<div class="mt-4">
				<Accordion.Root type="single" class="w-full">
					<Accordion.Item value="item-1">
						<Accordion.Trigger class="text-sm font-semibold text-[#102F46]">
							Daftar Undang-Undang dan Peraturan Menteri Operasional
						</Accordion.Trigger>
						<Accordion.Content>
							<ul class="space-y-2.5 pt-2 text-xs text-[#334155] sm:text-sm">
								{#each profile.legalBasis as basis}
									<li class="flex items-start gap-2">
										<span class="text-[#C7942F]">•</span>
										<span>{basis}</span>
									</li>
								{/each}
							</ul>
						</Accordion.Content>
					</Accordion.Item>
				</Accordion.Root>
			</div>
		</section>

		<!-- Peak-End Rule & Official Source Attribution -->
		<footer class="rounded-2xl border border-[#102F46]/10 bg-linear-to-r from-[#102F46] to-[#164161] p-8 text-white shadow-lg">
			<div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
				<div class="max-w-2xl">
					<Badge class="bg-[#C7942F] text-xs font-semibold text-white">Transparansi Data Publik</Badge>
					<h3 class="mt-3 text-xl font-bold sm:text-2xl">Akses Informasi Layanan Spektrum Frekuensi</h3>
					<p class="mt-2 text-xs leading-relaxed text-[#CFD9E0] sm:text-sm">
						Diverifikasi berdasarkan dokumen <strong class="text-white">{profile.dataSource.documentName}</strong> ({profile.dataSource.publisher}).
					</p>
					<a href={profile.dataSource.url} target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-xs font-medium text-[#E5B558] underline underline-offset-4 hover:text-white">
						Buka Publikasi Resmi LAKIP di Ditjen SDPPI/DJID →
					</a>
				</div>
				<Button href="/layanan" class="min-h-[44px] w-full bg-[#C7942F] px-6 text-sm font-semibold text-white transition-all hover:bg-[#A97A20] sm:w-auto">
					Lihat Layanan Publik
				</Button>
			</div>
		</footer>
	</main>
</div>