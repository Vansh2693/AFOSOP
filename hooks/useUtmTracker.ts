"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

const UTM_STORAGE_KEY = "afosop_utm_attribution";
const UTM_KEYS: (keyof UtmParams)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

const EMPTY_UTM: UtmParams = {};
const EMPTY_JSON = "{}";

function readUtmJson(): string {
  if (typeof window === "undefined") return EMPTY_JSON;

  let stored: UtmParams = {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as UtmParams;
    }
  } catch {
    stored = {};
  }

  const searchParams = new URLSearchParams(window.location.search);
  const incoming: UtmParams = {};
  let hasIncoming = false;

  for (const key of UTM_KEYS) {
    const value = searchParams.get(key)?.trim();
    if (value) {
      incoming[key] = value;
      hasIncoming = true;
    }
  }

  const merged = hasIncoming ? { ...stored, ...incoming } : stored;
  return JSON.stringify(merged);
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

/**
 * Captures UTM attribution parameters from the URL into sessionStorage
 * so YouTube and campaign traffic attribution attaches to every form submission.
 */
export function useUtmTracker() {
  const utmJson = useSyncExternalStore(
    subscribe,
    readUtmJson,
    () => EMPTY_JSON
  );

  let utm: UtmParams = EMPTY_UTM;
  try {
    utm = JSON.parse(utmJson) as UtmParams;
  } catch {
    utm = EMPTY_UTM;
  }

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (utmJson === EMPTY_JSON) return;
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, utmJson);
    } catch {
      // Ignore storage quota or private-browsing restrictions
    }
  }, [utmJson]);

  const formatSourceTag = useCallback(
    (fallbackChannel: string): string => {
      const parts: string[] = [fallbackChannel];
      if (utm.utm_source) parts.push(`src:${utm.utm_source}`);
      if (utm.utm_medium) parts.push(`med:${utm.utm_medium}`);
      if (utm.utm_campaign) parts.push(`cmp:${utm.utm_campaign}`);
      return parts.join(" | ");
    },
    [utm.utm_source, utm.utm_medium, utm.utm_campaign]
  );

  const hasUtm = Boolean(
    utm.utm_source || utm.utm_medium || utm.utm_campaign
  );

  return {
    utm,
    hasUtm,
    formatSourceTag,
  };
}
