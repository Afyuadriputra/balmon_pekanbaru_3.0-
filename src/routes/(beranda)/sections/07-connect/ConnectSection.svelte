<script lang="ts">
	// 01. DEPENDENCIES & PROPS
	import { ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { ConnectData } from '../../data/07-connect';
	import Education from './Education.svelte';
	import Contact from './Contact.svelte';

	let { data }: { data: ConnectData } = $props();
</script>

<!-- 02. CONCIERGE HUB (rel 1280px; content-visibility diatur di src/app.css #education-contact) -->
<section id="education-contact" aria-labelledby="education-contact-title" class="overflow-x-clip bg-section-bg px-4 py-12 text-primary-navy sm:px-6 sm:py-16 lg:px-8 lg:py-20">
	<div class="mx-auto w-full max-w-[1280px] min-w-0 space-y-8 sm:space-y-12">
		<Education data={data.education} />
		<Contact data={data.contact} />
	</div>
</section>

<!-- 03. ZONE 4: REVIVED FINALCTA BAND (pb aman dari floating WebsiteFeedbackCTA) -->
<section aria-labelledby="final-cta-title" class="border-t border-border-subtle bg-background px-4 pt-12 pb-20 text-center sm:px-6 sm:pt-16 lg:pt-20 lg:pb-24">
	<div class="mx-auto flex max-w-4xl flex-col items-center gap-4 sm:gap-6">
		<span class="rounded-full bg-surface-soft px-3.5 py-1 text-xs font-semibold tracking-[0.06em] text-komdigi-link uppercase">{data.finalCTA.brand}</span>
		<h2 id="final-cta-title" class="max-w-[16ch] text-[clamp(2rem,5.5vw,4rem)] leading-[1.04] font-bold tracking-[-0.045em] text-balance text-primary-navy">{data.finalCTA.title}</h2>
		<Button href={data.finalCTA.action.target.href} class="group active-press min-h-[52px] w-full rounded-full bg-komdigi-blue px-7 text-sm font-semibold text-white shadow-none transition-colors duration-160 hover:bg-komdigi-royal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-komdigi-blue motion-reduce:transition-none sm:w-fit">
			<span>{data.finalCTA.action.label}</span>
			<ArrowRight size={16} strokeWidth={1.75} class="transition-transform duration-160 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
		</Button>
	</div>
</section>