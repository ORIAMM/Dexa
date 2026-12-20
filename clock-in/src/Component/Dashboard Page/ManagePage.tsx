import { Navigate, NavLink, Outlet, useOutletContext } from 'react-router';
import type { AuthUser } from '../Auth/RequireAuth';

const menu = [
  { label: 'Employees', path: 'employees' },
  { label: 'Attendances', path: 'attendances' },
  { label: 'Register', path: 'register' },
];

export default function ManagePage() {
  const user = useOutletContext<AuthUser>();

  if (user.role !== 'supervisor') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <>
      <h1 className="m-0! text-2xl! font-semibold! tracking-tight! text-accent! sm:text-3xl!">
        Manage
      </h1>

      <nav aria-label="Menu Manage" className="flex w-full gap-1 rounded-lg bg-neutral-200/70 p-1 sm:w-fit">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex-1 rounded-md px-3 py-2 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent sm:flex-none sm:px-5 ${isActive ? 'bg-white text-accent shadow-sm' : 'text-neutral-600 hover:text-accent'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </>
  );
}
