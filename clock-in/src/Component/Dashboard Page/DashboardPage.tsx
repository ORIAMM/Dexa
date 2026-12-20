import { useState } from 'react';
import { useOutletContext } from 'react-router';
import type { AuthUser } from '../Auth/RequireAuth';
import { submitAttendance } from '../../lib/attendance';
import type { AttendanceAction } from '../../lib/attendance';
import useAttendanceHistory from '../../hooks/useAttendanceHistory';
import ProfileWidget from './ProfileWidget';
import AttendanceStatus from './AttendanceStatus';
import History from './History';
import PopupVerif from './PopupVerif';

export default function DashboardPage() {
  const user = useOutletContext<AuthUser>();
  const history = useAttendanceHistory(user.id);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [photoOpen, setPhotoOpen] = useState(false);

  async function handleAttendance(action: AttendanceAction, photo?: File) {
    if (busy || history.status !== 'ready') return;

    setBusy(true);
    setActionError(null);

    try {
      await submitAttendance(action, photo);
      if (action === 'check-in') setPhotoOpen(false);
    } catch (error) {
      setActionError(error instanceof Error ? error.message : 'Unable to update attendance.');
    } finally {
      // Re-read the database even after a failed request in case the status changed.
      history.refresh();
      setBusy(false);
    }
  }

  return (
    <>
      <h1 className="m-0! text-2xl! font-semibold! tracking-tight! text-accent! sm:text-3xl!">
        Dashboard
      </h1>

      <ProfileWidget email={user.email} role={user.role} />

      <AttendanceStatus
        records={history.records}
        status={history.status}
        busy={busy}
        onCheckIn={() => { setActionError(null); setPhotoOpen(true); }}
        onCheckOut={() => void handleAttendance('check-out')}
      />

      {(!photoOpen && (actionError || history.error)) && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
          <span>{history.error ?? actionError}</span>
          {history.status === 'error' && (
            <button type="button" onClick={history.refresh} className="font-semibold underline underline-offset-2">Retry</button>
          )}
        </div>
      )}

      <History records={history.records} status={history.status} />

      {photoOpen && (
        <PopupVerif
          submitting={busy}
          canSubmit={history.status === 'ready' && !history.records.some(record => record.checkOutAtMs === null)}
          error={history.error ?? actionError}
          onClose={() => { setPhotoOpen(false); setActionError(null); }}
          onConfirm={(photo) => void handleAttendance('check-in', photo)}
        />
      )}
    </>
  );
}
