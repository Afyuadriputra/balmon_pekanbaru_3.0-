/**
 * Performance Domain DTO Contracts
 */

export interface MetricItemDTO {
	readonly id: string;
	readonly value: string;
	readonly label: string;
	readonly caption?: string;
	readonly highlight?: boolean;
	readonly icon?: string;
}

export interface AvailabilitySlaDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly year: string;
	readonly months: readonly string[];
	readonly averageAvailability: string;
	readonly targetAvailability: string;
	readonly areaPath: string;
	readonly linePath: string;
}

export interface DistributionItemDTO {
	readonly label: string;
	readonly color: string;
	readonly count?: number;
}

export interface PerformanceDistributionDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly year: string;
	readonly totalValue: string;
	readonly totalLabel: string;
	readonly gradient: string;
	readonly items: readonly DistributionItemDTO[];
}

export interface PerformanceMetricsDTO {
	readonly year: number;
	readonly eyebrow: string;
	readonly title: {
		readonly first: string;
		readonly second: string;
	};
	readonly description: string;
	readonly metrics: readonly MetricItemDTO[];
	readonly chart: AvailabilitySlaDTO;
	readonly documentId: string;
}
