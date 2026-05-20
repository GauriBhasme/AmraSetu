/* eslint-disable react-hooks/exhaustive-deps, react-hooks/use-memo */
import { useCallback, useEffect, useState } from "react";

export const useApiResource = (loader, deps = [], fallback = []) => {
  const [data, setData] = useState(fallback);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await loader();
      setData(response.data || fallback);
      setPagination(response.pagination || null);
    } catch (apiError) {
      setData(fallback);
      setError(apiError.message || "Unable to load data");
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { data, pagination, loading, error, reload: load };
};
