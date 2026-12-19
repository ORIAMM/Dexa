import { useEffect, useState } from 'react';
import { getAttendanceHistory } from '../lib/attendance';
import type { AttendanceRecord } from '../lib/attendance';

type HistoryState = {
  userId: number | undefined;
  records: AttendanceRecord[];
  status: 'loading' | 'ready' | 'error';
  error: string | null;
};

function loadingHistory(userId?: number): HistoryState {
  return { userId, records: [], status: 'loading', error: null };
}

export default function useAttendanceHistory(userId?: number) {
  const [history, setHistory] = useState(() => loadingHistory(userId));
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadHistory() {
      try {
        const records = await getAttendanceHistory(userId, controller.signal);
        if (!controller.signal.aborted) {
          setHistory({ userId, records, status: 'ready', error: null });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setHistory({
            userId,
            records: [],
            status: 'error',
            error: error instanceof Error ? error.message : 'Unable to load attendance history.',
          });
        }
      }
    }

    void loadHistory();
    return () => controller.abort();
  }, [userId, revision]);

  function refresh() {
    setHistory(loadingHistory(userId));
    setRevision((previous) => previous + 1);
  }

  const current = history.userId === userId ? history : loadingHistory(userId);
  return { ...current, refresh };
}
