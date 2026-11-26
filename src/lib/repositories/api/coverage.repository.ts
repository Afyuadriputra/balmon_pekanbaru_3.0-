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

const summarySchema = coverageSchema.properties.summary;

export class ApiCoverageRepository implements CoverageReader {
	private readonly client: ApiClient;

	constructor(client: ApiClient) {
		this.client = client;
	}

	async getDistricts(): Promise<readonly DistrictCoverageDTO[]> {
		const data = await this.client.get<readonly DistrictCoverageDTO[]>('/coverage/districts');

		assertValidContract<readonly DistrictCoverageDTO[]>(
			data,
			coverageSchema.properties.districts,
			'DistrictCoverageDTO[]'
		);

		return data;
	}

	async getSpectrumApplications(): Promise<readonly SpectrumApplicationDTO[]> {
		const data = await this.client.get<unknown>('/coverage/spectrum-applications');

		assertValidContract<readonly LegacySpectrumApplication[]>(
			data,
			{
				anyOf: [
					coverageSchema.properties.spectrumApplications,
					coverageSchema.$defs.legacySpectrumApplications
				]
			},
			'SpectrumApplicationDTO[]'
		);

		const applications = data.map((item) => ({
			...item,
			imageUrl: item.imageUrl ?? '/images/placeholders/publication-16x9.svg',
			imageAlt: item.imageAlt ?? item.label
		}));
		// Missing optional legacy images use the existing media fallback, not an invented remote asset.
		assertValidContract<readonly SpectrumApplicationDTO[]>(
			applications,
			coverageSchema.properties.spectrumApplications,
			'SpectrumApplicationDTO[]'
		);
		return applications;
	}

	async getSummary(): Promise<CoverageSummaryDTO> {
		const data = await this.client.get<unknown>('/coverage');
		if (data && typeof data === 'object' && 'coverageArea' in data) {
			assertValidContract<CoverageSummaryDTO>(data, summarySchema, 'CoverageSummaryDTO');
			return data;
		}
		assertValidContract<LegacyCoverageSummary>(
			data,
			coverageSchema.$defs.legacySummary,
			'Legacy coverage summary'
		);
		const format = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
		const stations = data.infrastructureStations;
		return {
			province: data.province,
			coverageArea: `${format.format(data.districtTypes.regencies)} kabupaten dan ${format.format(data.districtTypes.cities)} kota`,
			areaKm2: format.format(data.areaKm2),
			infrastructure: stations
				? `${format.format(stations.fixedStations)} stasiun tetap, ${format.format(stations.transportableStations)} transportable, ${format.format(stations.mobileDfStations)} mobile DF`
				: 'Data infrastruktur belum tersedia.',
			statistics: [
				{
					value: format.format(data.totalDistricts),
					label: 'Kabupaten/kota',
					description: 'Wilayah kerja'
				},
				{
					value: `${format.format(data.monitoringCoveragePercent)}%`,
					label: 'Cakupan monitoring',
					description: 'Persentase cakupan wilayah monitoring'
				}
			]
		};
	}
}

interface LegacyCoverageSummary {
	readonly province: string;
	readonly areaKm2: number;
	readonly totalDistricts: number;
	readonly districtTypes: { readonly regencies: number; readonly cities: number };
	readonly monitoringCoveragePercent: number;
	readonly infrastructureStations?: {
		readonly fixedStations: number;
		readonly transportableStations: number;
		readonly mobileDfStations: number;
	};
}

type LegacySpectrumApplication = Omit<SpectrumApplicationDTO, 'imageUrl' | 'imageAlt'> & {
	readonly imageUrl?: string;
	readonly imageAlt?: string;
};
