import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { ApiError, apiRequest } from '../api/client';
import { tokenStore } from '../storage/token';
import { authApi, type User } from './api';

type State =
  | { status: 'loading' }
  | { status: 'offline' }
  | { status: 'signedOut'; expired: boolean }
  | { status: 'signedIn'; user: User };

type RequestOptions = Omit<NonNullable<Parameters<typeof apiRequest>[1]>, 'token'>;

type Auth = {
  state: State;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  retry: () => Promise<void>;
  /** Use for every signed-in API call, so an expired session is handled. */
  authRequest: <T>(path: string, options?: RequestOptions) => Promise<T>;
};

const AuthContext = createContext<Auth | null>(null);

const isUnauthorised = (error: unknown) => error instanceof ApiError && error.status === 401;

export function AuthProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const token = useRef<string | null>(null);

  // Any cached student data added later must be cleared here too.
  const endSession = useCallback(async (expired: boolean) => {
    token.current = null;
    try {
      await tokenStore.clear();
    } finally {
      setState({ status: 'signedOut', expired });
    }
  }, []);

  const restore = useCallback(async () => {
    try {
      const saved = await tokenStore.get();
      if (!saved) {
        setState({ status: 'signedOut', expired: false });
        return;
      }
      token.current = saved;
      const user = await authApi.me(saved);
      setState({ status: 'signedIn', user });
    } catch (error) {
      if (isUnauthorised(error)) await endSession(true);
      // Unreadable storage: ask the student to sign in again.
      else if (!token.current) await endSession(false);
      // A weak network must not sign the student out.
      else setState({ status: 'offline' });
    }
  }, [endSession]);

  useEffect(() => {
    // State is only set after storage or the network replies.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void restore();
  }, [restore]);

  const signIn = useCallback(async (username: string, password: string) => {
    const result = await authApi.login(username, password);
    await tokenStore.set(result.token);
    token.current = result.token;
    setState({ status: 'signedIn', user: result.user });
  }, []);

  const signOut = useCallback(async () => {
    const current = token.current;
    await endSession(false);
    // Best effort: signing out on the phone must work offline.
    if (current) authApi.logout(current).catch(() => {});
  }, [endSession]);

  const retry = useCallback(async () => {
    setState({ status: 'loading' });
    await restore();
  }, [restore]);

  const authRequest = useCallback(
    async <T,>(path: string, options?: RequestOptions): Promise<T> => {
      const used = token.current;
      try {
        return await apiRequest<T>(path, { ...options, token: used ?? undefined });
      } catch (error) {
        // Ignore late replies that belong to an earlier session.
        if (used && used === token.current && isUnauthorised(error)) await endSession(true);
        throw error;
      }
    },
    [endSession],
  );

  const value = useMemo(
    () => ({ state, signIn, signOut, retry, authRequest }),
    [state, signIn, signOut, retry, authRequest],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside AuthProvider');
  return auth;
}
