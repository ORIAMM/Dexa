export function apiFetch(path: string, options: RequestInit = {}) {
  return fetch(`/api${path}`, {
    ...options,
    credentials: 'same-origin',
  });
}