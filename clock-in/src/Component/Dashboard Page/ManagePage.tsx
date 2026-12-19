import { useState } from 'react';
import { Navigate, NavLink, Outlet, useMatch, useOutletContext } from 'react-router';
import type { AuthUser } from '../Auth/RequireAuth';
import { sampleEmployees } from '../Manage Page/manageData';
import type { ManageContext, NewEmployee } from '../Manage Page/manageData';

const menu = [
  { label: 'Employees', path: 'employees' },
  { label: 'Attendances', path: 'attendances' },
  { label: 'Register', path: 'register' },
];

export default function ManagePage() {
  const user = useOutletContext<AuthUser>();
  const [employees, setEmployees] = useState(sampleEmployees);
  const attendancePage = useMatch('/manage/attendances');

  if (user.role !== 'supervisor') {
    return <Navigate to="/dashboard" replace />;
  }

  function addEmployee(employee: NewEmployee) {
    setEmployees((current) => [
      ...current,
      { ...employee, id: Math.max(0, ...current.map((item) => item.id)) + 1 },
    ]);
  }

  const context: ManageContext = { employees, addEmployee };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="m-0! text-2xl! font-semibold! tracking-tight! text-accent! sm:text-3xl!">
          Manage
        </h1>
        {!attendancePage && (
          <span className="rounded-md border border-neutral-200 bg-white px-3 py-1 text-xs text-neutral-600">
            Mode demo · Data contoh
          </span>
        )}
      </div>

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

      <Outlet context={context} />
    </>
  );
}
