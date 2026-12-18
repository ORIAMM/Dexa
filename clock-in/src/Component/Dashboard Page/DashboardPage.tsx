import { useOutletContext } from 'react-router';
import type { AuthUser } from '../Auth/RequireAuth';
import ProfileWidget from './ProfileWidget';
import AttendanceStatus from './AttendanceStatus';
import History from './History';

function handleCheckIn() {
  console.log('Check in diklik');
}

function handleCheckOut() {
  console.log('Check out diklik');
}

export default function DashboardPage() {
  const user = useOutletContext<AuthUser>();

  return (
    <>
      <h1 className="m-0! text-2xl! font-semibold! tracking-tight! text-accent! sm:text-3xl!">
        Dashboard
      </h1>

      <ProfileWidget email={user.email} role={user.role} />

      <AttendanceStatus onCheckIn={handleCheckIn} onCheckOut={handleCheckOut} />

      <History />
    </>
  );
}
