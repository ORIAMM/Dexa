type AttendanceRecord = {
  id: number
  date: string
  time: string
}

const attendanceHistory: AttendanceRecord[] = [
    { id: 1, date: "16 Desember", time: "08.05 – 17.02" },
    { id: 2, date: "15 Desember", time: "07.58 – 17.00" },
    { id: 3, date: "14 Desember", time: "08.01 – 17.04" },
    { id: 4, date: "11 Desember", time: "08.03 – 17.01" },
    { id: 5, date: "10 Desember", time: "08.00 – 17.05" },

];

export default function History() {
  return (
    <section className="mt-6 w-full text-left">
      <h2 className="px-6 text-3xl! font-bold! text-black!">
        Attendance History
      </h2>

      <ul className="grid min-h-[520px] content-start gap-3 rounded-t-2xl bg-background-login px-6 py-7">
        {attendanceHistory.map((record) => (
          <li key={record.id} className="rounded-lg bg-red-800 p-4 text-white">
            <p className="font-semibold">{record.date}</p>
            <p className="text-sm">{record.time}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
