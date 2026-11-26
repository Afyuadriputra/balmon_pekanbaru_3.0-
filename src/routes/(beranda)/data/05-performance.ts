import type { mapPerformanceToLegacy } from '$lib/mappers/performance.mapper';

export type PerformanceData = ReturnType<typeof mapPerformanceToLegacy>;
