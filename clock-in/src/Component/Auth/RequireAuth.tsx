import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router';
import { apiFetch } from '../../lib/api';

export type AuthUser = {
  id: number;
  email: string;
  role: 'employee' | 'supervisor';
};

type AuthState =
  | { status: 'loading' | 'unauthenticated' | 'error' }
  | { status: 'authenticated'; user: AuthUser };

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== 'object') return false;

  const user = value as Record<string, unknown>;
  return typeof user.id === 'number'
    && Number.isInteger(user.id)
    && user.id > 0
    && typeof user.email === 'string'
    && user.email.length > 0
    && (user.role === 'employee' || user.role === 'supervisor');
}

export default function RequireAuth() {
  const [auth, setAuth] = useState<AuthState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    async function checkSession() {
      try {
        const response = await apiFetch('/auth/me', {
          signal: controller.signal,
          cache: 'no-store',
        });

        if (controller.signal.aborted) return;

        if (response.status === 401) {
          setAuth({ status: 'unauthenticated' });
          return;
        }

        if (!response.ok) {
          setAuth({ status: 'error' });
          return;
        }

        const user: unknown = await response.json();
        if (controller.signal.aborted) return;

        setAuth(isAuthUser(user)
          ? { status: 'authenticated', user }
          : { status: 'error' });
      } catch {
        if (!controller.signal.aborted) setAuth({ status: 'error' });
      }
    }

    void checkSession();
    return () => controller.abort();
  }, []);

  if (auth.status === 'authenticated') {
    return <Outlet context={auth.user} />;
  }

  if (auth.status === 'unauthenticated') {
    return <Navigate to="/login" replace />;
  }

  return (
    <p className="grid min-h-dvh place-items-center bg-neutral-50 px-4 text-sm text-neutral-700" role="status">
      {auth.status === 'loading' ? 'Memeriksa sesi...' : 'Server tidak dapat dihubungi.'}
    </p>
  );
}
