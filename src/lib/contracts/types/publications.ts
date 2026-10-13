/**
 * Publications Domain DTO Contracts
 */

export interface PublicationSourceDTO {
	readonly label: string;
	readonly publisher: string;
	readonly url: string;
}

export interface PublicationMediaDTO {
	readonly type: 'url' | 'local';
	readonly url?: string;
	readonly assetKey?: string;
	readonly alt: string;
	readonly width?: number;
	readonly height?: number;
}

export interface VideoMediaDTO {
	readonly id: string;
	readonly eyebrow?: string;
	readonly title: string;
	readonly ariaLabel: string;
	readonly youtubeUrl: string;
	readonly embedUrl: string;
	readonly thumbnailUrl: string;
	readonly thumbnailAlt: string;
}

export interface NewsArticleDTO {
	readonly id: string;
	readonly slug: string;
	readonly title: string;
	readonly excerpt: string;
	readonly content: readonly string[];
	readonly publishedAt: string;
	readonly category: string;
	readonly source: PublicationSourceDTO;
	readonly image?: PublicationMediaDTO;
	readonly video?: VideoMediaDTO;
	readonly featured: boolean;
	readonly published: boolean;
}

export interface EducationTopicDTO {
	readonly id: string;
	readonly slug: string;
	readonly title: string;
	readonly summary: string;
	readonly content: readonly string[];
	readonly icon: string;
	readonly source: PublicationSourceDTO;
	readonly image?: PublicationMediaDTO;
	readonly videoId?: string;
}
