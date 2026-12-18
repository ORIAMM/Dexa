import { Navigate, useOutletContext } from 'react-router';
import type { AuthUser } from '../Auth/RequireAuth';

export default function ManagePage() {
  const user = useOutletContext<AuthUser>();

  if (user.role !== 'supervisor') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <>
      <h1 className="m-0! text-2xl! font-semibold! tracking-tight! text-accent! sm:text-3xl!">
        Manage
      </h1>

      <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
        <h2 className="m-0! text-lg! font-semibold! tracking-normal! text-accent!">
          Employee Management
        </h2>
        <p className="mt-3 text-sm text-neutral-600">
          Pengelolaan data karyawan dan monitoring absensi belum tersedia.
        </p>
      </section>
    </>
  );
}
