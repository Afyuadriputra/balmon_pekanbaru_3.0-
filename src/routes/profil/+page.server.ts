import {
	getInstitutionRepository,
	getPublicInformationRepository,
	getCoverageRepository,
	getPerformanceRepository
} from '$lib/repositories';
import { mapInstitutionProfilePageView } from '$lib/mappers/institution.mapper';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async ({ fetch }) => {
	const institutionRepo = getInstitutionRepository({ fetch });
	const publicInfoRepo = getPublicInformationRepository({ fetch });
	const coverageRepo = getCoverageRepository({ fetch });
	const performanceRepo = getPerformanceRepository({ fetch });

	const [profileRes, functionsRes, leadersRes, legalRes, documentsRes, coverageRes, perfRes] =
		await Promise.allSettled([
			institutionRepo.getProfile(),
			institutionRepo.getFunctions(),
			institutionRepo.getLeaders(),
			institutionRepo.getLegalBases(),
			publicInfoRepo.getDocuments(),
			coverageRepo.getSummary(),
			performanceRepo.getMetrics()
		]);

	if (profileRes.status !== 'fulfilled') {
		throw profileRes.reason;
	}

	return mapInstitutionProfilePageView({
		profile: profileRes.value,
		functions: functionsRes.status === 'fulfilled' ? functionsRes.value : [],
		leaders: leadersRes.status === 'fulfilled' ? leadersRes.value : [],
		legalBases: legalRes.status === 'fulfilled' ? legalRes.value : [],
		documents: documentsRes.status === 'fulfilled' ? documentsRes.value : [],
		coverageSummary: coverageRes.status === 'fulfilled' ? coverageRes.value : null,
		performance: perfRes.status === 'fulfilled' ? perfRes.value : null
	});
};