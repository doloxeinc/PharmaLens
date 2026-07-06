import { useState, useMemo, useEffect } from "react";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const toCamel = (value) => value.replace(/_([a-z])/g, (_, char) => char.toUpperCase());

export const normalizeApiValue = (value) => {
  if (Array.isArray(value)) return value.map(normalizeApiValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, val]) => [toCamel(key), normalizeApiValue(val)]));
  }
  return value;
};

export const apiGet = async (path, params = {}) => {
  const url = new URL(path, API_BASE_URL);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  });
  const response = await fetch(url);
  if (!response.ok) throw new Error(`API request failed: ${response.status}`);
  return normalizeApiValue(await response.json());
};

export const useApiRows = (path, params = {}) => {
  const [rows, setRows] = useState([]);
  const paramsKey = JSON.stringify(params);
  const stableParams = useMemo(() => JSON.parse(paramsKey), [paramsKey]);
  useEffect(() => {
    let alive = true;
    apiGet(path, stableParams)
      .then(data => { if (alive) setRows(Array.isArray(data) ? data : []); })
      .catch(() => { if (alive) setRows([]); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, paramsKey]);
  return rows;
};
