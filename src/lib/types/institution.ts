export type DataSource = {
	title: string;
	documentName: string;
	url: string;
	year: number;
	publisher: string;
};

export type OrganizationLeader = {
	name: string;
	role: string;
	grade: string;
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
