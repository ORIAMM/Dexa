export type NewEmployee = {
  name: string;
  email: string;
  birthDate: string;
  division: string;
  position: string;
  workStart: string;
  workEnd: string;
};

export type Employee = NewEmployee & { id: number };

export type ManageContext = {
  employees: Employee[];
  addEmployee: (employee: NewEmployee) => void;
};

export const sampleEmployees: Employee[] = [
  { id: 1, name: 'Andi Pratama', email: 'andi@example.test', birthDate: '1998-04-21', division: 'Engineering', position: 'Software Engineer', workStart: '08:00', workEnd: '17:00' },
  { id: 2, name: 'Nadia Putri', email: 'nadia@example.test', birthDate: '1997-08-12', division: 'Finance', position: 'Finance Staff', workStart: '08:00', workEnd: '17:00' },
  { id: 3, name: 'Rizky Mahendra', email: 'rizky@example.test', birthDate: '2000-01-05', division: 'Operations', position: 'Operations Staff', workStart: '09:00', workEnd: '18:00' },
  { id: 4, name: 'Siti Rahma', email: 'siti@example.test', birthDate: '1996-11-17', division: 'Human Resources', position: 'HR Staff', workStart: '08:00', workEnd: '17:00' },
];

type Attendance = {
  id: number;
  employeeId: number;
  date: string;
  checkIn: string;
  checkOut: string | null;
};

export const sampleAttendances: Attendance[] = [
  { id: 1, employeeId: 1, date: '2025-12-16', checkIn: '07:58', checkOut: '17:03' },
  { id: 2, employeeId: 2, date: '2025-12-16', checkIn: '08:05', checkOut: null },
  { id: 3, employeeId: 3, date: '2025-12-16', checkIn: '08:57', checkOut: '18:04' },
  { id: 4, employeeId: 4, date: '2025-12-16', checkIn: '07:55', checkOut: '17:02' },
  { id: 5, employeeId: 1, date: '2025-12-15', checkIn: '08:01', checkOut: '17:00' },
];
