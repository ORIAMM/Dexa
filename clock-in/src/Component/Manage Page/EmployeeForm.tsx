import type { FormEvent, ReactNode } from 'react';
import type { Employee, EmployeeFormInput } from './manageData';

const inputClass = 'min-w-0 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm font-normal text-neutral-900 outline-none focus:border-accent focus:ring-1 focus:ring-accent disabled:bg-neutral-100';
const labelClass = 'grid min-w-0 gap-1.5 text-sm font-medium text-neutral-700';

type EmployeeFormProps = {
  employee?: Employee;
  submitting: boolean;
  error: string | null;
  message?: string | null;
  onSubmit: (data: EmployeeFormInput) => Promise<boolean>;
  secondaryAction: ReactNode;
};

export default function EmployeeForm({ employee, submitting, error, message, onSubmit, secondaryAction }: EmployeeFormProps) {
  const editing = employee !== undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const password = String(data.get('password') ?? '');
    const input: EmployeeFormInput = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim().toLowerCase(),
      birthDate: String(data.get('birthDate') ?? ''),
      division: String(data.get('division') ?? '').trim(),
      position: String(data.get('position') ?? '').trim(),
      workStart: String(data.get('workStart') ?? ''),
      workEnd: String(data.get('workEnd') ?? ''),
      ...((!editing || password) ? { password } : {}),
    };

    const saved = await onSubmit(input);
    if (saved && !editing) form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className={`grid gap-5 ${editing ? 'md:grid-cols-2' : 'xl:grid-cols-2'}`}>
      <fieldset disabled={submitting} className="grid min-w-0 content-start gap-4 rounded-lg border border-neutral-200 p-4 sm:p-5">
        <legend className="px-1 text-sm font-semibold text-neutral-900">Personal information</legend>
        <div className={`grid gap-4 ${editing ? '' : 'sm:grid-cols-2'}`}>
          <label className={labelClass}>
            Full name
            <input name="name" autoComplete="name" defaultValue={employee?.name ?? ''} placeholder="Full name" maxLength={120} required className={inputClass} />
          </label>
          <label className={labelClass}>
            Date of birth
            <input name="birthDate" type="date" defaultValue={employee?.birthDate ?? ''} max={new Date().toLocaleDateString('en-CA')} required className={inputClass} />
          </label>
          <label className={labelClass}>
            Email
            <input name="email" type="email" autoComplete="off" defaultValue={employee?.email ?? ''} placeholder="employee@example.test" maxLength={254} required className={inputClass} />
          </label>
          <label className={labelClass}>
            {editing ? 'New password (optional)' : 'Password'}
            <input name="password" type="password" autoComplete="new-password" placeholder={editing ? 'Leave blank to keep password' : 'At least 8 characters'} minLength={8} maxLength={128} required={!editing} className={inputClass} />
          </label>
        </div>
      </fieldset>

      <fieldset disabled={submitting} className="grid min-w-0 content-start gap-4 rounded-lg border border-neutral-200 p-4 sm:p-5">
        <legend className="px-1 text-sm font-semibold text-neutral-900">Employment information</legend>
        <div className={`grid gap-4 ${editing ? '' : 'sm:grid-cols-2'}`}>
          <label className={labelClass}>
            Division
            <input name="division" defaultValue={employee?.division ?? ''} placeholder="e.g. Engineering" maxLength={100} required className={inputClass} />
          </label>
          <label className={labelClass}>
            Position
            <input name="position" defaultValue={employee?.position ?? ''} placeholder="e.g. Software Engineer" maxLength={100} required className={inputClass} />
          </label>
          <div className={`grid grid-cols-2 gap-3 ${editing ? '' : 'sm:col-span-2'}`}>
            <label className={labelClass}>
              Work start
              <input name="workStart" type="time" defaultValue={employee ? employee.workStart ?? '' : '08:00'} required className={inputClass} />
            </label>
            <label className={labelClass}>
              Work end
              <input name="workEnd" type="time" defaultValue={employee ? employee.workEnd ?? '' : '17:00'} required className={inputClass} />
            </label>
          </div>
          <div className={`grid gap-1 text-sm ${editing ? '' : 'sm:col-span-2'}`}>
            <span className="font-medium text-neutral-700">Account role</span>
            <span className="w-fit rounded-md bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">Employee</span>
          </div>
        </div>
      </fieldset>

      {error && <p role="alert" className={`rounded-md bg-red-50 p-3 text-sm text-red-800 ${editing ? 'md:col-span-2' : 'xl:col-span-2'}`}>{error}</p>}
      {message && <p role="status" className={`rounded-md bg-green-50 p-3 text-sm text-green-800 ${editing ? 'md:col-span-2' : 'xl:col-span-2'}`}>{message}</p>}

      <div className={`flex flex-wrap justify-end gap-3 border-t border-neutral-200 pt-4 ${editing ? 'md:col-span-2' : 'xl:col-span-2'}`}>
        {secondaryAction}
        <button type="submit" disabled={submitting} className="cursor-pointer rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50">
          {submitting ? 'Saving…' : editing ? 'Save Changes' : 'Register Employee'}
        </button>
      </div>
    </form>
  );
}
