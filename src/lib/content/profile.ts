import { staticInstitutionRepository } from '$lib/repositories/static/institution.repository';
import { staticCoverageRepository } from '$lib/repositories/static/coverage.repository';
import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';
import { mapInstitutionProfileToLegacy } from '$lib/mappers/institution.mapper';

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

const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');
const coverageSummary = staticCoverageRepository.getSummarySync();

// Canonical modular JSON via Static Repositories & Mappers
export const profileData: ProfileData = mapInstitutionProfileToLegacy({
	profile: staticInstitutionRepository.getProfileSync(),
	functions: staticInstitutionRepository.getFunctionsSync(),
	leaders: staticInstitutionRepository.getLeadersSync(),
	legalBases: staticInstitutionRepository.getLegalBasesSync(),
	dataSource: {
		title: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru',
		documentName: lakipDoc?.title ?? 'LAKIP Balai Monitor Kelas I Pekanbaru 2025',
		url: lakipDoc?.source.url ?? 'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
		year: 2025,
		publisher: lakipDoc?.source.publisher ?? 'Ditjen Infrastruktur Digital, Kementerian Komunikasi dan Digital RI'
	},
	territory: {
		province: coverageSummary.province,
		coverage: coverageSummary.coverageArea,
		areaKm2: coverageSummary.areaKm2,
		infrastructure: coverageSummary.infrastructure
	},
	metrics: [
		{
			label: 'Indeks Kepuasan Masyarakat',
			value: '3.92 / 4.00',
			caption: 'Mutu Pelayanan A (Sangat Baik)',
			highlight: false
		},
		{
			label: 'Indeks Integritas (IIPP/IPAK)',
			value: '3.96 / 4.00',
			caption: 'Bebas Pungli & Anti Percaloan',
			highlight: true
		},
		{
			label: 'Penyelesaian Gangguan SFR',
			value: '100%',
			caption: 'Tuntas (SLA Respons Cepat 1x24 Jam)',
			highlight: false
		},
		{
			label: 'Verifikasi Site PrimaAksi',
			value: '2.534 Site',
			caption: 'Tercapai 100% Validasi Koordinat',
			highlight: false
		}
	]
});

export const getProfile = (): ProfileData => profileData;
