<script lang="ts">
	import { onMount } from 'svelte';
	import { MessageSquareText } from '@lucide/svelte';
	import { WEBSITE_FEEDBACK_META } from '$lib/config/feedback';

	let {
		hidden = false,
		dialogOpen = false,
		onOpen
	}: {
		hidden?: boolean;
		dialogOpen?: boolean;
		onOpen: () => void;
	} = $props();

	let footerVisible = $state(false);
	const isVisible = $derived(!hidden && !footerVisible);

	onMount(() => {
		const footerTarget = document.querySelector('footer > div') ?? document.querySelector('footer');
		if (!footerTarget || typeof IntersectionObserver === 'undefined') return;

		// Hide floating CTA when footer is in view so it never overlaps the Back-to-Top button
		const observer = new IntersectionObserver(
			([entry]) => {
				footerVisible = entry.isIntersecting;
			},
			{ rootMargin: '0px 0px 40px 0px', threshold: 0 }
		);

		observer.observe(footerTarget);
		return () => observer.disconnect();
	});
</script>

{#if isVisible}
	<div
		class="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-6 sm:bottom-6"
	>
		<button
			type="button"
			onclick={onOpen}
			aria-label={WEBSITE_FEEDBACK_META.accessibleTriggerLabel}
			aria-haspopup="dialog"
			aria-expanded={dialogOpen}
			class="pointer-events-auto inline-flex size-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-primary-navy text-xs font-semibold text-white shadow-[0_8px_24px_rgba(16,47,70,0.22)] transition-[background-color,transform,box-shadow] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:-translate-y-0.5 hover:bg-komdigi-blue focus-visible:ring-2 focus-visible:ring-[#C7942F] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:h-11 md:w-auto md:rounded-xl md:px-3.5 md:py-2.5"
		>
			<MessageSquareText
				size={18}
				strokeWidth={1.9}
				aria-hidden="true"
				class="shrink-0 md:size-4"
			/>
			<span class="hidden md:inline">{WEBSITE_FEEDBACK_META.ctaLabel}</span>
		</button>
	</div>
{/if}
