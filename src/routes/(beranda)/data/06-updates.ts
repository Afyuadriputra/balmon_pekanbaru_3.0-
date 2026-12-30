// 01. TYPES, DATE HELPER & BUILDER
import type { LinkSource, VideoMedia } from '$lib/content/media';
import type { HomepageEditorialDTO } from '$lib/contracts';
import type { NewsArticle } from '$lib/types/publications';

const formatDate = (date: string) =>
	new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(
		new Date(`${date}T00:00:00`)
	);

export function buildUpdatesData(params: {
	editorial: HomepageEditorialDTO;
	video: VideoMedia & { id: string; eyebrow: string };
	articles: readonly NewsArticle[];
}) {
	const { editorial, video, articles } = params;
	const items = articles
		.filter((article) => Boolean(article.image))
		.slice(0, 3)
		.map((article, i) => ({
			date: formatDate(article.publishedAt),
			title: article.title,
			excerpt: article.excerpt,
			category: article.category,
			source: article.source,
			ratio: i === 0 ? '16 : 9' : '3 : 2',
			target: { type: 'internal', href: `/publikasi/berita/${article.slug}` } as LinkSource,
			image: article.image!
		}));

	return {
		organization: {
			eyebrow: editorial.updatesIntro.eyebrow,
			title: editorial.updatesIntro.title,
			description: editorial.updatesIntro.description,
			action: { label: 'Lihat Struktur Organisasi', target: { type: 'internal', href: '/profil#struktur-organisasi' } as LinkSource }
		},
		news: {
			video,
			eyebrow: 'Publikasi Resmi',
			title: 'Berita & Kegiatan',
			allNews: { label: 'Lihat Semua Berita', target: { type: 'internal', href: '/publikasi/berita' } as LinkSource },
			items
		}
	};
}

export type UpdatesData = ReturnType<typeof buildUpdatesData>;