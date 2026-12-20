import { useState } from 'react';
import useAttendanceHistory from '../../hooks/useAttendanceHistory';
import useEmployees from '../../hooks/useEmployees';
import { attendanceDateKey, formatAttendanceDate, formatAttendanceTime, formatCheckOut } from '../../lib/attendance';
import AttendancePhotoButton from '../Dashboard Page/AttendancePhotoButton';

export default function AttendancesPage() {
  const history = useAttendanceHistory();
  const employees = useEmployees();
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  const search = query.trim().toLowerCase();
  const employeesById = new Map(employees.employees.map((employee) => [employee.id, employee]));
  const filteredRecords = history.records.filter((record) => {
    const employee = employeesById.get(record.userId);
    const matchesSearch = [String(record.userId), employee?.name, employee?.email]
      .some((value) => (value ?? '').toLowerCase().includes(search));
    return matchesSearch && (!date || attendanceDateKey(record.checkInAtMs) === date);
  });

  function refresh() {
    history.refresh();
    employees.refresh();
  }

  return (
    <section aria-labelledby="attendances-heading" className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid gap-1">
          <h2 id="attendances-heading" className="m-0! text-xl! font-semibold! tracking-tight! text-accent!">Attendances</h2>
          <p className="text-sm text-neutral-500">Monitor employee check-ins and check-outs.</p>
        </div>
        <button type="button" onClick={refresh} disabled={history.status === 'loading' || employees.status === 'loading'} className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50">
          Refresh
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <label className="grid min-w-0 flex-1 gap-1.5 text-sm font-medium text-neutral-700 sm:max-w-xs">
          Employee
          <input type="search" placeholder="Search employee or ID..." value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 font-normal outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium text-neutral-700">
          Date
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2.5 font-normal outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
        </label>
      </div>

      {history.error && (
        <p role="alert" className="mt-4! rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{history.error}</p>
      )}

      <div className="mt-4 overflow-x-auto rounded-lg border border-neutral-200">
        <table className="w-full min-w-[750px] border-collapse text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-600">
            <tr className="border-b border-neutral-200">
              {['Employee', 'Date', 'Check-in', 'Check-out', 'Status', 'Photo'].map((heading) => (
                <th key={heading} scope="col" className="whitespace-nowrap px-4 py-3 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filteredRecords.map((record) => {
              const employee = employeesById.get(record.userId);
              return (
                <tr key={record.id} className="hover:bg-neutral-50">
                  <td className="px-4 py-4">
                    <div className="font-semibold">{employee?.name || employee?.email || `User #${record.userId}`}</div>
                    {employee && <div className="mt-1 text-xs text-neutral-500">ID {record.userId}</div>}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">{formatAttendanceDate(record.checkInAtMs)}</td>
                  <td className="px-4 py-4 tabular-nums">{formatAttendanceTime(record.checkInAtMs)}</td>
                  <td className="px-4 py-4 tabular-nums">{record.checkOutAtMs === null ? '—' : formatCheckOut(record)}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${record.checkOutAtMs !== null ? 'bg-green-50 text-green-800' : 'bg-amber-50 text-amber-800'}`}>
                      {record.checkOutAtMs !== null ? 'Checked out' : 'Checked in'}
                    </span>
                  </td>
                  <td className="px-4 py-4">{record.hasPhoto ? <AttendancePhotoButton record={record} /> : '—'}</td>
                </tr>
              );
            })}
            {filteredRecords.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-neutral-500">
                {history.status === 'loading' ? 'Loading attendances…' : history.status === 'error' ? 'Attendances unavailable.' : 'No attendances found.'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
      {history.status === 'ready' && <p className="pt-4 text-xs text-neutral-500" aria-live="polite">Showing {filteredRecords.length} of {history.records.length} attendance records</p>}
    </section>
  );
}
