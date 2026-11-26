import { staticInstitutionRepository } from '$lib/repositories/static/institution.repository';
import { staticCoverageRepository } from '$lib/repositories/static/coverage.repository';
import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';
import { mapInstitutionProfileToLegacy } from '$lib/mappers/institution.mapper';
import type {
	DataSource,
	OrganizationLeader,
	PublicMetric,
	OperationalFunction,
	ProfileData
} from '$lib/types/institution';

export type { DataSource, OrganizationLeader, PublicMetric, OperationalFunction, ProfileData };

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
		url:
			lakipDoc?.source.url ??
			'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
		year: 2025,
		publisher:
			lakipDoc?.source.publisher ??
			'Ditjen Infrastruktur Digital, Kementerian Komunikasi dan Digital RI'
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
