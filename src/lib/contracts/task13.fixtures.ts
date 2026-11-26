import type { NewsArticleDTO, VideoMediaDTO } from '$lib/contracts';
import articles from '$lib/data/publications/articles.json';
import video from '$lib/data/publications/featured-video.json';

export const textFixtures = [
	'',
	'A',
	'A'.repeat(100),
	'Judul'.repeat(50),
	'A'.repeat(500),
	'Pelayanan informasi publik yang lengkap. '.repeat(60),
	`https://example.test/${'x'.repeat(1000)}`,
	'Pelayanan 📻 Indonesia — café',
	'\n\t Pelayanan\u00a0resmi  \r\n',
	'Informasi layanan Indonesia '.repeat(80)
];
export function articleFixture(title = 'Judul pengujian', index = 0): NewsArticleDTO {
	return {
		...structuredClone(articles[0]),
		id: `test-${index}`,
		slug: `test-${index}`,
		title
	} as NewsArticleDTO;
}
export function videoFixture(): VideoMediaDTO {
	return structuredClone(video) as VideoMediaDTO;
}
