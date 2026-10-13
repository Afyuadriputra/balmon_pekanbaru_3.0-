import type { ImageMedia, LinkSource } from '$lib/content/media';
import { staticCoverageRepository } from '$lib/repositories/static/coverage.repository';
import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';
import { mapCoverageToLegacy } from '$lib/mappers/coverage.mapper';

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

const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');

export const coverage: CoverageData = mapCoverageToLegacy({
	summary: staticCoverageRepository.getSummarySync(),
	districts: staticCoverageRepository.getDistrictsSync(),
	spectrumApplications: staticCoverageRepository.getSpectrumApplicationsSync(),
	dataSource: {
		documentName:
			lakipDoc?.title ??
			'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',
		publisher:
			lakipDoc?.source.publisher ??
			'Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital RI',
		url:
			lakipDoc?.source.url ??
			'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
		year: 2025
	}
});
