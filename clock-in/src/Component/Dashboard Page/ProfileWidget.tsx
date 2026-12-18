import defaultAvatar from '../../assets/DefaultAvatar.png';
import type { AuthUser } from '../Auth/RequireAuth';

type ProfileWidgetProps = {
  name?: string;
  email?: string;
  photoUrl?: string | null;
  role?: AuthUser['role'];
};

export default function ProfileWidget({
  name,
  email,
  photoUrl,
  role = 'employee',
}: ProfileWidgetProps) {
  return (
    <section aria-label="Profil pengguna" className="flex min-w-0 items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      <img
        src={photoUrl || defaultAvatar}
        alt=""
        className="size-12 shrink-0 rounded-full bg-neutral-100 object-contain sm:size-14"
      />

      <div className="min-w-0 flex-1">
        <p className="wrap-break-word text-base font-semibold text-neutral-900">{name || email || 'Nama pengguna'}</p>
        <p className="mt-1 text-sm text-neutral-500">
          {role === 'supervisor' ? 'Supervisor' : 'Employee'}
        </p>
      </div>
    </section>
  );
}
