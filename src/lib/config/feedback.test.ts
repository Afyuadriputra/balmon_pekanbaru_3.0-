import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { WEBSITE_FEEDBACK_META, WEBSITE_FEEDBACK_URL } from './feedback';

describe('Website Feedback Survey Configuration & Semantics (M4-R2)', () => {
	it('uses the exact HTTPS Google Form URL and complete introduction metadata', () => {
		expect(WEBSITE_FEEDBACK_URL).toBe('https://forms.gle/W1W1y2ZeedUiJ5gN9');
		expect(WEBSITE_FEEDBACK_URL.startsWith('https://')).toBe(true);
		expect(WEBSITE_FEEDBACK_META.dialogTitle).toBe('Pendapat Anda Berarti');
		expect(WEBSITE_FEEDBACK_META.ctaLabel).toBe('Beri Masukan');
		expect(WEBSITE_FEEDBACK_META.footerLabel).toBe('Survei Evaluasi Website');
		expect(WEBSITE_FEEDBACK_META.highlights).toHaveLength(3);
	});

	it('uses semantic buttons for triggers and safe external link in WebsiteFeedbackDialog', () => {
		const cta = fs.readFileSync(
			path.resolve('src/lib/components/atoms/WebsiteFeedbackCTA.svelte'),
			'utf8'
		);
		const footer = fs.readFileSync(
			path.resolve('src/lib/components/organisms/shell/Footer.svelte'),
			'utf8'
		);
		const dialog = fs.readFileSync(
			path.resolve('src/lib/components/organisms/shell/WebsiteFeedbackDialog.svelte'),
			'utf8'
		);
		const layout = fs.readFileSync(path.resolve('src/routes/+layout.svelte'), 'utf8');

		// Triggers must be semantic buttons opening the dialog, not direct external links
		expect(cta).toContain('<button');
		expect(cta).toContain('aria-haspopup="dialog"');
		expect(cta).not.toContain('bg-alert-red');
		expect(footer).toContain('aria-haspopup="dialog"');
		expect(footer).toContain('onOpenFeedback');

		// Single dialog instance in +layout.svelte
		expect(layout).toContain('<WebsiteFeedbackDialog');

		// Dialog primary action must use safe external anchor
		expect(dialog).toContain('WEBSITE_FEEDBACK_URL');
		expect(dialog).toContain('target="_blank"');
		expect(dialog).toContain('rel="noopener noreferrer"');
		expect(dialog).not.toContain('window.open(');
		expect(dialog).not.toContain('href="#"');
		expect(dialog).not.toContain('bg-alert-red');
	});
});
