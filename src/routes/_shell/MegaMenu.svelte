<script lang="ts">
	import { NavigationMenu } from 'bits-ui';
	import { ArrowRight } from '@lucide/svelte';
	import type { NavigationItem } from './data/navigation';

	let {
		item,
		isActive
	}: {
		item: NavigationItem;
		isActive: (href: string) => boolean;
	} = $props();

	const descriptions: Record<string, string> = {
		Profil: 'Kenali Balmon Pekanbaru, tugas, organisasi dan wilayah kerjanya.',
		Layanan: 'Akses layanan spektrum dan bantuan untuk masyarakat.',
		'Informasi Publik': 'Akses PPID, regulasi, SOP, laporan dan dokumen resmi.',
		Publikasi: 'Ikuti berita, kegiatan, pengumuman dan edukasi spektrum.'
	};
</script>

{#if item.children}
	<NavigationMenu.Content class="absolute top-0 left-0 w-[min(860px,calc(100vw-3.5rem))]">
		<div
			class="grid overflow-hidden rounded-[20px] border border-[#DDE7ED] bg-white shadow-[0_18px_48px_rgba(16,47,70,.09)] lg:grid-cols-[5fr_8fr]"
		>
			<!-- Intro -->
			<div class="border-b border-[#E3EBF0] p-6 lg:border-r lg:border-b-0 lg:p-7">
				<span class="block h-0.5 w-6 bg-[#C7942F]" aria-hidden="true"></span>

				<p class="mt-5 text-[0.5rem] font-bold tracking-[.19em] text-[#1761A0] uppercase">
					{item.label}
				</p>

				<h3
					class="mt-2 max-w-[260px] text-[1.375rem] leading-[1.05] font-semibold tracking-[-.04em] text-[#102F46]"
				>
					{item.label}
				</h3>

				<p class="mt-3 max-w-[280px] text-[0.6875rem] leading-[1.6] text-[#4E6573]">
					{descriptions[item.label] ?? ''}
				</p>

				<NavigationMenu.Link
					href={item.href}
					class="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C8D7E0] px-4 text-[0.625rem] font-semibold text-[#123F69] hover:bg-[#F4F8FA] focus-visible:ring-2 focus-visible:ring-[#1761A0]/20 focus-visible:outline-none"
				>
					Lihat Semua
					<ArrowRight size={13} class="transition-transform group-hover:translate-x-0.5" />
				</NavigationMenu.Link>
			</div>

			<!-- Links -->
			<div class="grid content-center gap-1 p-4 sm:grid-cols-2 lg:p-5">
				{#each item.children as child (child.label)}
					<NavigationMenu.Link
						href={child.href}
						active={isActive(child.href)}
						aria-current={isActive(child.href) ? 'page' : undefined}
						class={[
							'group grid min-h-[68px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-4 py-3 transition-colors duration-160 outline-none hover:bg-[#F3F7F9] focus-visible:ring-2 focus-visible:ring-[#006FB4]/30',
							isActive(child.href) ? 'bg-[#EDF4F8]' : ''
						]}
					>
						<span class="min-w-0">
							<span
								class={[
									'block truncate text-xs font-semibold tracking-[-.015em]',
									isActive(child.href) ? 'text-[#1761A0]' : 'text-[#17344A]'
								]}
							>
								{child.label}
							</span>

							<span class="mt-1 block text-[0.5625rem] text-[#7A8B95]">
								Buka informasi {child.label.toLowerCase()}
							</span>
						</span>

						<span
							class="grid size-8 place-items-center rounded-full bg-[#EEF4F7] text-[#1761A0] transition-colors duration-160 group-hover:bg-[#123F69] group-hover:text-white"
						>
							<ArrowRight
								size={13}
								class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
							/>
						</span>
					</NavigationMenu.Link>
				{/each}
			</div>
		</div>
	</NavigationMenu.Content>
{/if}
