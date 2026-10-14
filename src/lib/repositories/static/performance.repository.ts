import { assertStaticContract } from '$lib/contracts/validator';
import type { PerformanceMetricsDTO, PerformanceDistributionDTO } from '$lib/contracts';
import type { PerformanceReader } from '../interfaces';

import metricsData from '$lib/data/performance/metrics-2025.json';
import distributionData from '$lib/data/performance/distribution-2025.json';

export class StaticPerformanceRepository implements PerformanceReader {
	getMetricsSync(_year = 2025): PerformanceMetricsDTO {
		assertStaticContract(metricsData, 'performance/metrics-2025.json');
		void _year;
		return metricsData as PerformanceMetricsDTO;
	}

	async getMetrics(_year = 2025): Promise<PerformanceMetricsDTO> {
		return this.getMetricsSync(_year);
	}

	getDistributionSync(_year = 2025): PerformanceDistributionDTO {
		assertStaticContract(distributionData, 'performance/distribution-2025.json');
		void _year;
		return distributionData as PerformanceDistributionDTO;
	}

	async getDistribution(_year = 2025): Promise<PerformanceDistributionDTO> {
		return this.getDistributionSync(_year);
	}
}

export const staticPerformanceRepository = new StaticPerformanceRepository();
