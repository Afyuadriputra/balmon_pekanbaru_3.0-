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
		Profil: 'Tugas pokok, struktur organisasi, dan wilayah kerja Balmon Pekanbaru.',
		Layanan: 'Akses layanan spektrum frekuensi dan bantuan teknis masyarakat.',
		'Informasi Publik': 'Dokumen resmi, PPID, regulasi, SOP, dan laporan kinerja.',
		Publikasi: 'Berita, kegiatan, pengumuman, dan edukasi spektrum.'
	};
</script>

{#if item.children}
	<NavigationMenu.Content
		class="absolute top-0 left-0 w-[min(680px,calc(100vw-2rem))] transition-opacity duration-150 ease-[var(--ease-standard)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
	>
		<div class="grid bg-[var(--nav-menu-surface)] lg:grid-cols-[4fr_7fr]">
			<!-- [A] Ringkasan Bagian -->
			<div
				class="flex flex-col justify-between gap-5 border-b border-border-light p-6 lg:border-r lg:border-b-0"
			>
				<div>
					<span class="block h-0.5 w-6 rounded-full bg-institutional-gold" aria-hidden="true"
					></span>
					<p class="mt-4 text-xl leading-tight font-semibold tracking-[-.025em] text-ink-primary">
						{item.label}
					</p>
					{#if descriptions[item.label]}
						<p class="mt-2 text-xs leading-relaxed text-ink-muted">
							{descriptions[item.label]}
						</p>
					{/if}
				</div>

				<NavigationMenu.Link
					href={item.href}
					class="group inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border border-border-subtle bg-section-bg px-3.5 text-xs font-semibold text-komdigi-navy-mid transition-colors duration-150 hover:border-komdigi-royal/40 hover:bg-surface-ice focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none"
				>
					<span>Semua {item.label}</span>
					<ArrowRight
						size={13}
						class="transition-transform duration-150 ease-[var(--ease-standard)] group-hover:translate-x-0.5 motion-reduce:transition-none"
						aria-hidden="true"
					/>
				</NavigationMenu.Link>
			</div>

			<!-- [B] Daftar Submenu Ringkas -->
			<div class="grid content-center gap-1.5 p-4 sm:grid-cols-2 sm:p-5">
				{#each item.children as child (`${child.href}-${child.label}`)}
					{@const SubIcon = submenuIcons[child.icon]}
					{@const active = isActive(child.href)}

					<NavigationMenu.Link
						href={child.href}
						{active}
						aria-current={active ? 'page' : undefined}
						class={[
							'group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-komdigi-royal/35 focus-visible:outline-none focus-visible:ring-inset',
							active
								? 'bg-surface-ice text-komdigi-blue ring-1 ring-komdigi-royal/15'
								: 'text-ink-secondary hover:bg-surface-soft'
						]}
					>
						{#if SubIcon}
							<span
								class={[
									'grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-150',
									active
										? 'bg-komdigi-royal text-white'
										: 'bg-surface-soft text-ink-primary group-hover:bg-surface-ice group-hover:text-komdigi-royal'
								]}
								aria-hidden="true"
							>
								<SubIcon size={16} strokeWidth={1.85} />
							</span>
						{/if}

						<span class="min-w-0 flex-1 text-[0.8125rem] leading-snug font-medium">
							{child.label}
						</span>

						<ArrowRight
							size={13}
							class={[
								'shrink-0 transition-[opacity,transform,color] duration-150 ease-[var(--ease-standard)] motion-reduce:transition-none',
								active
									? 'translate-x-0 text-komdigi-royal opacity-100'
									: '-translate-x-0.5 text-ink-muted opacity-40 group-hover:translate-x-0 group-hover:text-komdigi-royal group-hover:opacity-100 group-focus-visible:opacity-100'
							]}
							aria-hidden="true"
						/>
					</NavigationMenu.Link>
				{/each}
			</div>
		</div>
	</NavigationMenu.Content>
{/if}
