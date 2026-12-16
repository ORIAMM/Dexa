import { useRef, useState, type SubmitEvent } from 'react';
import { useNavigate } from "react-router";

export default function Login() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const password = data.get("password");

    if (email !== "demo@clockin.test" || password !== "demo123") {
      setError("Email atau password salah.");
      return;
    }

    dialogRef.current?.close();
    navigate("/dashboard");
  }
  
  return (
    <>
    <button 
      type="button"
      onClick={() => dialogRef.current?.showModal()}
      className="mt-6 rounded-lg bg-white px-5 py-2 font-semibold text-red-700"
    >
      Login
    </button>
    <dialog
      ref={dialogRef}
      aria-labelledby="login-title"
      className="fixed inset-0 m-auto h-fit w-[90%] max-w-sm rounded-xl
                   bg-white p-6 text-left text-slate-900 shadow-xl
                   backdrop:bg-black/60 dark:bg-slate-900 dark:text-white"
    >
     <h2 id="login-title">Login</h2>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <label className="block">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className="mt-1 block w-full rounded-md border border-slate-400 px-3 py-2"
            />
          </label>

          <label className="block">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className="mt-1 block w-full rounded-md border border-slate-400 px-3 py-2"
            />
          </label>

          {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-md border border-slate-400 px-4 py-2"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-md bg-red-700 px-4 py-2 text-white"
            >
              Masuk
            </button>
          </div>
        </form>
    </dialog>
    </>
  )
}
