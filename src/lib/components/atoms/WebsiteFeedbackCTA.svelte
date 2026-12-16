<script lang="ts">
	import { onMount } from 'svelte';
	import { ExternalLink, MessageSquareText } from '@lucide/svelte';
	import { WEBSITE_FEEDBACK_META, WEBSITE_FEEDBACK_URL } from '$lib/config/feedback';

	let { hidden = false }: { hidden?: boolean } = $props();

	let footerVisible = $state(false);
	const isVisible = $derived(!hidden && !footerVisible);

	onMount(() => {
		const footerTarget =
			document.querySelector('footer > div') ?? document.querySelector('footer');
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
		<a
			href={WEBSITE_FEEDBACK_URL}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="{WEBSITE_FEEDBACK_META.ctaLabel} — {WEBSITE_FEEDBACK_META.title} (buka di tab baru)"
			title="{WEBSITE_FEEDBACK_META.title} ({WEBSITE_FEEDBACK_META.note})"
			class="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-primary-navy px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(16,47,70,0.22)] transition-[background-color,transform,box-shadow] duration-160 ease-[cubic-bezier(.2,0,0,1)] hover:-translate-y-0.5 hover:bg-komdigi-blue focus-visible:ring-2 focus-visible:ring-[#C7942F] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
		>
			<MessageSquareText size={16} strokeWidth={1.9} aria-hidden="true" />
			<span>{WEBSITE_FEEDBACK_META.ctaLabel}</span>
			<ExternalLink size={13} strokeWidth={1.9} class="opacity-80" aria-hidden="true" />
		</a>
	</div>
{/if}
