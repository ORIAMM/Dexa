import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useOutletContext } from 'react-router';
import type { AuthUser } from '../Auth/RequireAuth';
import { apiFetch } from '../../lib/api';

export default function DashboardLayout() {
  const user = useOutletContext<AuthUser>();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  async function logout() {
    if (loggingOut) return;
    setLoggingOut(true);
    setLogoutError(null);

    try {
      const response = await apiFetch('/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Unable to log out. Please try again.');

      navigate('/login', { replace: true });
    } catch {
      setLogoutError('Unable to log out. Please try again.');
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="dashboard-page min-h-dvh bg-neutral-50 text-left text-neutral-900 [color-scheme:light]">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex min-h-16 max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-8">
          <Link
            to="/dashboard"
            className="whitespace-nowrap text-xl font-bold tracking-tight text-accent"
          >
            Clock In
          </Link>

          <nav aria-label="Menu utama" className="flex flex-wrap items-center gap-1 sm:gap-4">
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) =>
                `rounded-md px-2 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent ${isActive ? 'text-accent' : 'text-neutral-600 hover:text-accent'}`
              }
            >
              Dashboard
            </NavLink>

            {user.role === 'supervisor' && (
              <NavLink
                to="/manage"
                className={({ isActive }) =>
                  `rounded-md border border-accent px-3 py-2 text-sm font-semibold text-accent focus-visible:outline-2 focus-visible:outline-accent ${isActive ? 'bg-accent/10' : 'hover:bg-accent/5'}`
                }
              >
                Manage
              </NavLink>
            )}
            <button type="button" onClick={() => void logout()} disabled={loggingOut} className="rounded-md px-2 py-2 text-sm font-semibold text-neutral-600 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50">
              {loggingOut ? 'Logging out…' : 'Logout'}
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
        {logoutError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{logoutError}</p>}
        <Outlet context={user} />
      </main>
    </div>
  );
}
