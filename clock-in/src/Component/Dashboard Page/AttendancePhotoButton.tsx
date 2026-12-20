import { useEffect, useId, useRef, useState } from 'react';
import { attendancePhotoUrl, formatAttendanceDateTime } from '../../lib/attendance';
import type { AttendanceRecord } from '../../lib/attendance';

export default function AttendancePhotoButton({ record }: { record: AttendanceRecord }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, [open]);

  if (!record.hasPhoto) return null;

  return (
    <>
      <button type="button" onClick={() => { setFailed(false); setOpen(true); }} className="whitespace-nowrap rounded-md border border-accent/30 bg-white px-2.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-accent">
        View photo
      </button>
      {open && (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          onCancel={(event) => { event.preventDefault(); setOpen(false); }}
          onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
          className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-lg overflow-y-auto rounded-xl border border-neutral-200 bg-white p-0 text-left text-neutral-900 shadow-xl backdrop:bg-black/50 [color-scheme:light]"
        >
          <div className="grid gap-4 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="grid gap-1">
                <h2 id={titleId} className="m-0! text-lg! font-semibold! text-accent!">Check-in photo</h2>
                <p className="text-xs text-neutral-500">{formatAttendanceDateTime(record.checkInAtMs)}</p>
              </div>
              <button type="button" aria-label="Close photo" onClick={() => setOpen(false)} className="flex size-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-xl leading-none text-neutral-600 hover:bg-neutral-50">×</button>
            </div>
            {failed ? <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">Unable to load this photo.</p> : (
              <img src={attendancePhotoUrl(record.id)} onError={() => setFailed(true)} alt="Photo taken at check-in" className="max-h-[60dvh] w-full rounded-lg bg-neutral-100 object-contain" />
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
