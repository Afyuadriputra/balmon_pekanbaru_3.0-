/** Editorial warnings only. Unicode code points; canonical whitespace is preserved. */
export const contentBudgets = [
	{ file: 'publications/articles.json', path: '[].title', max: 140, context: 'news preview' },
	{ file: 'publications/articles.json', path: '[].excerpt', max: 240, context: 'news preview' },
	{
		file: 'publications/education.json',
		path: '[].summary',
		max: 240,
		context: 'education preview'
	},
	{ file: 'services/catalog.json', path: '[].summary', max: 200, context: 'service card' },
	{
		file: 'public_information/documents.json',
		path: '[].description',
		max: 300,
		context: 'document list'
	},
	{ file: 'site_content/hero.json', path: 'title', max: 90, context: 'combined hero heading' },
	{ file: 'site_content/hero.json', path: 'description', max: 220, context: 'hero description' },
	{ file: 'site_content/hero.json', path: 'action.label', max: 35, context: 'hero CTA' },
	{
		file: 'site_content/homepage.json',
		path: 'finalCTA.actionLabel',
		max: 35,
		context: 'footer CTA'
	},
	{ file: 'services/complaint.json', path: 'actionLabel', max: 35, context: 'complaint CTA' }
];

/** @param {unknown} data @param {string} file @returns {string[]} */
export function getContentWarnings(data, file) {
	const warnings = [];
	for (const rule of contentBudgets.filter((rule) => rule.file === file)) {
		const items = rule.path.startsWith('[].') && Array.isArray(data) ? data : [data];
		const parts = rule.path.replace(/^\[\]\./, '').split('.');
		for (const [index, item] of items.entries()) {
			let value = item;
			for (const part of parts)
				value = value && typeof value === 'object' ? Reflect.get(value, part) : undefined;
			if (rule.context === 'combined hero heading' && value && typeof value === 'object') {
				value = Object.values(value).join(' ');
			}
			if (typeof value === 'string' && [...value].length > rule.max) {
				warnings.push(
					`${file}[${index}].${rule.path}: ${[...value].length} code points exceed editorial target ${rule.max} (${rule.context}); preserve full text`
				);
			}
		}
	}
	return warnings;
}
