export type EmployeeProfileInput = {
  name: string;
  email: string;
  birthDate: string;
  division: string;
  position: string;
  workStart: string;
  workEnd: string;
};

export type RegisterEmployeeInput = EmployeeProfileInput & { password: string };
export type EmployeeFormInput = EmployeeProfileInput & { password?: string };
export type UpdateEmployeeInput = Partial<EmployeeFormInput>;

export type Employee = {
  id: number;
  email: string;
  name: string | null;
  birthDate: string | null;
  division: string | null;
  position: string | null;
  workStart: string | null;
  workEnd: string | null;
  workDurationMs: number;
};
