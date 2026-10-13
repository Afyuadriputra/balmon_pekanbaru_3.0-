import type {
	InstitutionProfileDTO,
	OperationalFunctionDTO,
	OrganizationLeaderDTO,
	LegalBasisDTO
} from '$lib/contracts';
import type {
	ProfileData,
	OperationalFunction,
	OrganizationLeader,
	DataSource,
	PublicMetric
} from '$lib/content/profile';

export function mapOperationalFunctionToLegacy(
	dto: OperationalFunctionDTO
): OperationalFunction {
	return {
		code: dto.code,
		title: dto.title,
		description: dto.description
	};
}

export function mapOrganizationLeaderToLegacy(
	dto: OrganizationLeaderDTO
): OrganizationLeader {
	return {
		name: dto.name,
		role: dto.role,
		grade: dto.grade
	};
}

export function mapInstitutionProfileToLegacy(params: {
	profile: InstitutionProfileDTO;
	functions: readonly OperationalFunctionDTO[];
	leaders: readonly OrganizationLeaderDTO[];
	legalBases: readonly LegalBasisDTO[];
	dataSource: DataSource;
	territory: {
		province: string;
		coverage: string;
		areaKm2: string;
		infrastructure: string;
	};
	metrics: readonly PublicMetric[];
}): ProfileData {
	return {
		eyebrow: params.profile.eyebrow,
		name: params.profile.name,
		parentAgency: params.profile.parentAgency,
		about: params.profile.about,
		vision: params.profile.vision,
		missions: params.profile.missions,
		dataSource: params.dataSource,
		territory: params.territory,
		metrics: params.metrics,
		functions: params.functions.map(mapOperationalFunctionToLegacy),
		legalBasis: params.legalBases.map((lb) => lb.title),
		organization: {
			title: 'Pimpinan & Tim Kerja Strategis',
			description:
				'Berdasarkan Keputusan Penataan SOTK Ditjen Infrastruktur Digital, Balmon Pekanbaru dijalankan oleh pejabat definitif dan fungsional ahli:',
			leaders: params.leaders.map(mapOrganizationLeaderToLegacy)
		}
	};
}
