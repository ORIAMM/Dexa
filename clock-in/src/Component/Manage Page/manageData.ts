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
