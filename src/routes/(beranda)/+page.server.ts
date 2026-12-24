import type { PageServerLoad } from './$types';
import type { LinkSource } from '$lib/content/media';
import type { QuickAccessItem } from '$lib/types/site-content';
import {
	getContactsRepository, getCoverageRepository, getInstitutionRepository,
	getPerformanceRepository, getPublicInformationRepository, getPublicationsRepository,
	getServicesRepository, getSiteContentRepository
} from '$lib/repositories';
import { mapOfficeContactToLegacy } from '$lib/mappers/contacts.mapper';
import { mapCoverageToLegacy } from '$lib/mappers/coverage.mapper';
import { mapPerformanceToLegacy } from '$lib/mappers/performance.mapper';
import { mapNewsArticleToLegacy, mapFeaturedVideoToLegacy } from '$lib/mappers/publications.mapper';
import { mapHeroToLegacy, mapQuickAccessItemToLegacy, mapSiteMetaToLegacy } from '$lib/mappers/site-content.mapper';

import { buildIntroData } from './data/01-intro';
import { buildHeroMapData } from './data/01-intro-map';
import { buildRoleData } from './data/02-role';
import { buildServicesData } from './data/03-services';
import { buildUpdatesData } from './data/06-updates';
import { buildConnectData } from './data/07-connect';

export const prerender = true;

const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });

export const load: PageServerLoad = async ({ fetch }) => {
	// 01. REPOSITORIES
	const contactsRepo = getContactsRepository({ fetch });
	const coverageRepo = getCoverageRepository({ fetch });
	const institutionRepo = getInstitutionRepository({ fetch });
	const performanceRepo = getPerformanceRepository({ fetch });
	const publicInfoRepo = getPublicInformationRepository({ fetch });
	const publicationsRepo = getPublicationsRepository({ fetch });
	const servicesRepo = getServicesRepository({ fetch });
	const siteContentRepo = getSiteContentRepository({ fetch });

	// 02. FETCH PARALEL
	const [
		officeContactDto, coverageSummaryDto, districtDtos, spectrumAppDtos,
		profileDto, functionsListDto, leaderDtos, metricsDto, distributionDto,
		lakipDoc, ppidDto, articleDtos, featuredVideoDto, portalDtos, heroDto, editorialDto
	] = await Promise.all([
		contactsRepo.getOfficeContact(), coverageRepo.getSummary(), coverageRepo.getDistricts(),
		coverageRepo.getSpectrumApplications(), institutionRepo.getProfile(), institutionRepo.getFunctions(),
		institutionRepo.getLeaders(), performanceRepo.getMetrics(2025), performanceRepo.getDistribution(2025),
		publicInfoRepo.getDocumentById('lap-lakip-2025'), publicInfoRepo.getPpidInfo(),
		publicationsRepo.getArticles(8), publicationsRepo.getFeaturedVideo(), servicesRepo.getPortals(),
		siteContentRepo.getHero(), siteContentRepo.getHomepageEditorial()
	]);

	// 03. INTRO & PETA SVG BUILD-TIME
	const contactData = mapOfficeContactToLegacy(officeContactDto);
	const meta = mapSiteMetaToLegacy(editorialDto.meta);
	const hero = mapHeroToLegacy(heroDto);
	const quickAccess = editorialDto.quickAccess.map(mapQuickAccessItemToLegacy) as readonly QuickAccessItem[];
	const allArticles = articleDtos.map(mapNewsArticleToLegacy);
	const updatesArticles = allArticles.slice(0, 3);
	const featuredVideo = mapFeaturedVideoToLegacy(featuredVideoDto);
	const heroMap = await buildHeroMapData(fetch, officeContactDto.location);

	const intro = buildIntroData({
		hero, quickAccess, articles: allArticles,
		updatesArticleIds: updatesArticles.map((article) => article.id),
		featuredVideo, leaders: leaderDtos, coverageSummary: coverageSummaryDto,
		map: heroMap
	});

	// 04. SECTION LAINNYA
	const role = buildRoleData({ profile: profileDto, functionsList: functionsListDto, lakipDoc });
	const services = buildServicesData({ editorial: editorialDto, contact: officeContactDto, portals: portalDtos, lakipDoc });
	const coverage = mapCoverageToLegacy({
		summary: coverageSummaryDto, districts: districtDtos, spectrumApplications: spectrumAppDtos,
		dataSource: {
			documentName: lakipDoc?.title ?? 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',
			publisher: lakipDoc?.source.publisher ?? 'Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital RI',
			url: lakipDoc?.source.url ?? 'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
			year: 2025
		}
	});

	const lakipTarget = lakipDoc ? external(lakipDoc.source.url) : internal('/informasi-publik?kategori=laporan');
	const ppidTarget = external(ppidDto.source.url);
	const performance = mapPerformanceToLegacy({ metricsDto, distributionDto, lakipTarget, ppidTarget });
	const updates = buildUpdatesData({ editorial: editorialDto, video: featuredVideo, articles: updatesArticles });
	const connect = buildConnectData({ editorial: editorialDto, contactData });

	return { meta, intro, role, services, coverage, performance, updates, connect };
};