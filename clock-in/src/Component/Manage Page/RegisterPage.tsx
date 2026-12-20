import { useState } from 'react';
import { Link } from 'react-router';
import { registerEmployee } from '../../lib/employees';
import type { EmployeeFormInput } from './manageData';
import EmployeeForm from './EmployeeForm';

export default function RegisterPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister(input: EmployeeFormInput) {
    if (submitting) return false;

    setMessage(null);
    setError(null);
    setSubmitting(true);

    try {
      await registerEmployee({ ...input, password: input.password ?? '' });
      setMessage('Employee registered successfully. The account is ready to sign in.');
      return true;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to register employee.');
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="register-heading" className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6 grid gap-1">
        <h2 id="register-heading" className="m-0! text-xl! font-semibold! tracking-tight! text-accent!">Register Employee</h2>
        <p className="text-sm text-neutral-500">Create a new employee account and assign working hours.</p>
      </div>

      <EmployeeForm
        submitting={submitting}
        error={error}
        message={message}
        onSubmit={handleRegister}
        secondaryAction={<Link to="../employees" className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-accent">View Employees</Link>}
      />
    </section>
  );
}
