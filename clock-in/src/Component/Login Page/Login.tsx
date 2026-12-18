import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router';
import { apiFetch } from '../../lib/api';

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');

    try {
      const response = await apiFetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (response.status === 401) {
        setError('Email atau password salah.');
        return;
      }

      if (!response.ok) {
        setError(`Login gagal (HTTP ${response.status}).`);
        return;
      }

      navigate('/dashboard', { replace: true });
    } catch {
      setError('Tidak dapat terhubung ke server.');
    }
  }

  return (
    <section
      aria-labelledby="login-title"
      className="flex min-h-[500px] w-full max-w-[340px] flex-col rounded-lg bg-accent text-primary shadow-sm"
    >
      <header className="flex min-h-[148px] items-center justify-center border-b border-primary/25 px-6 py-8">
        <h1
          id="login-title"
          className="m-0! text-center text-[24px]! font-semibold! tracking-normal! text-primary!"
        >
          Clock In
        </h1>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-center gap-4 px-6 py-10">
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            required
            className="min-h-11 w-full rounded-md bg-primary px-3 py-2 text-base text-neutral-900 placeholder:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>

        <label className="block">
          <span className="sr-only">Password</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Password"
            required
            className="min-h-11 w-full rounded-md bg-primary px-3 py-2 text-base text-neutral-900 placeholder:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>

        {error && <p role="alert" className="rounded-sm border-l-2 border-primary bg-primary/10 px-3 py-2 text-left text-[14px] text-primary">{error}</p>}

        <button
          type="submit"
          className="mt-4 min-h-11 w-full rounded-md bg-primary px-4 py-2 text-[14px] font-semibold text-accent hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Masuk
        </button>
      </form>
    </section>
  );
}
