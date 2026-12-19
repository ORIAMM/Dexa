import { useState } from 'react';
import { Link, useOutletContext } from 'react-router';
import type { ManageContext } from './manageData';

export default function EmployeesPage() {
  const { employees } = useOutletContext<ManageContext>();
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const filteredEmployees = employees.filter((employee) =>
    [String(employee.id), employee.name, employee.email, employee.division, employee.position]
      .some((value) => value.toLowerCase().includes(search)),
  );

  return (
    <section aria-labelledby="employees-heading" className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="grid gap-1">
          <h2 id="employees-heading" className="m-0! text-xl! font-semibold! tracking-tight! text-accent!">Employees</h2>
          <p className="text-sm text-neutral-500">{employees.length} employees</p>
        </div>
        <Link to="../register" className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <span aria-hidden="true" className="text-lg leading-none">+</span> New Employee
        </Link>
      </div>

      <div className="mt-6">
        <input
          type="search"
          aria-label="Search employees"
          placeholder="Search employees..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-900 outline-none focus:border-accent focus:ring-1 focus:ring-accent sm:max-w-xs"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-neutral-200">
        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-600">
            <tr className="border-b border-neutral-200">
              {['ID', 'Name', 'Division', 'Position', 'Work Hours'].map((heading) => (
                <th key={heading} scope="col" className="whitespace-nowrap px-4 py-3 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filteredEmployees.map((employee) => (
              <tr key={employee.id} className="hover:bg-neutral-50">
                <td className="whitespace-nowrap px-4 py-4 text-neutral-500">{String(employee.id).padStart(4, '0')}</td>
                <td className="px-4 py-4">
                  <div className="font-semibold text-neutral-900">{employee.name}</div>
                  <div className="mt-1 text-xs text-neutral-500">{employee.email}</div>
                </td>
                <td className="px-4 py-4">{employee.division}</td>
                <td className="px-4 py-4">{employee.position}</td>
                <td className="whitespace-nowrap px-4 py-4 tabular-nums">{employee.workStart} – {employee.workEnd}</td>
              </tr>
            ))}
            {filteredEmployees.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-neutral-500">No employees found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="pt-4 text-xs text-neutral-500" aria-live="polite">Showing {filteredEmployees.length} of {employees.length} employees</p>
    </section>
  );
}
