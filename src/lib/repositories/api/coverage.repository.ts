/**
 * API Coverage Repository for Balmon Pekanbaru
 * Consumes /coverage, /coverage/districts, /coverage/spectrum-applications
 * Validates against coverage domain contract.
 */

import type {
	DistrictCoverageDTO,
	SpectrumApplicationDTO,
	CoverageSummaryDTO
} from '$lib/contracts';
import type { CoverageReader } from '../interfaces';
import { ApiClient } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import coverageSchema from '$lib/contracts/schemas/coverage.schema.json';

const districtItemSchema = coverageSchema.properties.districts.items;
const spectrumAppItemSchema = coverageSchema.properties.spectrumApplications.items;
const summarySchema = coverageSchema.properties.summary;

export class ApiCoverageRepository implements CoverageReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getDistricts(): Promise<readonly DistrictCoverageDTO[]> {
		const data = await this.client.get<readonly DistrictCoverageDTO[]>('/coverage/districts');

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'DistrictCoverageDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<DistrictCoverageDTO>(
				data[i],
				districtItemSchema,
				`DistrictCoverageDTO[${i}]`
			);
		}

		return data;
	}

	async getSpectrumApplications(): Promise<readonly SpectrumApplicationDTO[]> {
		const data = await this.client.get<readonly SpectrumApplicationDTO[]>(
			'/coverage/spectrum-applications'
		);

		if (!Array.isArray(data)) {
			assertValidContract(data, { type: 'array' }, 'SpectrumApplicationDTO[]');
		}

		for (let i = 0; i < data.length; i++) {
			assertValidContract<SpectrumApplicationDTO>(
				data[i],
				spectrumAppItemSchema,
				`SpectrumApplicationDTO[${i}]`
			);
		}

		return data;
	}

	async getSummary(): Promise<CoverageSummaryDTO> {
		const data = await this.client.get<CoverageSummaryDTO>('/coverage');
		assertValidContract<CoverageSummaryDTO>(data, summarySchema, 'CoverageSummaryDTO');
		return data;
	}
}
