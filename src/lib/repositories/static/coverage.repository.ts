import type {
	DistrictCoverageDTO,
	SpectrumApplicationDTO,
	CoverageSummaryDTO
} from '$lib/contracts';
import type { CoverageReader } from '../interfaces';

import districtsData from '$lib/data/coverage/districts.json';
import spectrumAppsData from '$lib/data/coverage/spectrum-applications.json';
import summaryData from '$lib/data/coverage/summary.json';

export class StaticCoverageRepository implements CoverageReader {
	getDistricts(): readonly DistrictCoverageDTO[] {
		return districtsData as readonly DistrictCoverageDTO[];
	}

	getSpectrumApplications(): readonly SpectrumApplicationDTO[] {
		return spectrumAppsData as readonly SpectrumApplicationDTO[];
	}

	getSummary(): CoverageSummaryDTO {
		return summaryData as CoverageSummaryDTO;
	}
}

export const staticCoverageRepository = new StaticCoverageRepository();
