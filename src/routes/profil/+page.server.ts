import {
	getInstitutionRepository,
	getPublicInformationRepository,
	getCoverageRepository,
	getPerformanceRepository
} from '$lib/repositories';
import { mapInstitutionProfilePageView } from '$lib/mappers/institution.mapper';
import type { PageServerLoad } from './$types';

export const prerender = true;

type SlaChart = {
	eyebrow: string;
	title: string;
	year: string;
	months: readonly string[];
	averageAvailability: string;
	targetAvailability: string;
	areaPath: string;
	linePath: string;
};

export const load: PageServerLoad = async ({ fetch }) => {
	const institutionRepo = getInstitutionRepository({ fetch });
	const publicInfoRepo = getPublicInformationRepository({ fetch });
	const coverageRepo = getCoverageRepository({ fetch });
	const performanceRepo = getPerformanceRepository({ fetch });

	const [
		profileRes,
		functionsRes,
		leadersRes,
		legalRes,
		documentsRes,
		coverageRes,
		perfRes
	] = await Promise.allSettled([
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

	const perf = perfRes.status === 'fulfilled' ? perfRes.value : null;
	const rawChart = perf
		? (perf as { chart?: SlaChart }).chart ?? null
		: null;
	const slaChart =
		rawChart?.areaPath && rawChart?.linePath ? rawChart : null;

	const view = mapInstitutionProfilePageView({
		profile: profileRes.value,
		functions: functionsRes.status === 'fulfilled' ? functionsRes.value : [],
		leaders: leadersRes.status === 'fulfilled' ? leadersRes.value : [],
		legalBases: legalRes.status === 'fulfilled' ? legalRes.value : [],
		documents: documentsRes.status === 'fulfilled' ? documentsRes.value : [],
		coverageSummary:
			coverageRes.status === 'fulfilled' ? coverageRes.value : null,
		performance: perf
	});

	return { ...view, slaChart };
};