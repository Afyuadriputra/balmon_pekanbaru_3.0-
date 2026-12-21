import { INSTITUTION_PROFILE_DEFAULTS } from '$lib/config/institution';
import type {
	InstitutionProfileDTO,
	LegalBasisCategoryDTO,
	LegalBasisDTO,
	OperationalFunctionDTO,
	OrganizationLeaderDTO,
	PublicDocumentDTO
} from '$lib/contracts';
import type {
	DataSource,
	InstitutionProfilePageView,
	LeaderCardView,
	LegalBasisGroupView,
	LegalBasisItemView,
	OperationalFunction,
	OrganizationLeader,
	ProfileData,
	PublicMetric
} from '$lib/types/institution';

interface LegalCategoryMeta {
	id: LegalBasisCategoryDTO;
	label: string;
	order: number;
}

interface OrganizationMetaInput {
	readonly title?: string;
	readonly description?: string;
}

interface CoverageSummaryInput {
	readonly province: string;
	readonly coverageArea: string;
	readonly areaKm2: string;
	readonly infrastructure: string;
}

interface PerformanceMetricItemInput {
	readonly label: string;
	readonly value: string;
	readonly caption?: string;
	readonly highlight?: boolean;
}

interface PerformanceMetricsInput {
	readonly year?: number;
	readonly documentId?: string;
	readonly metrics: readonly PerformanceMetricItemInput[];
}

const HONORIFIC_PREFIXES = new Set([
	'dr',
	'drs',
	'dra',
	'ir',
	'prof',
	'h',
	'hj',
	'kh',
	'r',
	'rr',
	'ust',
	'plt',
	'plh',
	'pj'
]);

const VACANT_NAME_PATTERN = /^[-–—\s]*$/;

const LEGAL_CATEGORY_META: Record<LegalBasisCategoryDTO, LegalCategoryMeta> = {
	uu: { id: 'uu', label: 'Undang-Undang & Perppu', order: 1 },
	pp_perpres: { id: 'pp_perpres', label: 'Peraturan Pemerintah & Presiden', order: 2 },
	permen: { id: 'permen', label: 'Peraturan & Keputusan Menteri', order: 3 },
	perdirjen: { id: 'perdirjen', label: 'Peraturan & Keputusan Dirjen', order: 4 },
	lainnya: { id: 'lainnya', label: 'Regulasi Operasional Lainnya', order: 5 }
};

// Fallback hanya dipakai bila API belum mengirim field `category`.
// Urutan penting: Perppu diperiksa lebih dulu sebelum "Peraturan Pemerintah".
const LEGAL_CATEGORY_FALLBACK_RULES: readonly {
	id: LegalBasisCategoryDTO;
	pattern: RegExp;
}[] = [
	{
		id: 'uu',
		pattern: /Perppu|Pengganti Undang-Undang|\bUU\b|Undang-Undang/i
	},
	{
		id: 'pp_perpres',
		pattern: /\bPP\b|Peraturan Pemerintah|\bPerpres\b|Peraturan Presiden/i
	},
	{
		id: 'permen',
		pattern: /Permen|Kepmen|Peraturan Menteri|Keputusan Menteri/i
	},
	{
		id: 'perdirjen',
		pattern: /Perdirjen|Kepdirjen|Peraturan Direktur Jenderal|Keputusan Direktur Jenderal/i
	}
];

function hasControlChar(value: string): boolean {
	for (let i = 0; i < value.length; i += 1) {
		const code = value.charCodeAt(i);
		if (code <= 0x1f || code === 0x7f) return true;
	}
	return false;
}

function isVacantLeaderName(name: string): boolean {
	return VACANT_NAME_PATTERN.test(name);
}

function parseYear(raw?: string): number | null {
	if (!raw) return null;
	const parsed = Number.parseInt(raw, 10);
	return Number.isFinite(parsed) ? parsed : null;
}

function resolveSafeUrl(raw?: string | null): string | null {
	if (!raw) return null;
	const trimmed = raw.trim();
	if (!trimmed || hasControlChar(trimmed)) return null;
	if (/^https?:\/\/\S+$/i.test(trimmed)) return trimmed;
	// Tolak path sumber Vite (/src/...) agar tidak lolos menjadi URL 404 di build produksi.
	if (/^\/src(?:\/|$)/i.test(trimmed)) return null;
	if (/^\/(?![/\\])[^\s\\]*$/.test(trimmed)) return trimmed;
	return null;
}

function resolveFirstSafeUrl(...candidates: Array<string | null | undefined>): string | null {
	for (const candidate of candidates) {
		const safe = resolveSafeUrl(candidate);
		if (safe) return safe;
	}
	return null;
}

function normalizeText(value: string): string {
	return value.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function extractInitials(fullName: string): string {
	const baseName = fullName.split(',')[0] ?? fullName;
	if (isVacantLeaderName(baseName)) return '-';

	const rawTokens = baseName
		.replace(/[^\p{L}\s.]/gu, ' ')
		.split(/\s+/)
		.filter(Boolean);

	let start = 0;
	while (start < rawTokens.length - 1) {
		const normalized = rawTokens[start].replace(/\./g, '').toLowerCase();
		if (HONORIFIC_PREFIXES.has(normalized)) {
			start += 1;
		} else {
			break;
		}
	}

	const cleaned = rawTokens
		.slice(start)
		.map((token) => token.replace(/\./g, ''))
		.filter(Boolean);

	const fullWords = cleaned.filter((word) => word.length > 1);
	const words = fullWords.length >= 2 ? fullWords : cleaned;

	if (words.length === 0) return '-';
	if (words.length === 1) return words[0][0].toUpperCase();
	return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function resolveLegalCategory(basis: LegalBasisDTO): LegalCategoryMeta {
	if (basis.category) {
		return LEGAL_CATEGORY_META[basis.category];
	}
	const matched = LEGAL_CATEGORY_FALLBACK_RULES.find((rule) => rule.pattern.test(basis.title));
	return matched ? LEGAL_CATEGORY_META[matched.id] : LEGAL_CATEGORY_META.lainnya;
}

function buildRegulationUrlLookup(regulationDocs: readonly PublicDocumentDTO[]) {
	const byId = new Map<string, string>();
	const byNumber = new Map<string, string>();
	const byTitle = new Map<string, string>();

	for (const doc of regulationDocs) {
		const url = resolveFirstSafeUrl(doc.fileUrl, doc.source?.url);
		if (!url) continue;

		if (doc.id && !byId.has(doc.id)) {
			byId.set(doc.id, url);
		}
		if (doc.number) {
			const normalizedNumber = normalizeText(doc.number);
			if (normalizedNumber && !byNumber.has(normalizedNumber)) {
				byNumber.set(normalizedNumber, url);
			}
		}
		const normalizedTitle = normalizeText(doc.title);
		if (normalizedTitle && !byTitle.has(normalizedTitle)) {
			byTitle.set(normalizedTitle, url);
		}
	}

	return (basis: LegalBasisDTO): string | null => {
		if (basis.documentId) {
			const urlById = byId.get(basis.documentId);
			if (urlById) return urlById;
		}
		if (basis.number) {
			const urlByNumber = byNumber.get(normalizeText(basis.number));
			if (urlByNumber) return urlByNumber;
		}
		return byTitle.get(normalizeText(basis.title)) ?? null;
	};
}

function groupLegalBases(
	legalBases: readonly LegalBasisDTO[],
	regulationDocs: readonly PublicDocumentDTO[]
): LegalBasisGroupView[] {
	const resolveDocUrl = buildRegulationUrlLookup(regulationDocs);
	const grouped = new Map<
		LegalBasisCategoryDTO,
		{ meta: LegalCategoryMeta; items: LegalBasisItemView[] }
	>();

	for (const basis of legalBases) {
		const meta = resolveLegalCategory(basis);
		const entry = grouped.get(meta.id) ?? { meta, items: [] };
		entry.items.push({
			id: basis.id,
			title: basis.title,
			number: basis.number ?? null,
			year: basis.year ?? null,
			documentUrl: resolveDocUrl(basis)
		});
		grouped.set(meta.id, entry);
	}

	return Array.from(grouped.values())
		.sort((a, b) => a.meta.order - b.meta.order)
		.map(({ meta, items }) => ({
			id: meta.id,
			label: meta.label,
			items: items.sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
		}));
}

function pickLakipDocument(
	documents: readonly PublicDocumentDTO[],
	preferredDocId: string | null
): PublicDocumentDTO | null {
	const reports = documents.filter((doc) => doc.category === 'laporan');
	if (reports.length === 0) return null;

	if (preferredDocId) {
		const exact = reports.find((doc) => doc.id === preferredDocId);
		if (exact) return exact;
	}

	const lakipCandidates = reports
		.filter((doc) => /lakip/i.test(doc.id) || /lakip/i.test(doc.title))
		.sort((a, b) => (parseYear(b.year) ?? 0) - (parseYear(a.year) ?? 0));

	return lakipCandidates[0] ?? null;
}

function buildFunctionsBasisNote(legalBases: readonly LegalBasisDTO[]): string {
	const explicitBases = legalBases.filter((basis) => basis.isOperationalBasis === true);
	const candidates =
		explicitBases.length > 0
			? explicitBases
			: legalBases.filter((basis) => resolveLegalCategory(basis).id === 'permen');

	const numbers = candidates
		.map((basis) => basis.number?.trim())
		.filter((num): num is string => Boolean(num));

	return numbers.length > 0
		? `Berdasarkan ${numbers.join(' jo. ')}`
		: INSTITUTION_PROFILE_DEFAULTS.functionsBasisFallback;
}

export function mapOperationalFunctionToLegacy(dto: OperationalFunctionDTO): OperationalFunction {
	return {
		code: dto.code,
		title: dto.title,
		description: dto.description
	};
}

export function mapOrganizationLeaderToLegacy(dto: OrganizationLeaderDTO): OrganizationLeader {
	return {
		id: dto.id,
		name: dto.name,
		role: dto.role,
		grade: dto.grade,
		isLead: dto.isLead,
		photoUrl: dto.photoUrl,
		photoAlt: dto.photoAlt
	};
}

export function mapLeaderDirectory(leaders: readonly OrganizationLeaderDTO[]): LeaderCardView[] {
	if (leaders.length === 0) return [];

	const leadIndex = leaders.findIndex((leader) => leader.isLead === true);
	const resolvedLeadIndex = leadIndex >= 0 ? leadIndex : 0;
	const ordered =
		resolvedLeadIndex > 0
			? [
					leaders[resolvedLeadIndex],
					...leaders.slice(0, resolvedLeadIndex),
					...leaders.slice(resolvedLeadIndex + 1)
				]
			: leaders;

	const seenIds = new Set<string>();

	return ordered.map((leader, idx) => {
		const indexLabel = String(idx + 1).padStart(2, '0');
		const fallbackSlug = normalizeText(`${leader.role}-${leader.name}`).slice(0, 48) || 'pimpinan';
		const baseId = leader.id?.trim() || `${indexLabel}-${fallbackSlug}`;
		const id = seenIds.has(baseId) ? `${indexLabel}-${baseId}` : baseId;
		seenIds.add(id);

		const isVacant = isVacantLeaderName(leader.name);
		const safePhotoUrl = isVacant ? null : resolveSafeUrl(leader.photoUrl);

		return {
			id,
			indexLabel,
			name: leader.name,
			role: leader.role,
			grade: leader.grade,
			initials: extractInitials(leader.name),
			isLead: idx === 0,
			photoUrl: safePhotoUrl,
			photoAlt: isVacant
				? `Posisi ${leader.role} belum terisi`
				: leader.photoAlt?.trim() || `Foto resmi ${leader.name}, ${leader.role}`
		};
	});
}

export function mapInstitutionProfileToLegacy(params: {
	profile: InstitutionProfileDTO;
	functions: readonly OperationalFunctionDTO[];
	leaders: readonly OrganizationLeaderDTO[];
	legalBases: readonly LegalBasisDTO[];
	dataSource: DataSource;
	territory: {
		province: string;
		coverage: string;
		areaKm2: string;
		infrastructure: string;
	};
	metrics: readonly PublicMetric[];
	organizationMeta?: OrganizationMetaInput;
}): ProfileData {
	return {
		eyebrow: params.profile.eyebrow,
		name: params.profile.name,
		parentAgency: params.profile.parentAgency,
		about: params.profile.about,
		vision: params.profile.vision,
		missions: params.profile.missions,
		dataSource: params.dataSource,
		territory: params.territory,
		metrics: params.metrics,
		functions: params.functions.map(mapOperationalFunctionToLegacy),
		legalBasis: params.legalBases.map((lb) => lb.title),
		organization: {
			title: params.organizationMeta?.title ?? INSTITUTION_PROFILE_DEFAULTS.organization.title,
			description:
				params.organizationMeta?.description ??
				INSTITUTION_PROFILE_DEFAULTS.organization.description,
			leaders: params.leaders.map(mapOrganizationLeaderToLegacy)
		}
	};
}

export function mapInstitutionProfilePageView(params: {
	profile: InstitutionProfileDTO;
	functions: readonly OperationalFunctionDTO[];
	leaders: readonly OrganizationLeaderDTO[];
	legalBases: readonly LegalBasisDTO[];
	documents: readonly PublicDocumentDTO[];
	coverageSummary: CoverageSummaryInput | null;
	performance: PerformanceMetricsInput | null;
	organizationMeta?: OrganizationMetaInput;
}): InstitutionProfilePageView {
	const preferredDocId =
		params.performance &&
		'documentId' in params.performance &&
		typeof params.performance.documentId === 'string'
			? params.performance.documentId
			: null;

	const lakipDoc = pickLakipDocument(params.documents, preferredDocId);
	const regulationDocs = params.documents.filter((doc) => doc.category === 'regulasi');

	const performanceYear = params.performance?.year ?? parseYear(lakipDoc?.year);
	const dataSourceUrl = resolveFirstSafeUrl(lakipDoc?.source?.url, lakipDoc?.fileUrl);

	const metrics: PublicMetric[] = (params.performance?.metrics ?? []).map((item) => ({
		label: item.label,
		value: item.value,
		caption: item.caption ?? '',
		highlight: Boolean(item.highlight)
	}));

	const territory = {
		province: params.coverageSummary?.province ?? '',
		coverage: params.coverageSummary?.coverageArea ?? '',
		areaKm2: params.coverageSummary?.areaKm2 ?? '',
		infrastructure: params.coverageSummary?.infrastructure ?? ''
	};

	const defaults = INSTITUTION_PROFILE_DEFAULTS.dataSource;

	return {
		profile: mapInstitutionProfileToLegacy({
			profile: params.profile,
			functions: params.functions,
			leaders: params.leaders,
			legalBases: params.legalBases,
			dataSource: {
				title: defaults.title,
				documentName: lakipDoc?.title ?? defaults.documentName,
				url: dataSourceUrl ?? '',
				year: performanceYear ?? defaults.fallbackYear,
				publisher: lakipDoc?.source?.publisher ?? defaults.publisher
			},
			territory,
			metrics,
			organizationMeta: params.organizationMeta
		}),
		leaderDirectory: mapLeaderDirectory(params.leaders),
		hasTerritoryData: Boolean(
			territory.coverage.trim() || territory.areaKm2.trim() || territory.infrastructure.trim()
		),
		performanceYear,
		dataSourceUrl,
		dataSourceLabel: lakipDoc?.source?.label ?? defaults.label,
		functionsBasisNote: buildFunctionsBasisNote(params.legalBases),
		legalBasisGroups: groupLegalBases(params.legalBases, regulationDocs)
	};
}