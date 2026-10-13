import type {
	PerformanceMetricsDTO,
	PerformanceDistributionDTO
} from '$lib/contracts';
import type { LinkSource } from '$lib/content/media';

export type PerformanceMetricIcon =
	| 'radio-tower'
	| 'bar-chart-3'
	| 'triangle-alert'
	| 'file-check-2';

export type PublicInfoItemIcon =
	| 'file-check-2'
	| 'file-text'
	| 'landmark'
	| 'scroll-text';

export function mapPerformanceToLegacy(params: {
	metricsDto: PerformanceMetricsDTO;
	distributionDto: PerformanceDistributionDTO;
	lakipTarget: LinkSource;
	ppidTarget: LinkSource;
}) {
	const { metricsDto, distributionDto, lakipTarget, ppidTarget } = params;

	const defaultIcons: PerformanceMetricIcon[] = [
		'radio-tower',
		'bar-chart-3',
		'triangle-alert',
		'file-check-2'
	];

	const mappedMetrics = metricsDto.metrics.slice(0, 4).map((m, index) => {
		const icon = (
			m.icon &&
			['radio-tower', 'bar-chart-3', 'triangle-alert', 'file-check-2'].includes(m.icon)
				? m.icon
				: defaultIcons[index] ?? 'bar-chart-3'
		) as PerformanceMetricIcon;

		return {
			value: m.value,
			label: m.label,
			icon
		};
	});

	const publicInfoItems: readonly {
		label: string;
		description: string;
		target: LinkSource;
		icon: PublicInfoItemIcon;
	}[] = [
		{
			label: 'PPID Komdigi',
			description: 'Permohonan informasi publik',
			target: ppidTarget,
			icon: 'landmark'
		},
		{
			label: 'Regulasi SFR',
			description: 'Permenkominfo 1/2022 & Perdirjen 3/2025',
			target: { type: 'internal', href: '/informasi-publik?kategori=regulasi' } as LinkSource,
			icon: 'scroll-text'
		},
		{
			label: 'Standar Layanan',
			description: 'Informasi standar pelayanan dan prosedur resmi',
			target: { type: 'internal', href: '/informasi-publik?kategori=layanan' } as LinkSource,
			icon: 'file-check-2'
		},
		{
			label: 'LAKIP 2025',
			description: 'Laporan Kinerja Resmi Balmon',
			target: lakipTarget,
			icon: 'file-text'
		}
	];

	return {
		statistics: {
			eyebrow: metricsDto.eyebrow,
			title: metricsDto.title,
			description: metricsDto.description,
			action: { label: 'Unduh LAKIP 2025 Lengkap', target: lakipTarget },
			metricMetaLabel: 'LAKIP 2025',
			metrics: mappedMetrics,
			chart: {
				eyebrow: metricsDto.chart.eyebrow,
				title: metricsDto.chart.title,
				year: metricsDto.chart.year,
				months: [...metricsDto.chart.months],
				placeholder: metricsDto.chart.averageAvailability,
				areaPath: metricsDto.chart.areaPath,
				linePath: metricsDto.chart.linePath
			},
			distribution: {
				eyebrow: distributionDto.eyebrow,
				title: distributionDto.title,
				year: distributionDto.year,
				totalValue: distributionDto.totalValue,
				totalLabel: distributionDto.totalLabel,
				gradient: distributionDto.gradient,
				items: distributionDto.items.map((item) => ({
					label: item.label,
					color: item.color
				}))
			}
		},
		publicInformation: {
			eyebrow: 'Keterbukaan Informasi',
			description: 'Akses regulasi, standar pelayanan, dan dokumen akuntabilitas resmi.',
			items: publicInfoItems,
			surveyReport: null
		}
	};
}
