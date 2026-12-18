import { Link, NavLink, Outlet, useOutletContext } from 'react-router';
import type { AuthUser } from '../Auth/RequireAuth';

export default function DashboardLayout() {
  const user = useOutletContext<AuthUser>();

  return (
    <div className="dashboard-page min-h-dvh bg-neutral-50 text-left text-neutral-900 [color-scheme:light]">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex min-h-16 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-8">
          <Link
            to="/dashboard"
            className="whitespace-nowrap text-xl font-bold tracking-tight text-accent"
          >
            Clock In
          </Link>

          <nav aria-label="Menu utama" className="flex items-center gap-2 sm:gap-4">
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
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
        <Outlet context={user} />
      </main>
    </div>
  );
}
