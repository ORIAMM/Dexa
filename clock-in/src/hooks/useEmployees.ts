import { useEffect, useState } from 'react';
import { getEmployees } from '../lib/employees';
import type { Employee } from '../Component/Manage Page/manageData';

type EmployeesState = {
  employees: Employee[];
  status: 'loading' | 'ready' | 'error';
  error: string | null;
};

const loadingState: EmployeesState = { employees: [], status: 'loading', error: null };

export default function useEmployees() {
  const [state, setState] = useState<EmployeesState>(loadingState);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadEmployees() {
      try {
        const employees = await getEmployees(controller.signal);
        if (!controller.signal.aborted) setState({ employees, status: 'ready', error: null });
      } catch (error) {
        if (!controller.signal.aborted) {
          setState({
            employees: [],
            status: 'error',
            error: error instanceof Error ? error.message : 'Unable to load employees.',
          });
        }
      }
    }

    void loadEmployees();
    return () => controller.abort();
  }, [revision]);

  function refresh() {
    setState(loadingState);
    setRevision((previous) => previous + 1);
  }

  function replaceEmployee(employee: Employee) {
    setState((previous) => ({
      ...previous,
      employees: previous.employees.map((item) => item.id === employee.id ? employee : item),
    }));
  }

  return { ...state, refresh, replaceEmployee };
}
