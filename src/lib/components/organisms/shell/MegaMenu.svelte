<script lang="ts">
	import { NavigationMenu } from 'bits-ui';
	import { ArrowRight } from '@lucide/svelte';
	import type { NavigationItem } from './data/navigation';
	import { submenuIcons } from './data/navigation-icons';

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
	<NavigationMenu.Content class="absolute top-0 left-0 w-[min(820px,calc(100vw-3.5rem))]">
		<div
			class="grid overflow-hidden rounded-[20px] border border-[#DDE7ED] bg-white shadow-[0_18px_48px_rgba(16,47,70,.09)] lg:grid-cols-[5fr_8fr]"
		>
			<!-- Intro -->
			<div class="border-b border-[#E3EBF0] p-6 lg:border-r lg:border-b-0 lg:p-7">
				<span class="block h-0.5 w-6 bg-[#A87313]" aria-hidden="true"></span>

				<p class="mt-5 text-[0.5rem] font-bold tracking-[.19em] text-[#006FB4] uppercase">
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
					class="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C8D7E0] px-4 text-[0.625rem] font-semibold text-[#123F69] hover:bg-[#F4F8FA] focus-visible:ring-2 focus-visible:ring-[#006FB4]/30 focus-visible:outline-none"
				>
					Lihat Semua
					<ArrowRight size={13} class="transition-transform group-hover:translate-x-0.5" />
				</NavigationMenu.Link>
			</div>

			<!-- Links -->
			<div class="grid content-center gap-1.5 p-4 sm:grid-cols-2 lg:p-5">
				{#each item.children as child (child.label)}
					{@const SubIcon = submenuIcons[child.icon]}
					<NavigationMenu.Link
						href={child.href}
						active={isActive(child.href)}
						aria-current={isActive(child.href) ? 'page' : undefined}
						class={[
							'group flex items-center gap-3 rounded-xl p-2.5 transition-colors duration-160 outline-none hover:bg-[#F3F7F9] focus-visible:ring-2 focus-visible:ring-[#006FB4]/30',
							isActive(child.href) ? 'bg-[#EDF4F8]' : ''
						]}
					>
						{#if SubIcon}
							<span
								class={[
									'grid size-9 shrink-0 place-items-center rounded-lg transition-colors duration-160',
									isActive(child.href)
										? 'bg-[#006FB4] text-white shadow-xs'
										: 'bg-[#F1F6F9] text-[#123F69] group-hover:bg-[#E2EDF3] group-hover:text-[#006FB4]'
								]}
								aria-hidden="true"
							>
								<SubIcon size={18} strokeWidth={1.8} />
							</span>
						{/if}

						<span class="min-w-0 flex-1">
							<span
								class={[
									'block truncate text-xs font-semibold tracking-[-.015em]',
									isActive(child.href) ? 'text-[#006FB4]' : 'text-[#17344A]'
								]}
							>
								{child.label}
							</span>

							<span class="mt-0.5 block truncate text-[0.625rem] text-[#64748B]">
								Buka informasi {child.label.toLowerCase()}
							</span>
						</span>

						<span
							class="grid size-7 shrink-0 place-items-center rounded-full text-[#94A3B8] transition-all duration-160 group-hover:translate-x-0.5 group-hover:text-[#006FB4]"
							aria-hidden="true"
						>
							<ArrowRight
								size={13}
								class="transition-transform duration-160 ease-[cubic-bezier(.2,0,0,1)] motion-reduce:transition-none"
							/>
						</span>
					</NavigationMenu.Link>
				{/each}
			</div>
		</div>
	</NavigationMenu.Content>
{/if}
