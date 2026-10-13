/**
 * Future API Repository Architecture Specification
 *
 * When the backend REST API is available at `/api/v1/public`,
 * the API Repository layer will implement the same domain reader interfaces
 * (`ContactsReader`, `ServicesReader`, `PublicInformationReader`, etc.)
 * by performing HTTP fetches using `fetch` or the `apiClient`.
 *
 * Transition strategy:
 * 1. Define `ApiContactsRepository implements ContactsReader`
 * 2. In repository factory:
 *    export const contactsRepository = dataSourceMode === 'api'
 *      ? new ApiContactsRepository(apiClient)
 *      : staticContactsRepository;
 * 3. All mappers, view-models, and Svelte components remain 100% untouched.
 */

export interface ApiRepositoryConfig {
	readonly baseUrl: string;
	readonly timeoutMs: number;
	readonly cacheTtlMs?: number;
}
