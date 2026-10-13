import type {
	HeroContentDTO,
	SiteMetaDTO,
	QuickAccessItemDTO
} from '$lib/contracts';
import type { HeroData, QuickAccessItem } from '../../routes/(beranda)/data/01-intro';
import { getLocalAsset } from './asset-registry';

export function mapHeroToLegacy(dto: HeroContentDTO): HeroData {
	const desktopSrc = getLocalAsset(dto.backgroundAssetKeys.desktop);
	const mobileSrc = getLocalAsset(dto.backgroundAssetKeys.mobile);

	return {
		eyebrow: dto.eyebrow,
		title: dto.title,
		description: dto.description,
		action: {
			label: dto.action.label,
			target: { type: 'internal', href: dto.action.href }
		},
		slogan: dto.slogan,
		background: {
			desktop: {
				source: { type: 'file', src: desktopSrc },
				alt: ''
			},
			mobile: {
				source: { type: 'file', src: mobileSrc },
				alt: ''
			}
		}
	};
}

export function mapQuickAccessItemToLegacy(dto: QuickAccessItemDTO): QuickAccessItem {
	return {
		label: dto.label,
		description: dto.description,
		target: { type: 'internal', href: dto.href },
		icon: dto.icon,
		priority: dto.priority
	};
}

export function mapSiteMetaToLegacy(dto: SiteMetaDTO) {
	return {
		title: dto.title,
		description: dto.description
	};
}
