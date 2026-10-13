import type {
	DistrictCoverageDTO,
	SpectrumApplicationDTO,
	CoverageSummaryDTO
} from '$lib/contracts';
import type { LinkSource } from '$lib/content/media';
import type {
	DistrictCoverage,
	SpectrumApplication,
	CoverageData
} from '../../routes/(beranda)/data/04-coverage';
import { getLocalAsset } from './asset-registry';

const internal = (href: string): LinkSource => ({ type: 'internal', href });

export function mapDistrictCoverageToLegacy(dto: DistrictCoverageDTO): DistrictCoverage {
	return {
		name: dto.name,
		type: dto.type,
		areaKm2: dto.areaKm2,
		population: dto.population,
		totalIsr: dto.totalIsr,
		monitoredIsr: dto.monitoredIsr
	};
}

export function mapSpectrumApplicationToLegacy(
	dto: SpectrumApplicationDTO
): SpectrumApplication {
	return {
		id: dto.id,
		label: dto.label,
		serviceCategory: dto.serviceCategory,
		frequencyBand: dto.frequencyBand,
		userSector: dto.userSector,
		criticality: dto.criticality,
		description: dto.description,
		image: {
			source: { type: 'url', src: dto.imageUrl },
			alt: dto.imageAlt
		}
	};
}

export function mapCoverageToLegacy(params: {
	summary: CoverageSummaryDTO;
	districts: readonly DistrictCoverageDTO[];
	spectrumApplications: readonly SpectrumApplicationDTO[];
	dataSource: {
		documentName: string;
		publisher: string;
		url: string;
		year: number;
	};
}): CoverageData {
	const mapImageSrc = getLocalAsset('coverage-map-riau');

	return {
		dataSource: params.dataSource,
		workRegion: {
			eyebrow: 'Wilayah Kerja Operasional',
			heading: {
				first: 'Provinsi Riau',
				second: 'dan Perbatasan Negara.'
			},
			description:
				'Pengawasan dan pengendalian penggunaan spektrum frekuensi radio di 12 Kabupaten/Kota Provinsi Riau, mengamankan jalur pelayaran internasional Selat Malaka, serta menjaga kedaulatan frekuensi perbatasan Indonesia–Malaysia.',
			borderlandNotice:
				'Wilayah perbatasan prioritas: Dumai, Bengkalis, dan Rokan Hilir berhadapan langsung dengan negara tetangga.',
			action: {
				label: 'Eksplorasi Wilayah Pengawasan',
				target: internal('/#work-region')
			},
			map: {
				image: {
					source: { type: 'file', src: mapImageSrc },
					alt: 'Peta infografis wilayah kerja pengawasan Balmon Pekanbaru di Provinsi Riau'
				},
				ratio: '12:5',
				aspectDecimal: '2.4:1',
				dimensions: {
					width: 1942,
					height: 809
				},
				regionLabel: 'Provinsi Riau (10 Kabupaten, 2 Kota)'
			},
			statistics: params.summary.statistics.map((s) => ({
				value: s.value,
				label: s.label,
				description: s.description
			})),
			districts: params.districts.map(mapDistrictCoverageToLegacy)
		},
		spectrumContext: {
			eyebrow: 'Pemanfaatan Spektrum Frekuensi',
			title: 'Frekuensi Radio dalam Kehidupan Publik',
			summary:
				'Spektrum frekuensi radio merupakan sumber daya alam terbatas yang menjadi urat nadi konektivitas seluler, penerbangan, kelautan, dan penyiaran di Provinsi Riau.',
			target: internal('/profil#tugas-fungsi'),
			ratio: '16 : 9',
			items: params.spectrumApplications.map(mapSpectrumApplicationToLegacy)
		}
	};
}
