<script lang="ts">
	import { ArrowUpRight, FileText, MessageCircle, Radio } from '@lucide/svelte';

	const services = [
		{
			label: 'Sertifikasi Perangkat',
			description: 'Informasi sertifikasi perangkat.',
			href: '/layanan/sertifikasi',
			icon: Radio
		},
		{
			label: 'Konsultasi Spektrum',
			description: 'Konsultasi penggunaan spektrum.',
			href: '/layanan/konsultasi',
			icon: MessageCircle
		},
		{
			label: 'Informasi Perizinan',
			description: 'Panduan dan informasi perizinan.',
			href: '/layanan/perizinan',
			icon: FileText
		}
	] as const;
</script>

<div class="grid grid-cols-3 gap-1.5 sm:gap-3">
	{#each services as service}
		{@const Icon = service.icon}

		<a
			href={service.href}
			class="group relative aspect-[4/3] overflow-hidden rounded-[10px] bg-[#EAF1F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755B5]/25 focus-visible:ring-offset-2 sm:rounded-[13px]"
		>
			<!-- IMAGE PLACEHOLDER -->
			<div
				class="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#EEF4F7] to-[#DCE8EE]"
			>
				<div class="text-center">
					<p
						class="text-[6px] font-bold tracking-[0.1em] text-[#526775] uppercase sm:text-[8px]"
					>
						Image
					</p>

					<p class="mt-0.5 text-[7px] text-[#9AA9B2] sm:text-[9px]">
						4 : 3
					</p>
				</div>
			</div>

			<!-- Overlay -->
			<div
				class="absolute inset-0 bg-gradient-to-t from-[#092F4A]/85 via-[#092F4A]/10 to-transparent"
			></div>

			<!-- Icon -->
			<div
				class="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-white/90 text-[#0755B5] shadow-sm backdrop-blur-sm sm:top-3 sm:left-3 sm:size-8"
			>
				<Icon
					size={11}
					strokeWidth={1.8}
					class="sm:size-[15px]"
				/>
			</div>

			<!-- Arrow -->
			<div
				class="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-white/90 text-[#174F82] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 sm:top-3 sm:right-3 sm:size-7"
			>
				<ArrowUpRight
					size={10}
					strokeWidth={1.8}
					class="sm:size-[13px]"
				/>
			</div>

			<!-- Label -->
			<div class="absolute inset-x-0 bottom-0 p-1.5 sm:p-3">
				<h3
					class="text-[7px] leading-[1.2] font-bold text-white sm:text-[10px]"
				>
					{service.label}
				</h3>

				<!-- Description only on larger screens -->
				<p
					class="mt-1 hidden text-[8px] leading-3 text-white/70 sm:block"
				>
					{service.description}
				</p>
			</div>
		</a>
	{/each}
</div>