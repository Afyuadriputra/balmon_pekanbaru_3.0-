import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	return resolve(event, {
		transformPageChunk: ({ html }) => {
			const headStart = html.indexOf('<head>');
			const headEnd = html.indexOf('</head>');
			if (headStart === -1 || headEnd === -1) return html;

			const head = html.slice(headStart, headEnd);
			const modulePreloads: string[] = [];
			const strippedHead = head.replace(
				/\s*<link\b[^>]*rel="modulepreload"[^>]*>/g,
				(match) => {
					modulePreloads.push(match);
					return '';
				}
			);

			if (modulePreloads.length === 0) return html;

			const reorderedHead = strippedHead + modulePreloads.join('');
			return html.slice(0, headStart) + reorderedHead + html.slice(headEnd);
		}
	});
};
