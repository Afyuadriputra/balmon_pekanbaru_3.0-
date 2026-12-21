import { ContractViolationError, InvalidConfigurationError } from '$lib/api/errors';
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

const SAFE_HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const numberFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });

function assertSafeHexColor(color: string, label: string): string {
	const trimmed = color.trim();
	if (!SAFE_HEX_COLOR_PATTERN.test(trimmed)) {
		throw new ContractViolationError(
			`Invalid color value for distribution item '${label}'. Expected hex color format.`,
			[`color must match ${SAFE_HEX_COLOR_PATTERN.source}`]
		);
	}
	return trimmed;
}

function formatPercent(value: number): string {
	const clamped = Math.min(100, Math.max(0, value));
	// Hindari notasi ilmiah (mis. 1e-7%) agar tetap lolos pattern CSS gradient.
	return `${Number(clamped.toFixed(4))}%`;
}

export class ApiPerformanceRepository implements PerformanceReader {
	constructor(private readonly client: ApiClient) {}

	private async getResponse(year: number): Promise<PerformanceResponse> {
		if (!Number.isInteger(year) || year < 1900 || year > 2100) {
			throw new InvalidConfigurationError(`Invalid performance year parameter: '${year}'.`);
		}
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
		const sum = items.reduce(
			(value, item) => value + (Number.isFinite(item.count) && item.count > 0 ? item.count : 0),
			0
		);

		let offset = 0;
		const sanitizedItems = items.map((item) => ({
			...item,
			color: assertSafeHexColor(item.color, item.label)
		}));

		const stops = sanitizedItems.map((item) => {
			const start = offset;
			const safeCount = Number.isFinite(item.count) && item.count > 0 ? item.count : 0;
			offset += sum === 0 ? 0 : (safeCount / sum) * 100;
			return `${item.color} ${formatPercent(start)} ${formatPercent(offset)}`;
		});

		const mapped: PerformanceDistributionDTO = {
			eyebrow: 'Distribusi',
			title: 'Distribusi keluaran layanan',
			year: String(data.year),
			totalValue: numberFormat.format(total),
			totalLabel: 'Total keluaran',
			gradient: sum === 0 ? '#E7EFF3' : `conic-gradient(${stops.join(', ')})`,
			items: sanitizedItems
		};

		assertValidContract<PerformanceDistributionDTO>(
			mapped,
			schema.properties.distribution,
			'PerformanceDistributionDTO'
		);
		return mapped;
	}
}