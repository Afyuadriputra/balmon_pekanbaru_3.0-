<script lang="ts">
	import { Dialog } from 'bits-ui';
	import { Accessibility, Contrast, RotateCcw, X, ZoomIn, ZoomOut, Check } from '@lucide/svelte';
	import { getAccessibilityContext } from '$lib/accessibility/preferences.svelte';
	import { TEXT_SIZE_OPTIONS, type TextSizeLevel } from '$lib/accessibility/text-size';

	const prefs = getAccessibilityContext();

	let announcement = $state('');

	function handleSetSize(level: TextSizeLevel) {
		prefs.setTextSize(level);
		announcement = `Ukuran teks diatur ke ${prefs.currentOption.label} (${prefs.percentage}%)`;
	}

	function handleIncrease() {
		prefs.increaseTextSize();
		announcement = `Ukuran teks diperbesar ke ${prefs.currentOption.label} (${prefs.percentage}%)`;
	}

	function handleDecrease() {
		prefs.decreaseTextSize();
		announcement = `Ukuran teks diperkecil ke ${prefs.currentOption.label} (${prefs.percentage}%)`;
	}

	function handleToggleContrast() {
		prefs.toggleHighContrast();
		announcement = prefs.highContrast
			? 'Mode kontras tinggi diaktifkan'
			: 'Mode kontras tinggi dinonaktifkan';
	}

	function handleReset() {
		prefs.reset();
		announcement = 'Pengaturan aksesibilitas dikembalikan ke standar (100% Normal, Kontras Standar)';
	}
</script>

<Dialog.Root bind:open={prefs.panelOpen}>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-[110] bg-[#102531]/40 backdrop-blur-xs transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
		/>

		<Dialog.Content
			class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[120] w-[calc(100%-2rem)] max-w-[460px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[#DCE7EE] bg-white p-6 shadow-[0_20px_50px_rgba(16,47,70,0.18)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none sm:p-7"
		>
				<!-- Accessible Screen Reader Live Region -->
				<div aria-live="polite" aria-atomic="true" class="sr-only">
					{announcement}
				</div>

				<!-- Header -->
				<div class="flex items-start justify-between gap-4 border-b border-[#E3EBF0] pb-4">
					<div class="flex items-center gap-3">
						<div
							class="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EDF4F8] text-[#006FB4]"
							aria-hidden="true"
						>
							<Accessibility size={22} strokeWidth={2} />
						</div>
						<div>
							<Dialog.Title class="text-base font-bold tracking-tight text-[#102F46] sm:text-lg">
								Pengaturan Aksesibilitas
							</Dialog.Title>
							<Dialog.Description class="text-xs text-[#526977]">
								Sesuaikan ukuran teks dan kontras tampilan
							</Dialog.Description>
						</div>
					</div>

					<Dialog.Close
						aria-label="Tutup pengaturan aksesibilitas"
						class="grid size-9 shrink-0 place-items-center rounded-lg text-[#526977] transition-colors hover:bg-[#F3F7F9] hover:text-[#102F46] focus-visible:outline-2 focus-visible:outline-[#006FB4]"
					>
						<X size={18} strokeWidth={2} aria-hidden="true" />
					</Dialog.Close>
				</div>

				<div class="space-y-6 pt-5">
					<!-- SECTION 1: UKURAN TEKS -->
					<div>
						<div class="mb-3 flex items-center justify-between">
							<span class="text-xs font-bold tracking-wider text-[#102F46] uppercase">
								Ukuran Teks
							</span>
							<span
								class="inline-flex items-center rounded-full bg-[#FAF5EB] px-2.5 py-0.5 text-xs font-semibold text-[#936611]"
							>
								{prefs.currentOption.label} ({prefs.percentage}%)
							</span>
						</div>

						<!-- Stepper Controls (A- / A+) -->
						<div class="mb-3 flex items-center gap-2">
							<button
								type="button"
								onclick={handleDecrease}
								disabled={!prefs.canDecrease}
								aria-label="Perkecil ukuran teks"
								class="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE7EE] bg-[#F8FBFD] px-4 text-xs font-semibold text-[#102F46] transition-colors hover:bg-[#EDF4F8] hover:text-[#006FB4] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#006FB4]"
							>
								<ZoomOut size={16} strokeWidth={2} aria-hidden="true" />
								<span>Perkecil (A−)</span>
							</button>

							<button
								type="button"
								onclick={handleIncrease}
								disabled={!prefs.canIncrease}
								aria-label="Perbesar ukuran teks"
								class="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE7EE] bg-[#F8FBFD] px-4 text-xs font-semibold text-[#102F46] transition-colors hover:bg-[#EDF4F8] hover:text-[#006FB4] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#006FB4]"
							>
								<ZoomIn size={16} strokeWidth={2} aria-hidden="true" />
								<span>Perbesar (A+)</span>
							</button>
						</div>

						<!-- Direct 4-Tier Level Selector -->
						<div class="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Tingkat ukuran font">
							{#each TEXT_SIZE_OPTIONS as opt (opt.level)}
								{@const isActive = prefs.textSize === opt.level}
								<button
									type="button"
									role="radio"
									aria-checked={isActive}
									onclick={() => handleSetSize(opt.level)}
									class={[
										'flex min-h-[44px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all',
										isActive
											? 'border-[#006FB4] bg-[#EDF4F8] font-bold text-[#006FB4] shadow-xs'
											: 'border-[#DCE7EE] bg-white text-[#526977] hover:border-[#B2D1E5] hover:text-[#102F46]'
									]}
								>
									<span class="text-xs">{opt.label}</span>
									<span class="text-[0.625rem] opacity-80">{opt.percentage}%</span>
								</button>
							{/each}
						</div>
					</div>

					<!-- SECTION 2: KONTRAS TAMPILAN -->
					<div class="border-t border-[#E3EBF0] pt-5">
						<div class="flex items-center justify-between gap-4">
							<div class="flex items-center gap-3">
								<div
									class="grid size-9 shrink-0 place-items-center rounded-lg bg-[#EDF4F8] text-[#102F46]"
									aria-hidden="true"
								>
									<Contrast size={18} strokeWidth={2} />
								</div>
								<div>
									<span class="block text-sm font-semibold text-[#102F46]">
										Kontras Tinggi
									</span>
									<span class="text-xs text-[#526977]">
										Perjelas batas elemen dan warna teks (WCAG AAA)
									</span>
								</div>
							</div>

							<button
								type="button"
								role="switch"
								aria-checked={prefs.highContrast}
								onclick={handleToggleContrast}
								aria-label="Aktifkan mode kontras tinggi"
								class={[
									'relative inline-flex min-h-[44px] min-w-[56px] shrink-0 items-center rounded-full p-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#006FB4]',
									prefs.highContrast ? 'bg-[#006FB4]' : 'bg-[#DCE7EE]'
								]}
							>
								<span
									class={[
										'grid size-7 place-items-center rounded-full bg-white shadow-xs transition-transform duration-200',
										prefs.highContrast ? 'translate-x-[20px] text-[#006FB4]' : 'translate-x-0 text-[#7A8B95]'
									]}
								>
									{#if prefs.highContrast}
										<Check size={14} strokeWidth={2.5} />
									{/if}
								</span>
							</button>
						</div>
					</div>

					<!-- SECTION 3: ATUR ULANG / RESET -->
					<div class="flex items-center justify-between border-t border-[#E3EBF0] pt-4">
						<button
							type="button"
							onclick={handleReset}
							disabled={prefs.isDefault}
							class="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-xs font-semibold text-[#526977] transition-colors hover:bg-[#F3F7F9] hover:text-[#102F46] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#006FB4]"
						>
							<RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
							<span>Atur Ulang ke Standar</span>
						</button>

						<button
							type="button"
							onclick={() => prefs.closePanel()}
							class="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#102F46] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#006FB4] focus-visible:outline-2 focus-visible:outline-[#006FB4]"
						>
							Selesai
						</button>
					</div>
				</div>
			</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

