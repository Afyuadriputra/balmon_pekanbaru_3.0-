<script lang="ts">
	import '$lib/internal.css';
	import { Button } from '$lib/components/ui/button';
	import { ArrowLeft, ArrowRight, ExternalLink, Mail, MapPin, Phone } from '@lucide/svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const ppid = $derived(data.ppid);
	const phoneHref = $derived(`tel:${ppid.contact.phone.replace(/[^\d+]/g, '')}`);
</script>

<svelte:head>
	<title>{ppid.title} | Keterbukaan Informasi Publik</title>
	<meta name="description" content={ppid.description} />
</svelte:head>

<div class="internal-page">
	<div class="page-width">
		<!-- BREADCRUMB -->
		<nav aria-label="Jejak halaman" class="pt-5 sm:pt-7">
			<a
				href="/informasi-publik"
				class="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1761A0] transition-colors duration-160 hover:text-[#006FB4]"
			>
				<ArrowLeft
					size={16}
					class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:-translate-x-0.5 motion-reduce:transform-none"
					aria-hidden="true"
				/>
				Kembali ke Informasi Publik
			</a>
		</nav>

		<!-- HEADER -->
		<header class="page-header grid gap-6 lg:grid-cols-[5fr_8fr] lg:gap-14">
			<div>
				<p class="eyebrow">{ppid.eyebrow}</p>
			</div>

			<div class="max-w-[65ch]">
				<h1>{ppid.title}</h1>
				<p class="intro">{ppid.description}</p>

				<div class="mt-6 flex flex-wrap gap-3">
					<Button
						href={ppid.source.url}
						target="_blank"
						rel="noopener noreferrer"
						class="primary-action inline-flex min-h-11 items-center gap-2"
					>
						Buka ePPID Komdigi
						<ExternalLink size={16} aria-hidden="true" />
					</Button>

					<a
						href="#prosedur"
						class="inline-flex min-h-11 items-center px-1 font-semibold text-[#1761A0] hover:underline"
					>
						Lihat prosedur
					</a>
				</div>

				<p class="mt-4 text-xs text-[#526572]">
					Sumber resmi: {ppid.source.publisher}
				</p>
			</div>
		</header>

		<!-- PROCEDURE -->
		<section
			id="prosedur"
			class="scroll-mt-28 border-t border-[#DCE7EE] py-10 sm:py-12 lg:py-16"
			aria-labelledby="prosedur-title"
		>
			<div class="grid gap-10 lg:grid-cols-[5fr_8fr] lg:gap-14">
				<div>
					<p class="eyebrow mb-3">01 / Permohonan</p>
					<h2 id="prosedur-title">Cara mengakses informasi publik</h2>

					<div class="mt-6 max-w-sm">
						<p class="meta">Dasar hukum</p>
						<p class="mt-2 text-[#123F69]">{ppid.legalBasis}</p>
					</div>
				</div>

				<ol class="max-w-[65ch]">
					{#each ppid.procedures as procedure, index (procedure.step)}
						<li class="grid grid-cols-[3rem_1fr] gap-3 border-b border-[#DCE7EE] py-5 first:pt-0">
							<span
								class="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE7EE] text-sm font-semibold text-[#1761A0]"
								aria-hidden="true"
							>
								{String(index + 1).padStart(2, '0')}
							</span>

							<div>
								<h3>{procedure.step.replace(/^\d+\.\s*/, '')}</h3>
								<p class="mt-2 text-[#526572]">{procedure.detail}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</section>

		<!-- RIGHTS -->
		<section class="border-t border-[#DCE7EE] py-10 sm:py-12 lg:py-16" aria-labelledby="hak-title">
			<div class="grid gap-10 lg:grid-cols-[5fr_8fr] lg:gap-14">
				<div>
					<p class="eyebrow mb-3">02 / Pemohon</p>
					<h2 id="hak-title">Hak atas informasi</h2>
				</div>

				<ul class="max-w-[65ch]">
					{#each ppid.rights as right, index (right)}
						<li class="grid grid-cols-[2rem_1fr] gap-4 border-b border-[#DCE7EE] py-5 first:pt-0">
							<span class="text-sm font-semibold text-[#006FB4]" aria-hidden="true">
								{String(index + 1).padStart(2, '0')}
							</span>
							<p class="text-[#123F69]">{right}</p>
						</li>
					{/each}
				</ul>
			</div>
		</section>

		<!-- OFFICIAL CONTACT -->
		<section
			id="desk"
			class="scroll-mt-28 border-t border-[#DCE7EE] py-10 sm:py-12 lg:py-16"
			aria-labelledby="desk-title"
		>
			<div class="grid gap-10 lg:grid-cols-[5fr_8fr] lg:gap-14">
				<div>
					<p class="eyebrow mb-3">03 / Kontak Resmi</p>
					<h2 id="desk-title">Layanan PPID</h2>
					<p class="mt-4 max-w-sm text-[#526572]">
						Hubungi kanal resmi apabila Anda memerlukan bantuan terkait layanan informasi publik.
					</p>
				</div>

				<div class="max-w-[65ch]">
					<p class="text-lg font-semibold text-[#102F46]">{ppid.contact.officer}</p>

					<dl class="mt-6 divide-y divide-[#DCE7EE] border-y border-[#DCE7EE]">
						<div class="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
							<dt class="meta flex items-center gap-2">
								<Mail size={16} aria-hidden="true" />
								Email
							</dt>
							<dd>
								<a class="action-link break-all" href={`mailto:${ppid.contact.email}`}>
									{ppid.contact.email}
								</a>
							</dd>
						</div>

						<div class="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
							<dt class="meta flex items-center gap-2">
								<Phone size={16} aria-hidden="true" />
								Kontak
							</dt>
							<dd>
								<a class="action-link" href={phoneHref}>{ppid.contact.phone}</a>
							</dd>
						</div>

						<div class="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
							<dt class="meta flex items-start gap-2">
								<MapPin size={16} class="mt-0.5" aria-hidden="true" />
								Lokasi
							</dt>
							<dd class="text-[#123F69]">{ppid.contact.deskLocation}</dd>
						</div>
					</dl>

					<div class="mt-7 flex flex-wrap gap-4">
						<Button
							href={ppid.source.url}
							target="_blank"
							rel="noopener noreferrer"
							class="primary-action inline-flex min-h-11 items-center gap-2"
						>
							Buka layanan resmi
							<ExternalLink size={16} aria-hidden="true" />
						</Button>

						<a href="/kontak" class="action-link group">
							Kontak Balmon Pekanbaru
							<ArrowRight
								class="size-3.5 transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-safe:group-hover:translate-x-0.5 motion-reduce:transform-none"
								aria-hidden="true"
							/>
						</a>
					</div>
				</div>
			</div>
		</section>
	</div>
</div>
