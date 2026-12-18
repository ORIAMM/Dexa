import Button from './Button';

type AttendanceStatusProps = {
  onCheckIn: () => void;
  onCheckOut: () => void;
};

export default function AttendanceStatus({ onCheckIn, onCheckOut }: AttendanceStatusProps) {
  return (
    <section aria-labelledby="attendance-status" className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 id="attendance-status" className="m-0! text-lg! font-semibold! tracking-normal! text-accent!">
        Attendance Status
      </h2>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <dl className="grid flex-1 gap-3 text-sm">
          <div className="grid grid-cols-[90px_1fr] items-center gap-2">
            <dt className="text-neutral-600">Check-in</dt>
            <dd className="font-medium">Not checked in</dd>
          </div>
          <div className="grid grid-cols-[90px_1fr] items-center gap-2">
            <dt className="text-neutral-600">Check-out</dt>
            <dd className="font-medium">Not checked out</dd>
          </div>
        </dl>

        <div className="grid grid-cols-2 gap-2 sm:flex">
          <Button onClick={onCheckIn}>Check In</Button>
          <Button variant="outline" onClick={onCheckOut}>Check Out</Button>
        </div>
      </div>
    </section>
  );
}
