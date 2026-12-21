import type { LegalBasisCategoryDTO } from '$lib/contracts';

export type DataSource = {
	title: string;
	documentName: string;
	url: string;
	year: number;
	publisher: string;
};

export type OrganizationLeader = {
	id?: string;
	name: string;
	role: string;
	grade: string;
	isLead?: boolean;
	photoUrl?: string | null;
	photoAlt?: string;
};

export type PublicMetric = {
	label: string;
	value: string;
	caption: string;
	highlight?: boolean;
};

export type OperationalFunction = {
	code: string;
	title: string;
	description: string;
};

export type ProfileData = {
	eyebrow: string;
	name: string;
	parentAgency: string;
	about: string;
	vision: string;
	missions: readonly string[];
	dataSource: DataSource;
	territory: {
		province: string;
		coverage: string;
		areaKm2: string;
		infrastructure: string;
	};
	metrics: readonly PublicMetric[];
	functions: readonly OperationalFunction[];
	legalBasis: readonly string[];
	organization: {
		title: string;
		description: string;
		leaders: readonly OrganizationLeader[];
	};
};

export type LeaderCardView = {
	id: string;
	indexLabel: string;
	name: string;
	role: string;
	grade: string;
	initials: string;
	isLead: boolean;
	photoUrl: string | null;
	photoAlt: string;
};

export type LegalBasisCategory = LegalBasisCategoryDTO;

export type LegalBasisItemView = {
	id: string;
	title: string;
	number: string | null;
	year: number | null;
	documentUrl: string | null;
};

export type LegalBasisGroupView = {
	id: LegalBasisCategory;
	label: string;
	items: LegalBasisItemView[];
};

export type InstitutionProfilePageView = {
	profile: ProfileData;
	leaderDirectory: LeaderCardView[];
	hasTerritoryData: boolean;
	performanceYear: number | null;
	dataSourceUrl: string | null;
	dataSourceLabel: string;
	functionsBasisNote: string;
	legalBasisGroups: LegalBasisGroupView[];
};