import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { WEBSITE_FEEDBACK_META, WEBSITE_FEEDBACK_URL } from './feedback';

describe('Website Feedback Survey Configuration & Semantics (M4)', () => {
	it('uses the exact HTTPS Google Form URL and safe metadata', () => {
		expect(WEBSITE_FEEDBACK_URL).toBe('https://forms.gle/W1W1y2ZeedUiJ5gN9');
		expect(WEBSITE_FEEDBACK_URL.startsWith('https://')).toBe(true);
		expect(WEBSITE_FEEDBACK_META.ctaLabel).toBe('Beri Masukan');
		expect(WEBSITE_FEEDBACK_META.footerLabel).toBe('Survei Evaluasi Website');
	});

	it('enforces safe external link attributes and avoids anti-patterns in WebsiteFeedbackCTA and Footer', () => {
		const files = [
			'src/lib/components/atoms/WebsiteFeedbackCTA.svelte',
			'src/lib/components/organisms/shell/Footer.svelte'
		];

		for (const relPath of files) {
			const content = fs.readFileSync(path.resolve(relPath), 'utf8');
			expect(content).toContain('WEBSITE_FEEDBACK_URL');
			expect(content).toContain('target="_blank"');
			expect(content).toContain('rel="noopener noreferrer"');
			expect(content).not.toContain('window.open(');
			expect(content).not.toContain('href="#"');
			expect(content).not.toContain('javascript:void(0)');
			expect(content).not.toContain('bg-alert-red');
		}
	});
});
