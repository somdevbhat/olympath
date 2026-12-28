import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as SecureStore from 'expo-secure-store';
import { AuthProvider, useAuth } from '../src/auth/AuthContext';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

const user = { id: 'u1', name: 'Riya', grade: 6 };
const reply = (status: number, body?: unknown) =>
  ({ ok: status < 300, status, json: async () => body }) as Response;
const saved = (token: string | null) => jest.mocked(SecureStore.getItemAsync).mockResolvedValue(token);
const server = () => jest.spyOn(globalThis, 'fetch');
const start = () => renderHook(() => useAuth(), { wrapper: AuthProvider });

beforeEach(() => jest.clearAllMocks());
afterEach(() => jest.restoreAllMocks());

test('a valid saved session skips sign in', async () => {
  saved('abc');
  server().mockResolvedValue(reply(200, user));
  const { result } = await start();
  await waitFor(() => expect(result.current.state).toEqual({ status: 'signedIn', user }));
});

test('an expired session is removed and explained', async () => {
  saved('old');
  server().mockResolvedValue(reply(401));
  const { result } = await start();
  await waitFor(() => expect(result.current.state).toEqual({ status: 'signedOut', expired: true }));
  expect(SecureStore.deleteItemAsync).toHaveBeenCalled();
});

test('a network failure keeps the token', async () => {
  saved('abc');
  server().mockRejectedValue(new TypeError('offline'));
  const { result } = await start();
  await waitFor(() => expect(result.current.state.status).toBe('offline'));
  expect(SecureStore.deleteItemAsync).not.toHaveBeenCalled();
});

test('sign in saves the token and sign out removes it, even offline', async () => {
  saved(null);
  const fetchMock = server().mockResolvedValue(reply(200, { token: 'new', user }));
  const { result } = await start();
  await waitFor(() => expect(result.current.state.status).toBe('signedOut'));
  await act(() => result.current.signIn('riya', 'practice'));
  expect(SecureStore.setItemAsync).toHaveBeenCalledWith('session_token', 'new');

  fetchMock.mockRejectedValue(new TypeError('offline'));
  await act(() => result.current.signOut());
  expect(SecureStore.deleteItemAsync).toHaveBeenCalled();
  expect(result.current.state).toEqual({ status: 'signedOut', expired: false });
});
