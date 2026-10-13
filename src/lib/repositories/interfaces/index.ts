/**
 * Repository Interfaces for Balmon Pekanbaru
 * Contract-driven domain readers (SOLID Interface Segregation)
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
	getOfficeContact(): OfficeContactDTO;
}

export interface ServicesReader {
	getCatalog(): readonly ServiceItemDTO[];
	getServiceBySlug(slug: string): ServiceItemDTO | undefined;
	getPortals(category?: ServicePortalCategory): readonly PortalItemDTO[];
	getFaqs(): readonly FaqItemDTO[];
	getComplaintInfo(): ComplaintInfoDTO;
}

export interface PublicInformationReader {
	getDocuments(category?: DocumentCategoryDTO): readonly PublicDocumentDTO[];
	getDocumentById(id: string): PublicDocumentDTO | undefined;
	getPpidInfo(): PpidInfoDTO;
}

export interface PublicationsReader {
	getArticles(limit?: number): readonly NewsArticleDTO[];
	getArticleBySlug(slug: string): NewsArticleDTO | undefined;
	getEducationTopics(): readonly EducationTopicDTO[];
	getEducationTopicBySlug(slug: string): EducationTopicDTO | undefined;
	getFeaturedVideo(): VideoMediaDTO;
}

export interface InstitutionReader {
	getProfile(): InstitutionProfileDTO;
	getFunctions(): readonly OperationalFunctionDTO[];
	getLeaders(): readonly OrganizationLeaderDTO[];
	getLegalBases(): readonly LegalBasisDTO[];
}

export interface CoverageReader {
	getDistricts(): readonly DistrictCoverageDTO[];
	getSpectrumApplications(): readonly SpectrumApplicationDTO[];
	getSummary(): CoverageSummaryDTO;
}

export interface PerformanceReader {
	getMetrics(year?: number): PerformanceMetricsDTO;
	getDistribution(year?: number): PerformanceDistributionDTO;
}

export interface SiteContentReader {
	getHero(): HeroContentDTO;
	getHomepageEditorial(): HomepageEditorialDTO;
}
