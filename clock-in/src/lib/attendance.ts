import { apiFetch } from './api';

export type AttendanceRecord = {
  id: number;
  userId: number;
  checkInAtMs: number;
  checkOutAtMs: number | null;
  workDurationMs: number;
};

export type AttendanceAction = 'check-in' | 'check-out';

async function requestAttendance(path: string, options: RequestInit = {}) {
  const response = await apiFetch(path, { cache: 'no-store', ...options });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Session expired. Please sign in again.');
    }

    const body = await response.json().catch(() => null);
    const message = typeof body?.message === 'string'
      ? body.message
      : `Attendance request failed (HTTP ${response.status}).`;
    throw new Error(message);
  }

  return response;
}

function readNumber(value: unknown): number {
  const number = typeof value === 'string' && /^\d+$/.test(value)
    ? Number(value)
    : value;

  if (typeof number !== 'number' || !Number.isSafeInteger(number) || number < 0) {
    throw new Error('Invalid attendance data from the server.');
  }

  return number;
}

function readAttendance(value: unknown): AttendanceRecord {
  if (!value || typeof value !== 'object') {
    throw new Error('Invalid attendance data from the server.');
  }

  const record = value as Record<string, unknown>;

  // MySQL BIGINT timestamps can arrive as strings through TypeORM.
  return {
    id: readNumber(record.id),
    userId: readNumber(record.userId),
    checkInAtMs: readNumber(record.checkInAtMs),
    checkOutAtMs: record.checkOutAtMs === null ? null : readNumber(record.checkOutAtMs),
    workDurationMs: readNumber(record.workDurationMs),
  };
}

export async function getAttendanceHistory(userId?: number, signal?: AbortSignal) {
  const path = userId === undefined ? '/attendance/history' : `/attendance/history/${userId}`;
  const response = await requestAttendance(path, { signal });
  const records: unknown = await response.json();

  if (!Array.isArray(records)) {
    throw new Error('Invalid attendance history from the server.');
  }

  return records.map(readAttendance);
}

export async function submitAttendance(action: AttendanceAction) {
  await requestAttendance(`/attendance/${action}`, { method: 'POST' });
}

export function formatAttendanceDate(timestamp: number) {
  return new Date(timestamp).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

export function formatAttendanceTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString('en-GB', {
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
}

export function formatAttendanceDateTime(timestamp: number) {
  return `${formatAttendanceDate(timestamp)}, ${formatAttendanceTime(timestamp)}`;
}

export function attendanceDateKey(timestamp: number) {
  const date = new Date(timestamp);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatCheckOut(record: AttendanceRecord) {
  if (record.checkOutAtMs === null) return 'Not checked out';

  return attendanceDateKey(record.checkInAtMs) === attendanceDateKey(record.checkOutAtMs)
    ? formatAttendanceTime(record.checkOutAtMs)
    : formatAttendanceDateTime(record.checkOutAtMs);
}

export function formatRemainingTime(milliseconds: number) {
  const seconds = Math.ceil(Math.max(0, milliseconds) / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [hours, minutes, seconds % 60].map((part) => String(part).padStart(2, '0')).join(':');
}
