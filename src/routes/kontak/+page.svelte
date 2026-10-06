<script lang="ts">
	import type { PageProps } from './$types';
	import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from '@lucide/svelte';

	let { data }: PageProps = $props();
	const contact = $derived(data.contact);
</script>

<svelte:head>
	<title>Kontak Balmon Pekanbaru | KOMDIGI</title>
	<meta
		name="description"
		content="Informasi alamat kantor, nomor telepon, email resmi, jam operasional, dan lokasi Google Maps Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru."
	/>
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<div class="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<header class="border-b border-[#E3EBF0] pb-8 sm:pb-10">
			<div class="flex items-center gap-2.5">
				<span class="h-4 w-1 rounded-full bg-[#C7942F]" aria-hidden="true"></span>
				<p class="text-[10px] font-bold tracking-[.16em] text-[#174F82] uppercase sm:text-[11px]">
					HUBUNGI KAMI
				</p>
			</div>

			<h1
				class="mt-3 text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-.04em] text-[#102F46]"
			>
				Kontak & Lokasi Kantor
			</h1>

			<p class="mt-3 max-w-[760px] text-[13px] leading-[1.7] text-[#526977] sm:text-[14px]">
				Layanan konsultasi, koordinasi teknis, dan administrasi spektrum frekuensi radio di wilayah Provinsi Riau.
			</p>
		</header>

		<div class="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
			<!-- Contact Information (5 cols) -->
			<div class="space-y-6 lg:col-span-5">
				<!-- Address Card -->
				<div class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-xs">
					<div class="flex items-center gap-2.5 text-[#174F82]">
						<MapPin size={20} />
						<h2 class="text-[13px] font-bold tracking-wider uppercase">Alamat Kantor</h2>
					</div>

					<p class="mt-3 text-[14.5px] font-semibold text-[#102F46]">
						{contact.officeName}
					</p>

					<p class="mt-1 text-[13px] leading-[1.6] text-[#526977]">
						{contact.address.text}, {contact.address.city} {contact.address.postalCode}
					</p>

					<p class="mt-2 text-[11.5px] text-[#7A8B95]">
						{contact.address.directions}
					</p>

					<div class="mt-4 pt-3 border-t border-[#F0F4F7]">
						<a
							href={contact.map.googleMapsTarget}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#174F82] hover:underline"
						>
							<Navigation size={13} />
							Buka Petunjuk Arah Google Maps
							<ArrowUpRight size={13} />
						</a>
					</div>
				</div>

				<!-- Telepon & Email -->
				<div class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-xs space-y-4">
					<div>
						<div class="flex items-center gap-2 text-[#174F82]">
							<Phone size={17} />
							<h3 class="text-[11.5px] font-bold tracking-wider uppercase">Telepon Kantor</h3>
						</div>
						<p class="mt-1.5 text-[15px] font-semibold text-[#102F46]">
							<a href={contact.phone.href} class="hover:underline">{contact.phone.label}</a>
						</p>
					</div>

					<div class="border-t border-[#F0F4F7] pt-3">
						<div class="flex items-center gap-2 text-[#174F82]">
							<Mail size={17} />
							<h3 class="text-[11.5px] font-bold tracking-wider uppercase">Email Resmi</h3>
						</div>
						<p class="mt-1.5 text-[14px] font-semibold text-[#102F46]">
							<a href={contact.email.href} class="hover:underline">{contact.email.label}</a>
						</p>
					</div>
				</div>

				<!-- Hours Card -->
				<div class="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-xs">
					<div class="flex items-center gap-2 text-[#174F82]">
						<Clock size={17} />
						<h3 class="text-[11.5px] font-bold tracking-wider uppercase">Jam Layanan Kantor</h3>
					</div>

					<p class="mt-2 text-[14px] font-semibold text-[#102F46]">
						{contact.serviceHours.days}
					</p>
					<p class="text-[13px] font-medium text-[#174F82]">
						{contact.serviceHours.time}
					</p>

					<p class="mt-2 text-[11.5px] leading-[1.6] text-[#7A8B95]">
						{contact.serviceHours.note}
					</p>
				</div>
			</div>

			<!-- Google Maps Embed (7 cols) -->
			<div class="lg:col-span-7">
				<div class="overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-xs">
					<div class="p-4 border-b border-[#E3EBF0] bg-[#FAFDFE]">
						<p class="text-[12px] font-semibold text-[#102F46]">{contact.map.title}</p>
					</div>
					<div class="aspect-[4/3] w-full sm:aspect-[16/10]">
						<iframe
							src={contact.map.googleMapsEmbedUrl}
							title={contact.map.title}
							class="size-full border-0"
							loading="lazy"
							referrerpolicy="no-referrer-when-downgrade"
						></iframe>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
