import { API_URL } from './config';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly kind: 'network' | 'timeout' | 'http' | 'parse',
    readonly status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type Options = {
  method?: 'GET' | 'POST';
  body?: unknown;
  token?: string;
  idempotencyKey?: string;
  timeoutMs?: number;
};

export async function apiRequest<T>(path: string, options: Options = {}): Promise<T> {
  const { method = 'GET', body, token, idempotencyKey, timeoutMs = 10_000 } = options;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let response: Response;
    try {
      response = await fetch(`${API_URL}${path}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal,
      });
    } catch {
      throw controller.signal.aborted
        ? new ApiError('The server took too long to reply.', 'timeout')
        : new ApiError('Could not reach the server.', 'network');
    }

    if (!response.ok) {
      throw new ApiError(`Request failed (${response.status}).`, 'http', response.status);
    }
    if (response.status === 204) return undefined as T;

    try {
      return (await response.json()) as T;
    } catch {
      throw new ApiError('The server sent an unreadable reply.', 'parse', response.status);
    }
  } finally {
    clearTimeout(timer);
  }
}
