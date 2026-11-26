import { expect, it } from 'vitest';
import { ApiClient } from './client';
import { ContractViolationError, HttpError, TimeoutError } from './errors';

it('rejects malformed success envelopes rather than trusting a string boolean', async () => {
	const client = new ApiClient({ fetch: async () => Response.json({ success: 'yes', data: [] }) });
	await expect(client.get('/test')).rejects.toBeInstanceOf(ContractViolationError);
});
it('keeps timeout active while the response body stalls', async () => {
	const client = new ApiClient({
		defaultTimeoutMs: 15,
		fetch: async () => new Response(new ReadableStream({ start() {} }))
	});
	await expect(client.get('/test')).rejects.toBeInstanceOf(TimeoutError);
}, 1000);
it('preserves HTTP status for a non-JSON 500 response', async () => {
	const client = new ApiClient({
		fetch: async () => new Response('server error', { status: 500 })
	});
	await expect(client.get('/test')).rejects.toMatchObject({ constructor: HttpError, status: 500 });
});
