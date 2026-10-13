import type {
	NewsArticleDTO,
	EducationTopicDTO,
	VideoMediaDTO,
	PublicationMediaDTO
} from '$lib/contracts';
import type { ImageMedia, VideoMedia } from '$lib/content/media';
import type { NewsArticle, EducationTopic } from '$lib/content/publications';
import { getLocalAsset } from './asset-registry';

function mapMedia(dto?: PublicationMediaDTO): ImageMedia | undefined {
	if (!dto) return undefined;
	if (dto.type === 'local') {
		const src = dto.assetKey ? getLocalAsset(dto.assetKey) : (dto.url ?? '');
		return {
			source: { type: 'file', src },
			alt: dto.alt,
			width: dto.width,
			height: dto.height
		};
	}
	return {
		source: { type: 'url', src: dto.url ?? '' },
		alt: dto.alt,
		width: dto.width,
		height: dto.height
	};
}

export function mapFeaturedVideoToLegacy(
	dto: VideoMediaDTO
): VideoMedia & { id: string; eyebrow: string } {
	return {
		id: dto.id,
		eyebrow: dto.eyebrow ?? 'Video Resmi',
		title: dto.title,
		ariaLabel: dto.ariaLabel,
		source: {
			type: 'youtube',
			url: dto.youtubeUrl,
			embedUrl: dto.embedUrl,
			thumbnail: {
				source: {
					type: 'url',
					src: dto.thumbnailUrl
				},
				alt: dto.thumbnailAlt
			}
		}
	};
}

export function mapNewsArticleToLegacy(dto: NewsArticleDTO): NewsArticle {
	return {
		id: dto.id,
		slug: dto.slug,
		title: dto.title,
		excerpt: dto.excerpt,
		content: dto.content,
		publishedAt: dto.publishedAt,
		category: dto.category,
		source: {
			label: dto.source.label,
			publisher: dto.source.publisher,
			url: dto.source.url
		},
		image: mapMedia(dto.image),
		featured: dto.featured,
		published: dto.published
	};
}

export function mapEducationTopicToLegacy(
	dto: EducationTopicDTO,
	videoObj?: VideoMedia & { id: string; eyebrow: string }
): EducationTopic {
	return {
		id: dto.id,
		slug: dto.slug,
		title: dto.title,
		summary: dto.summary,
		content: dto.content,
		icon: dto.icon,
		source: {
			label: dto.source.label,
			publisher: dto.source.publisher,
			url: dto.source.url
		},
		image: mapMedia(dto.image),
		video: dto.videoId && videoObj && videoObj.id === dto.videoId ? videoObj : undefined
	};
}
