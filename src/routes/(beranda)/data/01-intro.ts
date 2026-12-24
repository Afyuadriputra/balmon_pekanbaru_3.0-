import type { ImageMedia, LinkSource, VideoMedia } from '$lib/content/media';
import type { CoverageSummaryDTO, OrganizationLeaderDTO } from '$lib/contracts';
import { getLocalAsset } from '$lib/mappers/asset-registry';
import { mapLeaderDirectory } from '$lib/mappers/institution.mapper';
import type { NewsArticle } from '$lib/types/publications';
import type { HeroData, QuickAccessData, QuickAccessItem } from '$lib/types/site-content';
import { resolvePublicationImageSrc } from '$lib/utils/publication-images';
import type { HeroMapData, HeroMapFeature } from './01-intro-map';

export type { HeroData, QuickAccessItem, QuickAccessData, HeroMapData, HeroMapFeature };

// 01. TYPES
type BentoSlot = 'lead' | 'compact-top' | 'compact-bottom' | 'side-feature';
type FocalPoint = 'center' | 'top';

export type HeroBentoArticleSlot = {
	readonly variant: 'media'; readonly id: string; readonly slot: BentoSlot;
	readonly eyebrow: string; readonly title: string; readonly meta?: string;
	readonly target: LinkSource; readonly image: ImageMedia; readonly focalPoint: FocalPoint;
};
export type HeroBentoVideoSlot = {
	readonly variant: 'video'; readonly id: string; readonly slot: 'side-feature';
	readonly eyebrow: string; readonly title: string; readonly meta: string;
	readonly target: LinkSource; readonly thumbnail: ImageMedia; readonly ariaLabel: string;
};
export type HeroBentoLeaderItem = {
	readonly id: string; readonly name: string; readonly role: string;
	readonly initials: string; readonly photoUrl: string; readonly photoAlt: string;
};
export type HeroBentoLeadersSlot = {
	readonly variant: 'leaders'; readonly id: string; readonly slot: 'compact-bottom';
	readonly eyebrow: string; readonly title: string; readonly meta: string;
	readonly target: LinkSource; readonly leaders: readonly HeroBentoLeaderItem[];
};
export type HeroBentoItem = HeroBentoArticleSlot | HeroBentoVideoSlot | HeroBentoLeadersSlot;
export type HeroBentoAction = { readonly label: string; readonly target: LinkSource; readonly kind: 'primary' | 'complaint' };
export type HeroBentoData = {
	readonly eyebrow: string; readonly title: HeroData['title']; readonly description: string;
	readonly actions: readonly [HeroBentoAction, HeroBentoAction];
	readonly slots: {
		readonly lead: HeroBentoArticleSlot;
		readonly compactTop: HeroBentoArticleSlot;
		readonly compactBottom: HeroBentoLeadersSlot | HeroBentoArticleSlot;
		readonly sideFeature: HeroBentoVideoSlot | HeroBentoArticleSlot;
	};
};
export type IntroData = {
	readonly hero: HeroData; readonly bento: HeroBentoData;
	readonly quickAccess: QuickAccessData; readonly map?: HeroMapData | null;
};

type BuildIntroParams = {
	hero: HeroData; quickAccess: QuickAccessData; articles: readonly NewsArticle[];
	updatesArticleIds: readonly string[]; featuredVideo: VideoMedia & { id: string; eyebrow: string };
	leaders: readonly OrganizationLeaderDTO[]; coverageSummary: CoverageSummaryDTO;
	map?: HeroMapData | null;
};
type FallbackSpec = {
	id: string; slot: BentoSlot; eyebrow: string; title: string;
	meta: string; href: string; asset: string; alt: string; focalPoint: FocalPoint;
};

// 02. CONFIG & HELPERS
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });

/**
 * Dikecualikan sementara karena artikel pelantikan 2026-08-27 berbeda dengan
 * entri PLT terbaru pada institution/organization.json (2026-12-21).
 */
const EXCLUDED_HERO_ARTICLE_IDS = new Set(['news-kabalmon-pekanbaru-2026']);
const BENTO_ACTIONS: readonly [HeroBentoAction, HeroBentoAction] = [
	{ label: 'Jelajahi Layanan', target: internal('/layanan'), kind: 'primary' },
	{ label: 'Laporkan Gangguan', target: internal('/layanan/pengaduan-gangguan'), kind: 'complaint' }
];
const dateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

function formatShortDate(raw: string): string | undefined {
	const parsed = new Date(raw.includes('T') ? raw : `${raw}T00:00:00`);
	return Number.isNaN(parsed.getTime()) ? undefined : dateFmt.format(parsed);
}

function resolveArticleImage(article: NewsArticle): ImageMedia {
	const raw = article.image?.source.src ?? '';
	const src = resolvePublicationImageSrc(raw);
	return {
		source: { type: src !== raw ? 'file' : (article.image?.source.type ?? 'url'), src },
		alt: article.image?.alt || article.title,
		width: article.image?.width,
		height: article.image?.height
	};
}

function toArticleSlot(article: NewsArticle, slot: BentoSlot, eyebrow: string, focalPoint: FocalPoint): HeroBentoArticleSlot {
	const date = formatShortDate(article.publishedAt);
	return {
		variant: 'media', id: article.id, slot, eyebrow, title: article.title,
		meta: date ? `${article.category} · ${date}` : article.category,
		target: internal(`/publikasi/berita/${article.slug}`),
		image: resolveArticleImage(article), focalPoint
	};
}

const fallbackSlot = (s: FallbackSpec): HeroBentoArticleSlot => ({
	variant: 'media', id: s.id, slot: s.slot, eyebrow: s.eyebrow, title: s.title, meta: s.meta,
	target: internal(s.href), image: { source: { type: 'file', src: getLocalAsset(s.asset) }, alt: s.alt },
	focalPoint: s.focalPoint
});

const extractLeaders = (leaders: readonly OrganizationLeaderDTO[]): readonly HeroBentoLeaderItem[] =>
	mapLeaderDirectory(leaders)
		.flatMap(({ id, name, role, initials, photoUrl, photoAlt }) =>
			photoUrl ? [{ id, name, role, initials, photoUrl, photoAlt }] : []
		)
		.slice(0, 4);

// 03. BUILDER
export function buildIntroData(params: BuildIntroParams): IntroData {
	const { hero, quickAccess, articles, updatesArticleIds, featuredVideo, leaders, coverageSummary, map = null } = params;
	const eligible = articles.filter((a) => a.published && Boolean(a.image?.source.src?.trim()) && !EXCLUDED_HERO_ARTICLE_IDS.has(a.id));
	const usedIds = new Set<string>();
	const updatesIds = new Set(updatesArticleIds);
	const pick = (pool: readonly NewsArticle[]) => {
		const hit = pool.find((a) => !usedIds.has(a.id));
		if (hit) usedIds.add(hit.id);
		return hit;
	};

	const leadArticle = pick(eligible.filter((a) => a.featured)) ?? pick(eligible);
	const lead = leadArticle
		? toArticleSlot(leadArticle, 'lead', 'Berita Utama', 'center')
		: fallbackSlot({
				id: 'fallback-lead', slot: 'lead', eyebrow: 'Profil UPT',
				title: 'Pengawasan Spektrum Frekuensi Radio di Provinsi Riau', meta: coverageSummary.coverageArea,
				href: '/profil#tentang', asset: 'role-main-visual',
				alt: 'Pengawasan spektrum frekuensi radio oleh Balmon Pekanbaru', focalPoint: 'center'
			});

	const activityArticle = pick(eligible.filter((a) => !updatesIds.has(a.id))) ?? pick(eligible);
	const compactTop = activityArticle
		? toArticleSlot(activityArticle, 'compact-top', activityArticle.category, 'top')
		: fallbackSlot({
				id: 'fallback-activity', slot: 'compact-top', eyebrow: 'Kegiatan Teknis',
				title: 'Pengukuran & Audit Spektrum', meta: '12 Kabupaten/Kota',
				href: '/layanan#pengukuran', asset: 'services-measurement',
				alt: 'Pengukuran parameter teknis spektrum frekuensi radio di lapangan', focalPoint: 'top'
			});

	const leaderItems = extractLeaders(leaders);
	const compactBottom: HeroBentoLeadersSlot | HeroBentoArticleSlot = leaderItems.length
		? {
				variant: 'leaders', id: 'org-leaders', slot: 'compact-bottom', eyebrow: 'Organisasi',
				title: 'Profil & Pimpinan Balmon', meta: coverageSummary.coverageArea,
				target: internal('/profil#struktur-organisasi'), leaders: leaderItems
			}
		: fallbackSlot({
				id: 'fallback-profile', slot: 'compact-bottom', eyebrow: 'Profil Lembaga',
				title: 'Profil Balmon Pekanbaru', meta: coverageSummary.coverageArea,
				href: '/profil#tentang', asset: 'role-main-visual',
				alt: 'Profil Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru', focalPoint: 'center'
			});

	const hasYoutubeThumb = featuredVideo.source.type === 'youtube' && Boolean(featuredVideo.source.thumbnail.source.src?.trim());
	const sideArticle = hasYoutubeThumb ? undefined : pick(eligible);
	const sideFeature: HeroBentoVideoSlot | HeroBentoArticleSlot = hasYoutubeThumb && featuredVideo.source.type === 'youtube'
		? {
				variant: 'video', id: featuredVideo.id, slot: 'side-feature',
				eyebrow: featuredVideo.eyebrow || 'Video Resmi', title: featuredVideo.title,
				meta: 'Tonton di YouTube', target: external(featuredVideo.source.url),
				thumbnail: featuredVideo.source.thumbnail, ariaLabel: featuredVideo.ariaLabel
			}
		: sideArticle
			? toArticleSlot(sideArticle, 'side-feature', 'Sorotan Publikasi', 'top')
			: fallbackSlot({
					id: 'fallback-education', slot: 'side-feature', eyebrow: 'Edukasi Publik',
					title: 'Literasi & Edukasi Spektrum Radio', meta: 'Sumber Resmi Komdigi',
					href: '/edukasi', asset: 'role-iot-radio',
					alt: 'Edukasi penggunaan spektrum frekuensi radio dan perangkat digital', focalPoint: 'center'
				});

	return {
		hero, quickAccess, map,
		bento: {
			eyebrow: hero.eyebrow, title: hero.title, description: hero.description,
			actions: BENTO_ACTIONS, slots: { lead, compactTop, compactBottom, sideFeature }
		}
	};
}