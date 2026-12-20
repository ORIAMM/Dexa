import { apiFetch } from './api';
import type { Employee, RegisterEmployeeInput, UpdateEmployeeInput } from '../Component/Manage Page/manageData';

async function employeeRequest(path: string, options: RequestInit = {}) {
  const response = await apiFetch(path, { cache: 'no-store', ...options });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) throw new Error('Session expired. Please sign in again.');

    const message = Array.isArray(data?.message)
      ? data.message.join('. ')
      : typeof data?.message === 'string' ? data.message : `Employee request failed (HTTP ${response.status}).`;

    throw new Error(message);
  }

  return data as unknown;
}

function isEmployee(value: unknown): value is Employee {
  if (!value || typeof value !== 'object') return false;

  const employee = value as Record<string, unknown>;
  return typeof employee.id === 'number'
    && Number.isSafeInteger(employee.id)
    && employee.id > 0
    && typeof employee.email === 'string'
    && typeof employee.workDurationMs === 'number'
    && ['name', 'birthDate', 'division', 'position', 'workStart', 'workEnd']
      .every((field) => employee[field] === null || typeof employee[field] === 'string');
}

export async function getEmployees(signal?: AbortSignal) {
  const data = await employeeRequest('/users/employees', { signal });
  if (!Array.isArray(data) || !data.every(isEmployee)) {
    throw new Error('Invalid employee list from the server.');
  }
  return data;
}

export async function registerEmployee(employee: RegisterEmployeeInput) {
  const data = await employeeRequest('/users/employees', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee),
  });

  if (!isEmployee(data)) throw new Error('Invalid employee response from the server.');
  return data;
}

export async function updateEmployee(id: number, employee: UpdateEmployeeInput) {
  const data = await employeeRequest(`/users/employees/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee),
  });

  if (!isEmployee(data)) throw new Error('Invalid employee response from the server.');
  return data;
}
