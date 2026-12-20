import { formatAttendanceDate, formatAttendanceTime, formatCheckOut } from '../../lib/attendance';
import type { AttendanceRecord } from '../../lib/attendance';
import AttendancePhotoButton from './AttendancePhotoButton';

type HistoryProps = {
  records: AttendanceRecord[];
  status: 'loading' | 'ready' | 'error';
};

export default function History({ records, status }: HistoryProps) {
  return (
    <section aria-labelledby="attendance-history" className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="attendance-history" className="m-0! text-lg! font-semibold! tracking-normal! text-accent!">
          Attendance History
        </h2>
        {status === 'ready' && <span className="text-xs text-neutral-500">{records.length} {records.length === 1 ? 'record' : 'records'}</span>}
      </div>

      {status === 'loading' && <p className="pt-4 text-sm text-neutral-500" role="status">Loading attendance history…</p>}
      {status === 'error' && <p className="pt-4 text-sm text-neutral-500">Attendance history unavailable.</p>}
      {status === 'ready' && records.length === 0 && (
        <p className="pt-4 text-sm text-neutral-500">No attendance records yet.</p>
      )}

      {records.length > 0 && (
        <ul className="mt-4 grid max-h-[420px] content-start gap-2 overflow-y-auto">
          {records.map((record) => (
            <li
              key={record.id}
              className="grid gap-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-center sm:p-4"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
                <p className="text-sm font-semibold text-neutral-900">{formatAttendanceDate(record.checkInAtMs)}</p>
              </div>

              <dl className="grid grid-cols-2 gap-3 pl-5 text-sm sm:pl-0">
                <div>
                  <dt className="text-xs text-neutral-500">Check-in</dt>
                  <dd className="mt-1 font-medium text-neutral-900">{formatAttendanceTime(record.checkInAtMs)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Check-out</dt>
                  <dd className="mt-1 font-medium text-neutral-900">{formatCheckOut(record)}</dd>
                </div>
              </dl>
              {record.hasPhoto && <div className="justify-self-start pl-5 sm:justify-self-end sm:pl-0"><AttendancePhotoButton record={record} /></div>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
