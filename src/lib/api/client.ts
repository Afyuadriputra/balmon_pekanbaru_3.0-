/**
 * API client placeholder for Balmon Pekanbaru public portal.
 * Designed for seamless transition from static content to headless CMS or REST API.
 */
export const apiClient = {
	baseUrl: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || '',
	async get<T>(_endpoint: string): Promise<T | null> {
		void _endpoint;
		return null;
	}
};
