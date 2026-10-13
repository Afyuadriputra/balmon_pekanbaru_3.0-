/**
 * Coverage Domain DTO Contracts
 */

export interface DistrictCoverageDTO {
	readonly name: string;
	readonly type: 'Kabupaten' | 'Kota';
	readonly areaKm2: number;
	readonly population: number;
	readonly totalIsr: number;
	readonly monitoredIsr: number;
}

export interface SpectrumApplicationDTO {
	readonly id: string;
	readonly label: string;
	readonly serviceCategory: string;
	readonly frequencyBand: string;
	readonly userSector: string;
	readonly criticality: 'Tinggi' | 'Kritis' | 'Standar';
	readonly description: string;
	readonly imageUrl: string;
	readonly imageAlt: string;
}

export interface CoverageSummaryDTO {
	readonly province: string;
	readonly coverageArea: string;
	readonly areaKm2: string;
	readonly infrastructure: string;
	readonly statistics: readonly {
		readonly value: string;
		readonly label: string;
		readonly description: string;
	}[];
}
