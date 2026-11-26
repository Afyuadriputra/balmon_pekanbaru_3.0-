/**
 * Accessible Text Size Scaling System for Balmon Pekanbaru
 * Implements 4-tier user-controlled typography scaling:
 * - normal: 100% (1.0)
 * - large: 115% (1.15)
 * - extra-large: 130% (1.30)
 * - max: 150% (1.50)
 *
 * Adheres strictly to SOLID principles: pure domain logic with zero DOM or storage coupling.
 */

export type TextSizeLevel = 'normal' | 'large' | 'extra-large' | 'max';

export interface TextSizeOption {
	readonly level: TextSizeLevel;
	readonly scale: number;
	readonly percentage: number;
	readonly label: string;
	readonly description: string;
}

export const TEXT_SIZE_OPTIONS: readonly TextSizeOption[] = [
	{
		level: 'normal',
		scale: 1.0,
		percentage: 100,
		label: 'Normal',
		description: 'Ukuran font standar default (100%)'
	},
	{
		level: 'large',
		scale: 1.15,
		percentage: 115,
		label: 'Besar',
		description: 'Ukuran font diperbesar 15% (115%) untuk keterbacaan nyaman'
	},
	{
		level: 'extra-large',
		scale: 1.3,
		percentage: 130,
		label: 'Sangat Besar',
		description:
			'Ukuran font diperbesar 30% (130%) untuk pengguna dengan gangguan penglihatan ringan'
	},
	{
		level: 'max',
		scale: 1.5,
		percentage: 150,
		label: 'Ekstra Besar',
		description: 'Ukuran font maksimum built-in diperbesar 50% (150%)'
	}
] as const;

export const DEFAULT_TEXT_SIZE: TextSizeLevel = 'normal';

const LEVEL_ORDER: readonly TextSizeLevel[] = ['normal', 'large', 'extra-large', 'max'] as const;

export function isValidTextSizeLevel(value: unknown): value is TextSizeLevel {
	return typeof value === 'string' && LEVEL_ORDER.includes(value as TextSizeLevel);
}

export function getTextSizeOption(level: unknown): TextSizeOption {
	if (isValidTextSizeLevel(level)) {
		const found = TEXT_SIZE_OPTIONS.find((opt) => opt.level === level);
		if (found) return found;
	}
	return TEXT_SIZE_OPTIONS[0]; // fallback to 'normal'
}

export function getNextTextSize(current: TextSizeLevel): TextSizeLevel {
	const currentIndex = LEVEL_ORDER.indexOf(current);
	if (currentIndex === -1 || currentIndex >= LEVEL_ORDER.length - 1) {
		return current; // already at max or invalid
	}
	return LEVEL_ORDER[currentIndex + 1];
}

export function getPrevTextSize(current: TextSizeLevel): TextSizeLevel {
	const currentIndex = LEVEL_ORDER.indexOf(current);
	if (currentIndex <= 0) {
		return current; // already at normal or invalid
	}
	return LEVEL_ORDER[currentIndex - 1];
}
