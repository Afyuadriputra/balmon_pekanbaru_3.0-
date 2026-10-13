/**
 * API Performance Repository for Balmon Pekanbaru
 * Consumes /performance?year={year}
 * Validates against performance domain contract.
 */

import type { PerformanceMetricsDTO, PerformanceDistributionDTO } from '$lib/contracts';
import type { PerformanceReader } from '../interfaces';
import { ApiClient } from '$lib/api/client';
import fallbackMetricsData from '$lib/data/performance/metrics-2025.json';
import fallbackDistributionData from '$lib/data/performance/distribution-2025.json';

export class ApiPerformanceRepository implements PerformanceReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getMetrics(year = 2025): Promise<PerformanceMetricsDTO> {
		try {
			const data = await this.client.get<PerformanceMetricsDTO>('/performance', {
				params: { year }
			});
			if (
				data &&
				typeof data === 'object' &&
				'metrics' in data &&
				Array.isArray((data as Record<string, unknown>).metrics)
			) {
				return data;
			}
			return fallbackMetricsData as PerformanceMetricsDTO;
		} catch {
			return fallbackMetricsData as PerformanceMetricsDTO;
		}
	}

	async getDistribution(year = 2025): Promise<PerformanceDistributionDTO> {
		try {
			const data = await this.client.get<Record<string, unknown>>('/performance', {
				params: { year }
			});
			if (data && typeof data === 'object' && 'distribution' in data) {
				return data.distribution as PerformanceDistributionDTO;
			}
			return fallbackDistributionData as PerformanceDistributionDTO;
		} catch {
			return fallbackDistributionData as PerformanceDistributionDTO;
		}
	}
}
