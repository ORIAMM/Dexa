import { useEffect, useState } from 'react';
import { formatAttendanceDateTime, formatRemainingTime } from '../../lib/attendance';
import type { AttendanceRecord } from '../../lib/attendance';
import Button from './Button';

type AttendanceStatusProps = {
  records: AttendanceRecord[];
  status: 'loading' | 'ready' | 'error';
  busy: boolean;
  onCheckIn: () => void;
  onCheckOut: () => void;
};

export default function AttendanceStatus({ records, status, busy, onCheckIn, onCheckOut }: AttendanceStatusProps) {
  const activeAttendance = records.find((record) => record.checkOutAtMs === null);
  const latestAttendance = activeAttendance ?? records[0];
  const [now, setNow] = useState(Date.now);
  const checkOutAvailableAt = activeAttendance
    ? activeAttendance.checkInAtMs + activeAttendance.workDurationMs
    : null;

  useEffect(() => {
    if (checkOutAvailableAt === null) return;

    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [checkOutAvailableAt]);

  const remainingMs = activeAttendance
    ? Math.max(0, activeAttendance.workDurationMs - Math.max(0, now - activeAttendance.checkInAtMs))
    : 0;
  const disabled = status !== 'ready' || busy || remainingMs > 0;
  const buttonLabel = activeAttendance ? 'Check Out' : 'Check In';
  const placeholder = status === 'loading' ? 'Loading…' : 'Unavailable';
  const checkInLabel = latestAttendance
    ? formatAttendanceDateTime(latestAttendance.checkInAtMs)
    : 'Not checked in';
  const checkOutLabel = latestAttendance && latestAttendance.checkOutAtMs !== null
    ? formatAttendanceDateTime(latestAttendance.checkOutAtMs)
    : 'Not checked out';

  return (
    <section aria-labelledby="attendance-status" className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="attendance-status" className="m-0! text-lg! font-semibold! tracking-normal! text-accent!">
          Attendance Status
        </h2>
        {status === 'ready' && activeAttendance && (
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">Checked in</span>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <dl className="grid flex-1 gap-3 text-sm">
          <div className="grid grid-cols-[90px_1fr] items-center gap-2">
            <dt className="text-neutral-600">Check-in</dt>
            <dd className="font-medium">
              {status === 'ready' ? checkInLabel : placeholder}
            </dd>
          </div>
          <div className="grid grid-cols-[90px_1fr] items-center gap-2">
            <dt className="text-neutral-600">Check-out</dt>
            <dd className="font-medium">
              {status === 'ready' ? checkOutLabel : placeholder}
            </dd>
          </div>

          {checkOutAvailableAt !== null && (
            <div className="grid gap-2 rounded-lg border border-accent/15 bg-accent/5 p-3 sm:max-w-sm">
              <dt className="text-xs font-medium text-neutral-600">{remainingMs > 0 ? 'Work time remaining' : 'Work hours completed'}</dt>
              <dd className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xl font-semibold tabular-nums text-accent">{formatRemainingTime(remainingMs)}</span>
                <span className="text-xs text-neutral-600">Available {formatAttendanceDateTime(checkOutAvailableAt)}</span>
              </dd>
            </div>
          )}
        </dl>

        <div className="grid sm:min-w-36">
          <Button onClick={activeAttendance ? onCheckOut : onCheckIn} disabled={disabled}>
            {busy ? 'Processing…' : status === 'loading' ? 'Loading…' : buttonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
