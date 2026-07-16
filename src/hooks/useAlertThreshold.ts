"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "aqm_alert_threshold";
const DEFAULT_THRESHOLD = 100;

export function useAlertThreshold() {
  const [threshold, setThresholdState] = useState<number>(DEFAULT_THRESHOLD);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = parseInt(raw, 10);
      if (!isNaN(parsed)) setThresholdState(parsed);
    }
  }, []);

  const setThreshold = useCallback((value: number) => {
    setThresholdState(value);
    localStorage.setItem(STORAGE_KEY, String(value));
  }, []);

  return { threshold, setThreshold };
}
