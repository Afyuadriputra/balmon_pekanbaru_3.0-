import type { PerformanceMetricsDTO, PerformanceDistributionDTO } from '$lib/contracts';
import type { PerformanceReader } from '../interfaces';
import { ApiClient } from '$lib/api/client';
import { assertValidContract } from '$lib/contracts/validator';
import schema from '$lib/contracts/schemas/performance.schema.json';

interface LegacyPerformanceResponse {
	readonly year: number;
	readonly metrics: PerformanceMetricsDTO['metrics'];
	readonly slaAvailabilityPercent: number;
	readonly slaTargetPercent?: number;
	readonly distribution: {
		readonly total: number;
		readonly items: readonly {
			readonly label: string;
			readonly count: number;
			readonly color: string;
		}[];
	};
}

type PerformanceResponse =
	| (PerformanceMetricsDTO & { readonly distribution?: PerformanceDistributionDTO })
	| LegacyPerformanceResponse;
const numberFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });

export class ApiPerformanceRepository implements PerformanceReader {
	constructor(private readonly client: ApiClient) {}

	private async getResponse(year: number): Promise<PerformanceResponse> {
		const data = await this.client.get<unknown>('/performance', { params: { year } });
		assertValidContract<PerformanceResponse>(data, schema.$defs.response, 'PerformanceResponse');
		return data;
	}

	async getMetrics(year = 2025): Promise<PerformanceMetricsDTO> {
		const data = await this.getResponse(year);
		if ('chart' in data) return data;
		// The legacy wire has annual values only: no invented monthly series or document reference.
		return {
			year: data.year,
			eyebrow: 'Kinerja',
			title: { first: 'Kinerja', second: String(data.year) },
			description: 'Data kinerja tahunan dari API.',
			metrics: data.metrics,
			documentId: '',
			chart: {
				eyebrow: 'Ketersediaan',
				title: 'Ketersediaan tahunan SMFR',
				year: String(data.year),
				months: [],
				averageAvailability: `${numberFormat.format(data.slaAvailabilityPercent)}%`,
				targetAvailability:
					data.slaTargetPercent === undefined
						? '—'
						: `${numberFormat.format(data.slaTargetPercent)}%`,
				areaPath: '',
				linePath: ''
			}
		};
	}

	async getDistribution(year = 2025): Promise<PerformanceDistributionDTO> {
		const data = await this.getResponse(year);
		if ('chart' in data) {
			assertValidContract<PerformanceDistributionDTO>(
				data.distribution,
				schema.properties.distribution,
				'PerformanceDistributionDTO'
			);
			return data.distribution;
		}
		const { total, items } = data.distribution;
		const sum = items.reduce((value, item) => value + item.count, 0);
		let offset = 0;
		const stops = items.map((item) => {
			const start = offset;
			offset += sum === 0 ? 0 : (item.count / sum) * 100;
			return `${item.color} ${start}% ${offset}%`;
		});
		return {
			eyebrow: 'Distribusi',
			title: 'Distribusi keluaran layanan',
			year: String(data.year),
			totalValue: numberFormat.format(total),
			totalLabel: 'Total keluaran',
			gradient: sum === 0 ? '#E7EFF3' : `conic-gradient(${stops.join(', ')})`,
			items
		};
	}
}
