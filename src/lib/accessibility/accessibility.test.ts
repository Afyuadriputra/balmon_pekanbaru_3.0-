import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
	TEXT_SIZE_OPTIONS,
	DEFAULT_TEXT_SIZE,
	isValidTextSizeLevel,
	getTextSizeOption,
	getNextTextSize,
	getPrevTextSize
} from './text-size';
import {
	AccessibilityPreferencesState,
	ACCESSIBILITY_STORAGE_KEY
} from './preferences.svelte';

describe('Text Size Scaling Domain Logic', () => {
	it('defines exactly 4 progressive scaling tiers', () => {
		expect(TEXT_SIZE_OPTIONS).toHaveLength(4);
		expect(TEXT_SIZE_OPTIONS.map((o) => o.level)).toEqual([
			'normal',
			'large',
			'extra-large',
			'max'
		]);
		expect(TEXT_SIZE_OPTIONS.map((o) => o.scale)).toEqual([1.0, 1.15, 1.3, 1.5]);
		expect(TEXT_SIZE_OPTIONS.map((o) => o.percentage)).toEqual([100, 115, 130, 150]);
	});

	it('defaults to normal (100%)', () => {
		expect(DEFAULT_TEXT_SIZE).toBe('normal');
		expect(getTextSizeOption(DEFAULT_TEXT_SIZE).scale).toBe(1.0);
	});

	it('validates text size level strings strictly', () => {
		expect(isValidTextSizeLevel('normal')).toBe(true);
		expect(isValidTextSizeLevel('large')).toBe(true);
		expect(isValidTextSizeLevel('extra-large')).toBe(true);
		expect(isValidTextSizeLevel('max')).toBe(true);
		expect(isValidTextSizeLevel('huge')).toBe(false);
		expect(isValidTextSizeLevel(100)).toBe(false);
		expect(isValidTextSizeLevel(null)).toBe(false);
		expect(isValidTextSizeLevel(undefined)).toBe(false);
	});

	it('safely handles unknown levels with fallback to normal', () => {
		expect(getTextSizeOption('invalid').level).toBe('normal');
		expect(getTextSizeOption(null).level).toBe('normal');
	});

	it('steps up cleanly and stops at max (150%)', () => {
		expect(getNextTextSize('normal')).toBe('large');
		expect(getNextTextSize('large')).toBe('extra-large');
		expect(getNextTextSize('extra-large')).toBe('max');
		expect(getNextTextSize('max')).toBe('max'); // boundary clamp
	});

	it('steps down cleanly and stops at normal (100%)', () => {
		expect(getPrevTextSize('max')).toBe('extra-large');
		expect(getPrevTextSize('extra-large')).toBe('large');
		expect(getPrevTextSize('large')).toBe('normal');
		expect(getPrevTextSize('normal')).toBe('normal'); // boundary clamp
	});
});

describe('Accessibility Preferences State & Lifecycle', () => {
	let state: AccessibilityPreferencesState;
	let mockStorage: Record<string, string>;

	beforeEach(() => {
		mockStorage = {};
		const storage = {
			getItem: vi.fn((key: string) => mockStorage[key] ?? null),
			setItem: vi.fn((key: string, val: string) => {
				mockStorage[key] = val;
			}),
			removeItem: vi.fn((key: string) => {
				delete mockStorage[key];
			}),
			clear: vi.fn(() => {
				mockStorage = {};
			})
		};

		vi.stubGlobal('localStorage', storage);
		vi.stubGlobal('window', {
			localStorage: storage
		});

		// Mock documentElement
		const styleMap: Record<string, string> = {};
		const attrMap: Record<string, string> = {};
		const classList = new Set<string>();

		vi.stubGlobal('document', {
			documentElement: {
				style: {
					setProperty: vi.fn((k: string, v: string) => {
						styleMap[k] = v;
					}),
					getPropertyValue: vi.fn((k: string) => styleMap[k] ?? '')
				},
				setAttribute: vi.fn((k: string, v: string) => {
					attrMap[k] = v;
				}),
				removeAttribute: vi.fn((k: string) => {
					delete attrMap[k];
				}),
				getAttribute: vi.fn((k: string) => attrMap[k] ?? null),
				classList: {
					add: vi.fn((c: string) => classList.add(c)),
					remove: vi.fn((c: string) => classList.delete(c)),
					contains: vi.fn((c: string) => classList.has(c))
				}
			}
		});

		state = new AccessibilityPreferencesState();
	});

	it('initializes with default values when storage is empty', () => {
		state.init();
		expect(state.textSize).toBe('normal');
		expect(state.scale).toBe(1.0);
		expect(state.highContrast).toBe(false);
		expect(state.panelOpen).toBe(false);
		expect(state.isDefault).toBe(true);
	});

	it('persists changes to localStorage and synchronizes DOM attributes', () => {
		state.init();
		state.increaseTextSize(); // -> large (1.15)

		expect(state.textSize).toBe('large');
		expect(state.scale).toBe(1.15);
		expect(state.percentage).toBe(115);
		expect(document.documentElement.style.setProperty).toHaveBeenCalledWith(
			'--reading-scale',
			'1.15'
		);
		expect(document.documentElement.setAttribute).toHaveBeenCalledWith('data-text-size', 'large');

		const stored = JSON.parse(mockStorage[ACCESSIBILITY_STORAGE_KEY]);
		expect(stored.textSize).toBe('large');
		expect(stored.highContrast).toBe(false);
	});

	it('toggles high contrast and updates class and attribute', () => {
		state.init();
		state.toggleHighContrast();

		expect(state.highContrast).toBe(true);
		expect(document.documentElement.setAttribute).toHaveBeenCalledWith('data-high-contrast', 'true');
		expect(document.documentElement.classList.add).toHaveBeenCalledWith('high-contrast');

		state.toggleHighContrast();
		expect(state.highContrast).toBe(false);
		expect(document.documentElement.removeAttribute).toHaveBeenCalledWith('data-high-contrast');
		expect(document.documentElement.classList.remove).toHaveBeenCalledWith('high-contrast');
	});

	it('resets all preferences to default values', () => {
		state.init();
		state.setTextSize('max');
		state.setHighContrast(true);
		expect(state.isDefault).toBe(false);

		state.reset();

		expect(state.textSize).toBe('normal');
		expect(state.scale).toBe(1.0);
		expect(state.highContrast).toBe(false);
		expect(state.isDefault).toBe(true);
		expect(document.documentElement.style.setProperty).toHaveBeenCalledWith(
			'--reading-scale',
			'1'
		);
	});

	it('handles invalid stored values gracefully (Postel Law)', () => {
		mockStorage[ACCESSIBILITY_STORAGE_KEY] = JSON.stringify({
			textSize: 'unknown_corrupted_value',
			highContrast: 'not-a-boolean'
		});

		state.init();
		expect(state.textSize).toBe('normal');
		expect(state.highContrast).toBe(false);
	});

	it('handles storage errors without crashing', () => {
		vi.stubGlobal('localStorage', {
			getItem: vi.fn(() => {
				throw new Error('SecurityError: LocalStorage disabled');
			}),
			setItem: vi.fn(() => {
				throw new Error('QuotaExceededError');
			})
		});

		expect(() => state.init()).not.toThrow();
		expect(() => state.increaseTextSize()).not.toThrow();
	});

	it('controls panel visibility', () => {
		expect(state.panelOpen).toBe(false);
		state.openPanel();
		expect(state.panelOpen).toBe(true);
		state.closePanel();
		expect(state.panelOpen).toBe(false);
		state.togglePanel();
		expect(state.panelOpen).toBe(true);
	});
});

