<script lang="ts">
	import Education from './Education.svelte';
	import Contact from './Contact.svelte';
</script>

<section
	id="education-contact"
	class="flex min-h-[100svh] items-center overflow-hidden bg-[#F8FBFD] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10 [content-visibility:auto] [contain-intrinsic-size:100svh]"
	aria-labelledby="education-contact-title"
>
	<div class="mx-auto w-full max-w-[1280px]">
		<div
			class="grid items-stretch gap-3 lg:grid-cols-[0.88fr_2.12fr] lg:gap-4 xl:grid-cols-[0.82fr_2.18fr] xl:gap-5"
		>
			<!-- LEFT EDITORIAL -->
			<Education />

			<!-- RIGHT BENTO -->
			<Contact />
		</div>
	</div>
</section>