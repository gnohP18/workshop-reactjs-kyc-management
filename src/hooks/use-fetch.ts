import { useCallback, useState } from 'react';
import type { ErrorObject } from '../shared/entities/error';

type Result<T> = { data?: T | null; loading: boolean; error?: ErrorObject };

export function useFetch<T>() {
  const [state, setState] = useState<Result<T>>({ loading: false });

  const run = useCallback(async (promiseFn: () => Promise<T>) => {
    setState({ loading: true });
    try {
      const res = await promiseFn();
      setState({ data: res.data ?? res, loading: false });
      return res;
    } catch (error) {
      const convertErr = error as ErrorObject
      setState({ loading: false, convertErr });
      throw error;
    }
  }, []);

  return { ...state, run };
}
