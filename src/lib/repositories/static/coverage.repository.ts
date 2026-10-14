import { assertStaticContract } from '$lib/contracts/validator';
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
	getDistrictsSync(): readonly DistrictCoverageDTO[] {
		assertStaticContract(districtsData, 'coverage/districts.json');
		return districtsData as readonly DistrictCoverageDTO[];
	}

	async getDistricts(): Promise<readonly DistrictCoverageDTO[]> {
		return this.getDistrictsSync();
	}

	getSpectrumApplicationsSync(): readonly SpectrumApplicationDTO[] {
		assertStaticContract(spectrumAppsData, 'coverage/spectrum-applications.json');
		return spectrumAppsData as readonly SpectrumApplicationDTO[];
	}

	async getSpectrumApplications(): Promise<readonly SpectrumApplicationDTO[]> {
		return this.getSpectrumApplicationsSync();
	}

	getSummarySync(): CoverageSummaryDTO {
		assertStaticContract(summaryData, 'coverage/summary.json');
		return summaryData as CoverageSummaryDTO;
	}

	async getSummary(): Promise<CoverageSummaryDTO> {
		return this.getSummarySync();
	}
}

export const staticCoverageRepository = new StaticCoverageRepository();
