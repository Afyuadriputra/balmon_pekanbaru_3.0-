<script lang="ts">
	import { Dialog } from 'bits-ui';
	import {
		ClipboardList,
		Clock3,
		ExternalLink,
		MessageSquareText,
		ShieldCheck,
		X
	} from '@lucide/svelte';
	import { WEBSITE_FEEDBACK_META, WEBSITE_FEEDBACK_URL } from '$lib/config/feedback';

	let { open = $bindable(false) }: { open?: boolean } = $props();

	const highlightIcons = {
		duration: Clock3,
		questions: ClipboardList,
		privacy: ShieldCheck
	} as const;
</script>

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-[110] bg-[#102531]/40 backdrop-blur-xs transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
		/>

		<Dialog.Content
			class="fixed inset-x-0 bottom-0 z-[120] max-h-[88dvh] w-full overflow-y-auto rounded-t-2xl border-t border-[#DCE7EE] bg-white px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgba(16,47,70,0.16)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none sm:inset-auto sm:top-1/2 sm:left-1/2 sm:max-h-[90dvh] sm:w-[calc(100%-2rem)] sm:max-w-[440px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border sm:p-6 sm:shadow-[0_20px_50px_rgba(16,47,70,0.18)] sm:data-ending-style:translate-y-0 sm:data-ending-style:scale-95 sm:data-starting-style:translate-y-0 sm:data-starting-style:scale-95"
		>
			<!-- Header -->
			<div class="flex items-start justify-between gap-4 border-b border-[#E3EBF0] pb-4">
				<div class="flex items-start gap-3">
					<div
						class="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EDF4F8] text-[#006FB4]"
						aria-hidden="true"
					>
						<MessageSquareText size={20} strokeWidth={2} />
					</div>
					<div>
						<p class="text-[0.6875rem] font-bold tracking-[0.12em] text-[#006FB4] uppercase">
							{WEBSITE_FEEDBACK_META.eyebrow}
						</p>
						<Dialog.Title
							class="mt-0.5 text-base font-bold tracking-tight text-[#102F46] sm:text-lg"
						>
							{WEBSITE_FEEDBACK_META.dialogTitle}
						</Dialog.Title>
					</div>
				</div>

				<Dialog.Close
					aria-label={WEBSITE_FEEDBACK_META.closeLabel}
					class="grid size-11 shrink-0 place-items-center rounded-lg text-ink-muted transition-colors duration-160 hover:bg-[#F3F7F9] hover:text-primary-navy focus-visible:outline-2 focus-visible:outline-komdigi-blue motion-reduce:transition-none"
				>
					<X size={18} strokeWidth={2} aria-hidden="true" />
				</Dialog.Close>
			</div>

			<!-- Body -->
			<div class="space-y-4 pt-4">
				<Dialog.Description class="text-sm leading-relaxed text-[#415763]">
					{WEBSITE_FEEDBACK_META.dialogDescription}
				</Dialog.Description>

				<ul
					class="space-y-2.5 rounded-xl border border-[#DCE7EE] bg-[#F8FBFD] p-3.5"
					aria-label="Informasi survei"
				>
					{#each WEBSITE_FEEDBACK_META.highlights as item (item.key)}
						{@const Icon = highlightIcons[item.key]}
						<li class="flex items-start gap-3 text-xs leading-relaxed text-[#415763]">
							<span
								class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-[#EDF4F8] text-[#006FB4]"
								aria-hidden="true"
							>
								<Icon size={14} strokeWidth={2} />
							</span>
							<div>
								<span class="font-semibold text-[#102F46]">{item.label}</span>
								<span class="text-[#526977]"> — {item.detail}</span>
							</div>
						</li>
					{/each}
				</ul>

				<p class="text-xs text-[#526977]">
					{WEBSITE_FEEDBACK_META.externalNotice}
				</p>

				<!-- Actions -->
				<div class="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
					<button
						type="button"
						onclick={() => (open = false)}
						class="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#DCE7EE] bg-white px-4 text-xs font-semibold text-[#102F46] transition-colors duration-160 hover:bg-[#F3F7F9] focus-visible:outline-2 focus-visible:outline-[#006FB4] motion-reduce:transition-none"
					>
						{WEBSITE_FEEDBACK_META.secondaryActionLabel}
					</button>

					<a
						href={WEBSITE_FEEDBACK_URL}
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => (open = false)}
						class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-navy px-5 text-xs font-semibold text-white transition-colors duration-160 hover:bg-komdigi-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7942F] motion-reduce:transition-none"
					>
						<span>{WEBSITE_FEEDBACK_META.primaryActionLabel}</span>
						<ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
						<span class="sr-only"> (buka di tab baru)</span>
					</a>
				</div>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
