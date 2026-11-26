import type { ImageMedia, LinkSource } from '$lib/content/media';

export type DistrictCoverage = {
	name: string;
	type: 'Kabupaten' | 'Kota';
	areaKm2: number;
	population: number;
	totalIsr: number;
	monitoredIsr: number;
};

export type SpectrumApplication = {
	id: string;
	label: string;
	serviceCategory: string;
	frequencyBand: string;
	userSector: string;
	criticality: 'Tinggi' | 'Kritis' | 'Standar';
	description: string;
	image: ImageMedia;
};

export type CoverageData = {
	dataSource: {
		documentName: string;
		publisher: string;
		url: string;
		year: number;
	};
	workRegion: {
		eyebrow: string;
		heading: {
			first: string;
			second: string;
		};
		description: string;
		borderlandNotice: string;
		action: {
			label: string;
			target: LinkSource;
		};
		map: {
			image: ImageMedia;
			ratio: string;
			aspectDecimal: string;
			dimensions: {
				width: number;
				height: number;
			};
			regionLabel: string;
		};
		statistics: readonly {
			value: string;
			label: string;
			description: string;
		}[];
		districts: readonly DistrictCoverage[];
	};
	spectrumContext: {
		eyebrow: string;
		title: string;
		summary: string;
		target: LinkSource;
		ratio: string;
		items: readonly SpectrumApplication[];
	};
};
