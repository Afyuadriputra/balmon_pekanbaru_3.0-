import type { LinkSource } from '$lib/content/media';
import { staticPerformanceRepository } from '$lib/repositories/static/performance.repository';
import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';
import { mapPerformanceToLegacy } from '$lib/mappers/performance.mapper';

// 01. DOCUMENT REFERENCES
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });

const lakip = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');
const ppid = staticPublicInformationRepository.getPpidInfoSync();

const lakipTarget = lakip
	? external(lakip.source.url)
	: internal('/informasi-publik?kategori=laporan');

const ppidTarget = external(ppid.source.url);

// 02. PERFORMANCE DATA — mapped from canonical modular JSON
export const performance = mapPerformanceToLegacy({
	metricsDto: staticPerformanceRepository.getMetricsSync(2025),
	distributionDto: staticPerformanceRepository.getDistributionSync(2025),
	lakipTarget,
	ppidTarget
});

export type PerformanceData = typeof performance;
