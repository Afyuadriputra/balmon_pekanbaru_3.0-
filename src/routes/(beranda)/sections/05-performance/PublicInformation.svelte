<script lang="ts">
	import { ArrowUpRight, FileCheck2, FileText, Landmark, ScrollText } from '@lucide/svelte';

	const information = [
		{
			label: 'PPID',
			description: 'Informasi publik',
			href: '/informasi-publik/ppid',
			icon: Landmark
		},
		{
			label: 'Regulasi',
			description: 'Dasar hukum',
			href: '/informasi-publik/regulasi',
			icon: ScrollText
		},
		{
			label: 'SOP',
			description: 'Standar layanan',
			href: '/informasi-publik/sop',
			icon: FileCheck2
		},
		{
			label: 'Laporan',
			description: 'Dokumen kinerja',
			href: '/informasi-publik/laporan',
			icon: FileText
		}
	] as const;
</script>

<div
	class="overflow-hidden rounded-[14px] border border-[#E4ECF1] bg-white"
>
	<div class="flex items-center justify-between px-4 py-3 sm:px-5">
		<div>
			<p
				class="text-[8px] font-bold tracking-[0.14em] text-[#174F82] uppercase"
			>
				Informasi Publik
			</p>

			<p class="mt-0.5 text-[10px] font-semibold text-[#637987]">
				Akses dokumen dan informasi resmi.
			</p>
		</div>
	</div>

	<div class="grid grid-cols-2 border-t border-[#E9EFF3] sm:grid-cols-4">
		{#each information as item, index}
			{@const Icon = item.icon}

			<a
				href={item.href}
				class={[
					'group flex min-h-[62px] items-center gap-2.5 px-3 py-2.5 transition-colors duration-150 hover:bg-[#F5F9FB] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0874D1]/25 sm:px-4',
					index < 3 && 'sm:border-r sm:border-[#E9EFF3]',
					index % 2 === 0 && 'border-r border-[#E9EFF3]',
					index < 2 && 'border-b border-[#E9EFF3] sm:border-b-0'
				]}
			>
				<span
					class="grid size-7 shrink-0 place-items-center rounded-lg bg-[#EEF5F9] text-[#1761A0] transition-colors group-hover:bg-[#E4F0F6]"
				>
					<Icon size={14} strokeWidth={1.8} />
				</span>

				<span class="min-w-0 flex-1">
					<span class="block text-[9px] font-bold text-[#304B5C]">
						{item.label}
					</span>

					<span class="mt-0.5 block truncate text-[7px] text-[#526775]">
						{item.description}
					</span>
				</span>

				<ArrowUpRight
					size={12}
					strokeWidth={1.8}
					class="hidden shrink-0 text-[#9BAAB3] transition duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1761A0] sm:block"
				/>
			</a>
		{/each}
	</div>
</div>