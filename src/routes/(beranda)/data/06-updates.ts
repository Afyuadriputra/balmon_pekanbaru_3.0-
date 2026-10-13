import { featuredSpectrumVideo, getHomepageNews } from '$lib/content/publications';
import { staticSiteContentRepository } from '$lib/repositories/static/site-content.repository';
import type { LinkSource } from '$lib/content/media';

const editorial = staticSiteContentRepository.getHomepageEditorialSync();

const formatDate = (date: string) =>
	new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(
		new Date(`${date}T00:00:00`)
	);

const items = getHomepageNews(3).map((article) => ({
	date: formatDate(article.publishedAt),
	title: article.title,
	category: article.category,
	source: article.source,
	ratio: '16 : 6',
	target: { type: 'internal', href: `/publikasi/berita/${article.slug}` } as LinkSource,
	image: article.image
}));

export const updates = {
	organization: {
		eyebrow: editorial.updatesIntro.eyebrow,
		title: editorial.updatesIntro.title,
		description: editorial.updatesIntro.description,
		action: {
			label: 'Lihat Struktur Organisasi',
			target: { type: 'internal', href: '/profil#struktur-organisasi' } as LinkSource
		}
	},

	news: {
		video: featuredSpectrumVideo,
		eyebrow: 'Publikasi Resmi',
		title: 'Berita & Kegiatan',
		allNews: {
			label: 'Lihat Semua Berita',
			target: { type: 'internal', href: '/publikasi/berita' } as LinkSource
		},
		items
	}
};

export type UpdatesData = typeof updates;
