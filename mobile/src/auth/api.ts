import { apiRequest } from '../api/client';

// Proposed contract: confirm it with the backend team.
export type User = { id: string; name: string; grade: number };

export const authApi = {
  login: (username: string, password: string) =>
    apiRequest<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: { username, password },
    }),
  me: (token: string) => apiRequest<User>('/auth/me', { token }),
  logout: (token: string) => apiRequest<void>('/auth/logout', { method: 'POST', token }),
};
