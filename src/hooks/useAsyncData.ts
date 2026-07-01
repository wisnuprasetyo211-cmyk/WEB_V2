import { useCallback, useEffect, useState } from "react";

export function useAsyncData<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
) {
  const [data, setData] = useState<T | null>(null);

  const reload = useCallback(() => {
    fetcher().then(setData);
  }, deps);

  useEffect(() => {
    let cancelled = false;
    fetcher().then((result) => {
      if (!cancelled) setData(result);
    });
    return () => {
      cancelled = true;
    };
  }, deps);

  return { data, reload };
}
