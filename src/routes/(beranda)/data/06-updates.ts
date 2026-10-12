import { featuredSpectrumVideo, getHomepageNews } from '$lib/content/publications';
import type { LinkSource } from '$lib/content/media';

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
		eyebrow: 'Organisasi & Berita',
		title: { first: 'Tim di Balik', second: 'Layanan Publik.' },
		description:
			'Didukung oleh SDM yang menjalankan pengawasan, pengendalian, dan pelayanan publik di bidang spektrum frekuensi radio.',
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
