import {
	getInstitutionRepository,
	getPublicInformationRepository,
	getCoverageRepository
} from '$lib/repositories';
import { mapInstitutionProfileToLegacy } from '$lib/mappers/institution.mapper';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async ({ fetch }) => {
	const institutionRepo = getInstitutionRepository({ fetch });
	const publicInfoRepo = getPublicInformationRepository({ fetch });
	const coverageRepo = getCoverageRepository({ fetch });

	const [profile, functions, leaders, legalBases, lakipDoc, coverageSummary] = await Promise.all([
		institutionRepo.getProfile(),
		institutionRepo.getFunctions(),
		institutionRepo.getLeaders(),
		institutionRepo.getLegalBases(),
		publicInfoRepo.getDocumentById('lap-lakip-2025'),
		coverageRepo.getSummary()
	]);

	const profileData = mapInstitutionProfileToLegacy({
		profile,
		functions,
		leaders,
		legalBases,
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
				caption: 'Kesesuaian Data Stasiun Radio',
				highlight: false
			}
		]
	});

	return {
		profile: profileData
	};
};
