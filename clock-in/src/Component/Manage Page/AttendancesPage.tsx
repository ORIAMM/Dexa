import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { sampleAttendances } from './manageData';
import type { ManageContext } from './manageData';

export default function AttendancesPage() {
  const { employees } = useOutletContext<ManageContext>();
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  const search = query.trim().toLowerCase();
  const records = sampleAttendances.map((record) => ({
    ...record,
    name: employees.find((employee) => employee.id === record.employeeId)?.name ?? 'Unknown employee',
  }));
  const filteredRecords = records.filter((record) =>
    record.name.toLowerCase().includes(search) && (!date || record.date === date),
  );

  return (
    <section aria-labelledby="attendances-heading" className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="grid gap-1">
        <h2 id="attendances-heading" className="m-0! text-xl! font-semibold! tracking-tight! text-accent!">Attendances</h2>
        <p className="text-sm text-neutral-500">Monitor employee check-ins and check-outs.</p>
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <label className="grid min-w-0 flex-1 gap-1.5 text-sm font-medium text-neutral-700 sm:max-w-xs">
          Employee
          <input type="search" placeholder="Search employee..." value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 font-normal outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium text-neutral-700">
          Date
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 font-normal outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
        </label>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-neutral-200">
        <table className="w-full min-w-[650px] border-collapse text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-600">
            <tr className="border-b border-neutral-200">
              {['Employee', 'Date', 'Check-in', 'Check-out', 'Status'].map((heading) => (
                <th key={heading} scope="col" className="whitespace-nowrap px-4 py-3 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filteredRecords.map((record) => (
              <tr key={record.id} className="hover:bg-neutral-50">
                <td className="px-4 py-4 font-semibold">{record.name}</td>
                <td className="whitespace-nowrap px-4 py-4">{record.date}</td>
                <td className="px-4 py-4 tabular-nums">{record.checkIn}</td>
                <td className="px-4 py-4 tabular-nums">{record.checkOut ?? '—'}</td>
                <td className="px-4 py-4">
                  <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${record.checkOut ? 'bg-green-50 text-green-800' : 'bg-amber-50 text-amber-800'}`}>
                    {record.checkOut ? 'Checked out' : 'Checked in'}
                  </span>
                </td>
              </tr>
            ))}
            {filteredRecords.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-neutral-500">No attendances found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="pt-4 text-xs text-neutral-500" aria-live="polite">Showing {filteredRecords.length} attendance records</p>
    </section>
  );
}
