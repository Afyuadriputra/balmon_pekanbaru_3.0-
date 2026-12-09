/**
 * Reactive Accessibility Preferences State for Balmon Pekanbaru
 * Manages user reading preferences:
 * - Text Size Scaling (100% to 150%)
 * - High Contrast Mode (WCAG 2.2 AA / AAA compliant)
 * - Single Shared Panel State across Desktop & Mobile triggers
 *
 * Implements Svelte 5 Runes ($state, $derived) and SSR-safe persistence.
 */

import { getContext, setContext } from 'svelte';
import {
	type TextSizeLevel,
	type TextSizeOption,
	DEFAULT_TEXT_SIZE,
	getTextSizeOption,
	getNextTextSize,
	getPrevTextSize,
	isValidTextSizeLevel
} from './text-size';

export const ACCESSIBILITY_STORAGE_KEY = 'balmon:accessibility:v1';
export const ACCESSIBILITY_CONTEXT_KEY = Symbol('balmon:accessibility:preferences');

export interface StoredPreferences {
	readonly textSize: TextSizeLevel;
	readonly highContrast: boolean;
}

export class AccessibilityPreferencesState {
	#textSize = $state<TextSizeLevel>(DEFAULT_TEXT_SIZE);
	#highContrast = $state<boolean>(false);
	#panelOpen = $state<boolean>(false);
	#initialized = false;

	constructor() {
		// Constructor remains SSR-safe: does not access localStorage or DOM
	}

	get textSize(): TextSizeLevel {
		return this.#textSize;
	}

	get highContrast(): boolean {
		return this.#highContrast;
	}

	get panelOpen(): boolean {
		return this.#panelOpen;
	}

	set panelOpen(value: boolean) {
		this.#panelOpen = value;
	}

	get currentOption(): TextSizeOption {
		return getTextSizeOption(this.#textSize);
	}

	get scale(): number {
		return this.currentOption.scale;
	}

	get percentage(): number {
		return this.currentOption.percentage;
	}

	get canIncrease(): boolean {
		return this.#textSize !== 'max';
	}

	get canDecrease(): boolean {
		return this.#textSize !== 'normal';
	}

	get isDefault(): boolean {
		return this.#textSize === DEFAULT_TEXT_SIZE && !this.#highContrast;
	}

	/**
	 * Initializes preferences from localStorage and applies them to document.
	 * Must be called in onMount (browser-only).
	 */
	init(): void {
		if (this.#initialized || typeof window === 'undefined') return;
		this.#initialized = true;

		const stored = this.#loadFromStorage();
		if (stored) {
			this.#textSize = stored.textSize;
			this.#highContrast = stored.highContrast;
		}

		if (!this.isDefault) {
			this.#syncToDom();
		}
	}

	setTextSize(level: TextSizeLevel): void {
		if (this.#textSize === level || !isValidTextSizeLevel(level)) return;
		this.#textSize = level;
		this.#persist();
		this.#syncToDom();
	}

	increaseTextSize(): void {
		const next = getNextTextSize(this.#textSize);
		if (next !== this.#textSize) {
			this.setTextSize(next);
		}
	}

	decreaseTextSize(): void {
		const prev = getPrevTextSize(this.#textSize);
		if (prev !== this.#textSize) {
			this.setTextSize(prev);
		}
	}

	setHighContrast(enabled: boolean): void {
		if (this.#highContrast === enabled) return;
		this.#highContrast = Boolean(enabled);
		this.#persist();
		this.#syncToDom();
	}

	toggleHighContrast(): void {
		this.setHighContrast(!this.#highContrast);
	}

	reset(): void {
		this.#textSize = DEFAULT_TEXT_SIZE;
		this.#highContrast = false;
		this.#persist();
		this.#syncToDom();
	}

	openPanel(): void {
		this.#panelOpen = true;
	}

	closePanel(): void {
		this.#panelOpen = false;
	}

	togglePanel(): void {
		this.#panelOpen = !this.#panelOpen;
	}

	#loadFromStorage(): StoredPreferences | null {
		try {
			if (typeof window === 'undefined' || !window.localStorage) return null;
			const raw = localStorage.getItem(ACCESSIBILITY_STORAGE_KEY);
			if (!raw) return null;

			const parsed = JSON.parse(raw) as Record<string, unknown>;
			const textSize = isValidTextSizeLevel(parsed.textSize) ? parsed.textSize : DEFAULT_TEXT_SIZE;
			const highContrast = typeof parsed.highContrast === 'boolean' ? parsed.highContrast : false;

			return { textSize, highContrast };
		} catch {
			// LocalStorage inaccessible or corrupted: gracefully fallback
			return null;
		}
	}

	#persist(): void {
		try {
			if (typeof window === 'undefined' || !window.localStorage) return;
			const payload: StoredPreferences = {
				textSize: this.#textSize,
				highContrast: this.#highContrast
			};
			localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(payload));
		} catch {
			// Storage quota exceeded or disabled: fail silently without crashing UI
		}
	}

	#syncToDom(): void {
		if (typeof document === 'undefined') return;
		const root = document.documentElement;

		// Set typography CSS custom property & data attributes
		root.style.setProperty('--reading-scale', String(this.scale));
		root.setAttribute('data-text-size', this.#textSize);

		if (this.#highContrast) {
			root.setAttribute('data-high-contrast', 'true');
			root.classList.add('high-contrast');
		} else {
			root.removeAttribute('data-high-contrast');
			root.classList.remove('high-contrast');
		}
	}
}

// Global singleton instance for easy cross-component access
export const accessibilityPreferences = new AccessibilityPreferencesState();

export function setAccessibilityContext(
	state: AccessibilityPreferencesState = accessibilityPreferences
): AccessibilityPreferencesState {
	setContext(ACCESSIBILITY_CONTEXT_KEY, state);
	return state;
}

export function getAccessibilityContext(): AccessibilityPreferencesState {
	return (
		getContext<AccessibilityPreferencesState>(ACCESSIBILITY_CONTEXT_KEY) ?? accessibilityPreferences
	);
}
