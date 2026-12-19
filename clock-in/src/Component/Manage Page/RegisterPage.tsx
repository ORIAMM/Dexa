import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useOutletContext } from 'react-router';
import type { ManageContext } from './manageData';

const inputClass = 'min-w-0 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm font-normal text-neutral-900 outline-none focus:border-accent focus:ring-1 focus:ring-accent';
const labelClass = 'grid min-w-0 gap-1.5 text-sm font-medium text-neutral-700';

export default function RegisterPage() {
  const { employees, addEmployee } = useOutletContext<ManageContext>();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const employee = {
      name: String(data.get('name')).trim(),
      email: String(data.get('email')).trim().toLowerCase(),
      birthDate: String(data.get('birthDate')),
      division: String(data.get('division')).trim(),
      position: String(data.get('position')).trim(),
      workStart: String(data.get('workStart')),
      workEnd: String(data.get('workEnd')),
    };

    setMessage('');
    if (!employee.name || !employee.division || !employee.position) {
      setError('Please fill in the employee information.');
      return;
    }
    if (employees.some((item) => item.email.toLowerCase() === employee.email)) {
      setError('An employee with this email already exists.');
      return;
    }
    if (employee.workStart === employee.workEnd) {
      setError('Work start time and end time must be different.');
      return;
    }

    addEmployee(employee);
    setError('');
    setMessage('Employee added to the demo list. No login account has been created.');
    form.reset();
  }

  return (
    <section aria-labelledby="register-heading" className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="grid gap-1">
        <h2 id="register-heading" className="m-0! text-xl! font-semibold! tracking-tight! text-accent!">Register Employee</h2>
        <p className="text-sm text-neutral-500">Demo registration for a new employee. Changes are temporary.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6 xl:grid-cols-2">
        <fieldset className="grid min-w-0 content-start gap-4 rounded-lg border border-neutral-200 p-4 sm:grid-cols-2 sm:p-5">
          <legend className="px-1 text-sm font-semibold text-neutral-900">Personal information</legend>
          <label className={labelClass}>
            Full name
            <input name="name" autoComplete="name" placeholder="Full name" required className={inputClass} />
          </label>
          <label className={labelClass}>
            Date of birth
            <input name="birthDate" type="date" max={new Date().toLocaleDateString('en-CA')} required className={inputClass} />
          </label>
          <label className={labelClass}>
            Email
            <input name="email" type="email" autoComplete="off" placeholder="employee@example.test" required className={inputClass} />
          </label>
          <label className={labelClass}>
            Demo password
            <input name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} required className={inputClass} />
          </label>
        </fieldset>

        <fieldset className="grid min-w-0 content-start gap-4 rounded-lg border border-neutral-200 p-4 sm:grid-cols-2 sm:p-5">
          <legend className="px-1 text-sm font-semibold text-neutral-900">Employment information</legend>
          <label className={labelClass}>
            Division
            <input name="division" placeholder="e.g. Engineering" required className={inputClass} />
          </label>
          <label className={labelClass}>
            Position
            <input name="position" placeholder="e.g. Software Engineer" required className={inputClass} />
          </label>
          <label className={labelClass}>
            Work start
            <input name="workStart" type="time" defaultValue="08:00" required className={inputClass} />
          </label>
          <label className={labelClass}>
            Work end
            <input name="workEnd" type="time" defaultValue="17:00" required className={inputClass} />
          </label>
          <div className="grid gap-1 text-sm sm:col-span-2">
            <span className="font-medium text-neutral-700">Account role</span>
            <span className="w-fit rounded-md bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">Employee</span>
          </div>
        </fieldset>

        {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800 xl:col-span-2">{error}</p>}
        {message && <p role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-800 xl:col-span-2">{message}</p>}

        <div className="flex flex-wrap justify-end gap-3 border-t border-neutral-200 pt-4 xl:col-span-2">
          <Link to="../employees" className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-accent">View Employees</Link>
          <button type="submit" className="cursor-pointer rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Register Employee</button>
        </div>
      </form>
    </section>
  );
}
