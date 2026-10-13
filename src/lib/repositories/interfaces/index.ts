/**
 * Asynchronous Repository Interfaces for Balmon Pekanbaru
 * Contract-driven domain readers (SOLID Interface Segregation & Dependency Inversion)
 * Both Static and API repositories implement these exact reader interfaces.
 */

import type {
	OfficeContactDTO,
	ServiceItemDTO,
	PortalItemDTO,
	ServicePortalCategory,
	FaqItemDTO,
	ComplaintInfoDTO,
	PublicDocumentDTO,
	DocumentCategoryDTO,
	PpidInfoDTO,
	NewsArticleDTO,
	EducationTopicDTO,
	VideoMediaDTO,
	InstitutionProfileDTO,
	OperationalFunctionDTO,
	OrganizationLeaderDTO,
	LegalBasisDTO,
	DistrictCoverageDTO,
	SpectrumApplicationDTO,
	CoverageSummaryDTO,
	PerformanceMetricsDTO,
	PerformanceDistributionDTO,
	HeroContentDTO,
	HomepageEditorialDTO
} from '$lib/contracts';

export interface ContactsReader {
	getOfficeContact(): Promise<OfficeContactDTO>;
}

export interface ServicesReader {
	getCatalog(featured?: boolean): Promise<readonly ServiceItemDTO[]>;
	getServiceBySlug(slug: string): Promise<ServiceItemDTO | undefined>;
	getPortals(category?: ServicePortalCategory): Promise<readonly PortalItemDTO[]>;
	getFaqs(): Promise<readonly FaqItemDTO[]>;
	getComplaintInfo(): Promise<ComplaintInfoDTO>;
}

export interface PublicInformationReader {
	getDocuments(category?: DocumentCategoryDTO): Promise<readonly PublicDocumentDTO[]>;
	getDocumentById(id: string): Promise<PublicDocumentDTO | undefined>;
	getPpidInfo(): Promise<PpidInfoDTO>;
}

export interface PublicationsReader {
	getArticles(
		limit?: number,
		category?: string,
		featured?: boolean
	): Promise<readonly NewsArticleDTO[]>;
	getArticleBySlug(slug: string): Promise<NewsArticleDTO | undefined>;
	getEducationTopics(): Promise<readonly EducationTopicDTO[]>;
	getEducationTopicBySlug(slug: string): Promise<EducationTopicDTO | undefined>;
	getFeaturedVideo(): Promise<VideoMediaDTO>;
}

export interface InstitutionReader {
	getProfile(): Promise<InstitutionProfileDTO>;
	getFunctions(): Promise<readonly OperationalFunctionDTO[]>;
	getLeaders(): Promise<readonly OrganizationLeaderDTO[]>;
	getLegalBases(): Promise<readonly LegalBasisDTO[]>;
}

export interface CoverageReader {
	getDistricts(): Promise<readonly DistrictCoverageDTO[]>;
	getSpectrumApplications(): Promise<readonly SpectrumApplicationDTO[]>;
	getSummary(): Promise<CoverageSummaryDTO>;
}

export interface PerformanceReader {
	getMetrics(year?: number): Promise<PerformanceMetricsDTO>;
	getDistribution(year?: number): Promise<PerformanceDistributionDTO>;
}

export interface SiteContentReader {
	getHero(): Promise<HeroContentDTO>;
	getHomepageEditorial(): Promise<HomepageEditorialDTO>;
}
