import { apiRequest } from '../src/api/client';

afterEach(() => jest.restoreAllMocks());

test('sends the token and returns JSON', async () => {
  const fetchMock = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue({ ok: true, status: 200, json: async () => ({ id: 1 }) } as Response);
  await expect(apiRequest('/me', { token: 'abc' })).resolves.toEqual({ id: 1 });
  expect(fetchMock.mock.calls[0][1]?.headers).toMatchObject({ Authorization: 'Bearer abc' });
});

test('reports a network failure', async () => {
  jest.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline'));
  await expect(apiRequest('/me')).rejects.toMatchObject({ kind: 'network' });
});
