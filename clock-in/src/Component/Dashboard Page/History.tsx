type AttendanceRecord = {
  id: number;
  date: string;
  checkIn: string;
  checkOut: string;
};

const attendanceHistory: AttendanceRecord[] = [
  { id: 1, date: '16 Desember', checkIn: '08.05', checkOut: '17.02' },
  { id: 2, date: '15 Desember', checkIn: '07.58', checkOut: '17.00' },
  { id: 3, date: '14 Desember', checkIn: '08.01', checkOut: '17.04' },
  { id: 4, date: '11 Desember', checkIn: '08.03', checkOut: '17.01' },
  { id: 5, date: '10 Desember', checkIn: '08.00', checkOut: '17.05' },
];

export default function History() {
  return (
    <section aria-labelledby="attendance-history" className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="attendance-history" className="m-0! text-lg! font-semibold! tracking-normal! text-accent!">
          Attendance History
        </h2>
        <span className="text-xs text-neutral-500">Data contoh</span>
      </div>

      <ul className="mt-4 grid max-h-[420px] content-start gap-2 overflow-y-auto">
        {attendanceHistory.map((record) => (
          <li
            key={record.id}
            className="grid gap-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:p-4"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
              <p className="text-sm font-semibold text-neutral-900">{record.date}</p>
            </div>

            <dl className="grid grid-cols-2 gap-3 pl-5 text-sm sm:pl-0">
              <div>
                <dt className="text-xs text-neutral-500">Check-in</dt>
                <dd className="mt-1 font-medium text-neutral-900">{record.checkIn}</dd>
              </div>
              <div>
                <dt className="text-xs text-neutral-500">Check-out</dt>
                <dd className="mt-1 font-medium text-neutral-900">{record.checkOut}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
