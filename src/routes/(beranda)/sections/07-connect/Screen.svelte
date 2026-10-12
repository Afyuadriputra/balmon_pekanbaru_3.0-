<script lang="ts">
	import type { ConnectData } from '../../data/07-connect';
	import Education from './Education.svelte';
	import Contact from './Contact.svelte';

	let { data }: { data: ConnectData } = $props();
</script>

<section
	id="education-contact"
	aria-labelledby="education-contact-title"
	class="relative overflow-hidden bg-[#F8FBFD] px-4 py-14 [contain-intrinsic-size:900px] [content-visibility:auto] sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-10 xl:py-24"
>
	<div
		class="mx-auto grid w-full max-w-[1680px] min-w-0 gap-10 lg:grid-cols-[5fr_8fr] lg:items-center lg:gap-12 xl:gap-16"
	>
		<!-- Editorial -->
		<Education data={data.education} />

		<!-- Contact -->
		<Contact data={data.contact} />
	</div>
</section>
