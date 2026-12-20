import { useEffect, useRef, useState } from 'react';
import { updateEmployee } from '../../lib/employees';
import type { Employee, EmployeeFormInput, UpdateEmployeeInput } from './manageData';
import EmployeeForm from './EmployeeForm';

type ManageEmployeeDialogProps = {
  employee: Employee;
  onClose: () => void;
  onSaved: (employee: Employee) => void;
};

export default function ManageEmployeeDialog({ employee, onClose, onSaved }: ManageEmployeeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  async function handleUpdate(input: EmployeeFormInput) {
    if (submitting) return false;

    setError(null);
    setSubmitting(true);

    try {
      const changes: UpdateEmployeeInput = {};
      const profileFields = ['name', 'email', 'birthDate', 'division', 'position', 'workStart', 'workEnd'] as const;
      for (const field of profileFields) {
        if (input[field] !== employee[field]) changes[field] = input[field];
      }
      if (input.password) changes.password = input.password;

      const updatedEmployee = await updateEmployee(employee.id, changes);
      onSaved(updatedEmployee);
      return true;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to update employee.');
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  function closeDialog() {
    if (!submitting) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="manage-employee-heading"
      onCancel={(event) => { event.preventDefault(); closeDialog(); }}
      onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-3xl overflow-y-auto rounded-xl border border-neutral-200 bg-white p-0 text-left text-neutral-900 shadow-xl backdrop:bg-black/50 [color-scheme:light]"
    >
      <div className="p-4 sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="grid min-w-0 gap-1">
            <h2 id="manage-employee-heading" className="m-0! text-xl! font-semibold! tracking-tight! text-accent!">Manage Employee</h2>
            <p className="break-all text-sm text-neutral-500">{employee.email}</p>
          </div>
          <button type="button" aria-label="Close employee dialog" onClick={closeDialog} disabled={submitting} className="flex size-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-xl leading-none text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">×</button>
        </div>

        <EmployeeForm
          employee={employee}
          submitting={submitting}
          error={error}
          onSubmit={handleUpdate}
          secondaryAction={<button type="button" onClick={closeDialog} disabled={submitting} className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50">Cancel</button>}
        />
      </div>
    </dialog>
  );
}
