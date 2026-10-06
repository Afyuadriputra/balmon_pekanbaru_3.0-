<script lang="ts">
	import type { PageProps } from './$types';
	import { ArrowLeft, Calendar, Tag } from '@lucide/svelte';

	let { data }: PageProps = $props();
	const article = $derived(data.article);
</script>

<svelte:head>
	<title>{article.title} | Balmon Pekanbaru</title>
	<meta name="description" content={article.excerpt} />
</svelte:head>

<div class="bg-[#F8FBFD] py-10 sm:py-14 lg:py-16">
	<article class="mx-auto w-full max-w-[840px] px-4 sm:px-6 lg:px-8">
		<!-- Back to List -->
		<a
			href="/publikasi/berita"
			class="inline-flex items-center gap-2 text-[12px] font-semibold text-[#174F82] transition hover:text-[#0A3258]"
		>
			<ArrowLeft size={14} />
			Kembali ke Daftar Berita
		</a>

		<!-- Article Header -->
		<header class="mt-6 border-b border-[#E3EBF0] pb-6">
			<div class="flex flex-wrap items-center gap-3 text-[12px] text-[#6E828E]">
				<span class="rounded bg-[#EDF4F8] px-2.5 py-1 text-[11px] font-bold text-[#174F82]">
					{article.category}
				</span>
				<span>·</span>
				<div class="flex items-center gap-1.5">
					<Calendar size={14} />
					<time>{article.publishedAt}</time>
				</div>
			</div>

			<h1
				class="mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.2] font-semibold tracking-[-.035em] text-[#102F46]"
			>
				{article.title}
			</h1>

			<p class="mt-4 text-[14.5px] leading-[1.7] text-[#526977]">
				{article.excerpt}
			</p>
		</header>

		<!-- Featured Image -->
		<figure class="mt-8 overflow-hidden rounded-2xl border border-[#E3EBF0] bg-[#EDF4F8] shadow-sm">
			<img
				src={article.image.source.type === 'file' ? article.image.source.src : article.image.source.src}
				alt={article.image.alt || article.title}
				class="aspect-[16/9] w-full object-cover"
			/>
			{#if article.image.alt}
				<figcaption class="p-3 text-center text-[11.5px] text-[#7C8E99]">
					{article.image.alt}
				</figcaption>
			{/if}
		</figure>

		<!-- Article Body -->
		<div class="mt-8 space-y-5 text-[14.5px] leading-[1.85] text-[#334A58] sm:text-[15.5px]">
			{#each article.content as paragraph}
				<p>{paragraph}</p>
			{/each}
		</div>

		<!-- Article Footer / Source -->
		<footer class="mt-12 rounded-xl border border-[#E3EBF0] bg-white p-5 text-[12px] text-[#647984]">
			<p class="font-bold text-[#102F46]">
				Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
			</p>
			<p class="mt-0.5 text-[#738590]">
				Direktorat Jenderal Sumber Daya dan Perangkat Pos dan Informatika · Kementerian Komunikasi dan Digital RI
			</p>
		</footer>
	</article>
</div>

