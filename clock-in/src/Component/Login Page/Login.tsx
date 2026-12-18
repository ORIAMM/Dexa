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
      className="w-full max-w-[420px] rounded-2xl bg-accent px-7 py-8 text-primary sm:px-12"
    >
      <h1
        id="login-title"
        className="m-0! text-center text-3xl! font-medium! tracking-normal! text-primary! sm:text-4xl!"
      >
        Clock In
      </h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6 sm:mt-10 sm:gap-8">
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            required
            className="h-14 w-full bg-primary px-4 text-base text-neutral-900 placeholder:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-16"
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
            className="h-14 w-full bg-primary px-4 text-base text-neutral-900 placeholder:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-16"
          />
        </label>

        {error && <p role="alert" className="text-left text-sm text-primary">{error}</p>}

        <button
          type="submit"
          className="min-h-11 self-center rounded-lg border border-primary px-8 py-2 text-base font-semibold text-primary hover:bg-primary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Masuk
        </button>
      </form>
    </section>
  );
}
