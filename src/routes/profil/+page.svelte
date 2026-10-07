<script lang="ts">
	import '$lib/internal.css';
	import { ArrowRight, ExternalLink } from '@lucide/svelte';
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
	<meta
		name="description"
		content="Profil resmi, akuntabilitas kinerja, visi-misi, 9 fungsi operasional, dan struktur pimpinan Balmon Pekanbaru."
	/>
</svelte:head>

<div class="min-h-screen bg-[#F8FAFC] text-[#1E293B] antialiased">
	<!-- HERO -->
	<header class="border-b border-[#E2E8F0] bg-white">
		<div class="mx-auto max-w-6xl px-4 pb-5 pt-7 sm:px-6 sm:pb-7 sm:pt-10 lg:px-8 lg:py-12">
			<div class="grid gap-5 lg:grid-cols-[5fr_8fr] lg:items-end lg:gap-14">
				<div>
					<Badge
						variant="outline"
						class="border-[#C7942F] bg-[#FAF5EB] px-3 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#936611]"
					>
						{profile.eyebrow}
					</Badge>
				</div>

				<div class="max-w-[65ch]">
					<h1 class="text-[clamp(2rem,9vw,3.35rem)] font-semibold leading-[.96] tracking-[-.045em] text-[#102F46]">
						{profile.name}
					</h1>
					<p class="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">{profile.parentAgency}</p>
				</div>
			</div>

			<nav class="profile-rail mt-6 flex snap-x gap-2 overflow-x-auto pb-1" aria-label="Navigasi bagian profil">
				{#each [
					['#tentang', 'Tentang'],
					['#kinerja', 'Kinerja Publik'],
					['#visi-misi', 'Visi & Misi'],
					['#tugas-fungsi', 'Tugas & Fungsi'],
					['#struktur-organisasi', 'Struktur Organisasi'],
					['#regulasi', 'Dasar Hukum']
				] as [hash, label]}
					<a
						href={hash}
						class="inline-flex min-h-11 shrink-0 snap-start items-center rounded-full border border-[#DCE7EE]
							bg-[#F8FBFD] px-4 text-xs font-semibold text-[#123F69] transition-colors duration-200
							hover:border-[#1761A0] hover:text-[#006FB4]
							focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FB4]"
					>
						{label}
					</a>
				{/each}
			</nav>
		</div>
	</header>

	<main class="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:space-y-14 sm:px-6 sm:py-14 lg:space-y-16 lg:px-8 lg:py-16">
		<!-- 01 / TENTANG -->
		<section id="tentang" class="scroll-mt-28 grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
			<header>
				<span class="text-[10px] font-bold uppercase tracking-[.16em] text-[#C7942F]">01 / Entitas</span>
				<h2 class="mt-2 text-2xl font-semibold tracking-[-.035em] text-[#102F46] sm:text-3xl">Tentang Balmon Pekanbaru</h2>
				<p class="mt-3 max-w-sm text-xs leading-relaxed text-[#64748B]">Unit Pelaksana Teknis Pengendalian Frekuensi Wilayah Riau</p>
			</header>

			<div>
				<p class="max-w-[65ch] text-sm leading-[1.75] text-[#334155] sm:text-base">{profile.about}</p>

				<div class="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#DCE7EE] bg-white p-4 sm:gap-6 sm:p-5">
					<div class="min-w-0">
						<p class="text-[10px] font-semibold uppercase tracking-[.08em] text-[#64748B]">Cakupan Teritori</p>
						<p class="mt-2 text-sm font-semibold leading-snug text-[#102F46]">{profile.territory.coverage}</p>
						<span class="mt-1 block text-[10px] leading-relaxed text-[#94A3B8]">Luas Wilayah Kerja: {profile.territory.areaKm2}</span>
					</div>

					<div class="min-w-0 border-l border-[#E2E8F0] pl-3 sm:pl-6">
						<p class="text-[10px] font-semibold uppercase tracking-[.08em] text-[#64748B]">Sarana SMFR Aktif</p>
						<p class="mt-2 text-xs font-semibold leading-relaxed text-[#102F46]">{profile.territory.infrastructure}</p>
					</div>
				</div>
			</div>
		</section>

		<!-- 02 / KINERJA -->
		<section id="kinerja" class="scroll-mt-28 border-y border-[#DCE7EE] py-8 sm:py-10">
			<div class="mb-6 flex flex-wrap items-end justify-between gap-3">
				<div>
					<span class="text-[10px] font-bold uppercase tracking-[.16em] text-[#C7942F]">02 / Akuntabilitas</span>
					<h2 class="mt-2 text-2xl font-semibold tracking-[-.035em] text-[#102F46]">Capaian Layanan & Integritas Publik</h2>
				</div>

				<Badge variant="secondary" class="bg-[#EFF6FF] text-[10px] font-semibold text-[#1D4ED8]">
					LAKIP 2025 Terverifikasi
				</Badge>
			</div>

			<div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
				{#each profile.metrics as metric}
					<div
						class={[
							'flex min-h-[132px] flex-col justify-between rounded-2xl border p-4',
							metric.highlight ? 'border-[#D8AA43] bg-[#FAF5EB]' : 'border-[#E2E8F0] bg-white'
						]}
					>
						<span class="text-[10px] font-medium leading-snug text-[#64748B]">{metric.label}</span>
						<p class={['my-2 text-2xl font-bold tracking-[-.04em] sm:text-3xl', metric.highlight ? 'text-[#936611]' : 'text-[#102F46]']}>
							{metric.value}
						</p>
						<span class="text-[10px] leading-snug text-[#475569]">{metric.caption}</span>
					</div>
				{/each}
			</div>
		</section>

		<!-- 03 / VISI MISI -->
		<section id="visi-misi" class="scroll-mt-28 grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
			<header>
				<span class="text-[10px] font-bold uppercase tracking-[.16em] text-[#C7942F]">03 / Arah Strategis</span>
				<h2 class="mt-2 text-2xl font-semibold tracking-[-.035em] text-[#102F46] sm:text-3xl">Visi & Misi</h2>
				<p class="mt-3 text-xs text-[#64748B]">Selaras Renstra Ditjen Infrastruktur Digital</p>
			</header>

			<div class="space-y-5">
				<div class="border-l-[3px] border-[#C7942F] pl-4 sm:pl-5">
					<span class="text-[10px] font-bold uppercase tracking-[.12em] text-[#936611]">Visi</span>
					<p class="mt-2 text-base font-medium leading-relaxed text-[#102F46] sm:text-lg">"{profile.vision}"</p>
				</div>

				<div>
					<h3 class="mb-3 text-xs font-bold uppercase tracking-[.1em] text-[#102F46]">Misi Utama</h3>
					<ul class="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
						{#each profile.missions as mission, idx}
							<li class="grid grid-cols-[2rem_1fr] gap-3 py-3.5">
								<span class="grid size-8 place-items-center rounded-full bg-[#102F46] text-xs font-bold text-white">{idx + 1}</span>
								<p class="self-center text-xs leading-relaxed text-[#334155] sm:text-sm">{mission}</p>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</section>

		<!-- 04 / TUGAS FUNGSI -->
		<section id="tugas-fungsi" class="scroll-mt-28">
			<header class="border-b border-[#E2E8F0] pb-4">
				<span class="text-[10px] font-bold uppercase tracking-[.16em] text-[#C7942F]">04 / Mandat Operasional</span>
				<h2 class="mt-2 text-2xl font-semibold tracking-[-.035em] text-[#102F46] sm:text-3xl">9 Tugas & Fungsi Pokok</h2>
				<p class="mt-2 text-xs text-[#64748B]">Berdasarkan Permenkominfo No. 1/2022 jo. Permenkomdigi No. 1/2025</p>
			</header>

			<div class="function-rail mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
				{#each profile.functions as item}
					<div class="w-[82%] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none">
						<Card.Root
							class="h-full border-[#DCE7EE] bg-white shadow-none transition-[border-color,transform] duration-200
								hover:border-[#1761A0] motion-safe:hover:-translate-y-0.5"
						>
							<Card.Header class="pb-2">
								<Badge variant="outline" class="w-fit border-[#102F46]/15 bg-[#F1F6F9] text-[9px] font-bold text-[#102F46]">
									FUNGSI {item.code}
								</Badge>
								<Card.Title class="mt-2 text-sm font-semibold leading-snug text-[#102F46]">{item.title}</Card.Title>
							</Card.Header>
							<Card.Content>
								<p class="text-xs leading-relaxed text-[#475569] sm:text-sm">{item.description}</p>
							</Card.Content>
						</Card.Root>
					</div>
				{/each}
			</div>
		</section>

		<!-- 05 / ORGANISASI -->
		<section id="struktur-organisasi" class="scroll-mt-28 grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
			<header>
				<span class="text-[10px] font-bold uppercase tracking-[.16em] text-[#C7942F]">05 / Tata Kelola</span>
				<h2 class="mt-2 text-2xl font-semibold tracking-[-.035em] text-[#102F46] sm:text-3xl">{profile.organization.title}</h2>
				<p class="mt-3 max-w-sm text-xs leading-relaxed text-[#64748B] sm:text-sm">{profile.organization.description}</p>
			</header>

			<div class="divide-y divide-[#DCE7EE] border-y border-[#DCE7EE]">
				{#each profile.organization.leaders as leader}
					<div class="grid grid-cols-[1fr_auto] items-center gap-4 py-4">
						<div class="min-w-0">
							<span class="text-[10px] font-semibold text-[#C7942F]">{leader.role}</span>
							<h3 class="mt-0.5 text-sm font-semibold leading-snug text-[#102F46] sm:text-base">{leader.name}</h3>
						</div>

						<Badge variant="secondary" class="max-w-[8rem] bg-[#F1F5F9] text-[10px] font-normal text-[#475569]">
							{leader.grade}
						</Badge>
					</div>
				{/each}
			</div>
		</section>

		<!-- 06 / REGULASI -->
		<section id="regulasi" class="scroll-mt-28 border-y border-[#DCE7EE] py-8 sm:py-10">
			<div class="grid gap-5 lg:grid-cols-[5fr_8fr] lg:gap-14">
				<header>
					<span class="text-[10px] font-bold uppercase tracking-[.16em] text-[#C7942F]">06 / Landasan Yuridis</span>
					<h2 class="mt-2 text-2xl font-semibold tracking-[-.035em] text-[#102F46]">Dasar Hukum & Regulasi</h2>
				</header>

				<Accordion.Root type="single" class="w-full">
					<Accordion.Item value="item-1" class="border-[#DCE7EE]">
						<Accordion.Trigger class="min-h-11 text-left text-sm font-semibold text-[#102F46]">
							Daftar Undang-Undang dan Peraturan Menteri Operasional
						</Accordion.Trigger>

						<Accordion.Content>
							<ul class="space-y-3 pt-2 text-xs leading-relaxed text-[#334155] sm:text-sm">
								{#each profile.legalBasis as basis}
									<li class="grid grid-cols-[.6rem_1fr] gap-2">
										<span class="text-[#C7942F]" aria-hidden="true">•</span>
										<span>{basis}</span>
									</li>
								{/each}
							</ul>
						</Accordion.Content>
					</Accordion.Item>
				</Accordion.Root>
			</div>
		</section>

		<!-- CTA -->
		<footer class="overflow-hidden rounded-[22px] bg-[#102F46] p-5 text-white sm:p-7 lg:p-8">
			<div class="grid gap-7 lg:grid-cols-[8fr_5fr] lg:items-end lg:gap-12">
				<div class="max-w-2xl">
					<Badge class="bg-[#C7942F] text-[10px] font-semibold text-white">Transparansi Data Publik</Badge>

					<h3 class="mt-3 text-xl font-semibold tracking-[-.03em] sm:text-2xl">
						Akses Informasi Layanan Spektrum Frekuensi
					</h3>

					<p class="mt-2 text-xs leading-relaxed text-[#CFD9E0] sm:text-sm">
						Diverifikasi berdasarkan dokumen
						<strong class="text-white">{profile.dataSource.documentName}</strong>
						({profile.dataSource.publisher}).
					</p>

					<a
						href={profile.dataSource.url}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-3 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#E5B558]
							hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
					>
						Buka Publikasi Resmi LAKIP di Ditjen SDPPI/DJID
						<ExternalLink size={14} aria-hidden="true" />
					</a>
				</div>

				<div class="lg:text-right">
					<Button
						href="/layanan"
						class="min-h-11 w-full bg-[#C7942F] px-5 text-sm font-semibold text-white shadow-none
							hover:bg-[#A97A20] sm:w-auto"
					>
						Lihat Layanan Publik
						<ArrowRight size={15} aria-hidden="true" />
					</Button>
				</div>
			</div>
		</footer>
	</main>
</div>

<style>
	.profile-rail,
	.function-rail {
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.profile-rail::-webkit-scrollbar,
	.function-rail::-webkit-scrollbar {
		display: none;
	}
</style>