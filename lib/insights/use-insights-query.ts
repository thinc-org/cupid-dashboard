"use client";

import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/lib/i18n/context";
type Failure = {
  kind: "http" | "invalid" | "timeout" | "network";
  message?: string;
};
/**
 * Fetches and validates an aggregate insights JSON endpoint with a 15-second
 * abort timeout and cancellation on unmount or URL change.
 */
export function useInsightsQuery<T>(
  url: string | null,
  parse: (body: unknown) => T | null,
  subject: string,
  onLoadingChange?: (loading: boolean) => void,
): { data: T | null; error: string; loading: boolean } {
  const { messages, locale } = useI18n();
  const [data, setData] = useState<T | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const error = failure
    ? subject +
      " · " +
      (locale === "en" && failure.message
        ? failure.message
        : messages[failure.kind])
    : "";
  const [loading, setLoading] = useState(false);
  const onLoadingChangeRef = useRef(onLoadingChange);
  onLoadingChangeRef.current = onLoadingChange;

  useEffect(() => {
    if (!url) {
      setLoading(false);
      onLoadingChangeRef.current?.(false);
      return;
    }

    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    setLoading(true);
    onLoadingChangeRef.current?.(true);
    setFailure(null);

    void (async () => {
      try {
        const response = await fetch(url, {
          credentials: "same-origin",
          signal: controller.signal,
        });
        let body: unknown = null;
        try {
          body = await response.json();
        } catch (err) {
          if (controller.signal.aborted) throw err;
        }
        if (!active) return;

        if (!response.ok) {
          const message =
            body &&
            typeof body === "object" &&
            "message" in body &&
            typeof body.message === "string"
              ? body.message
              : undefined;
          setData(null);
          setFailure({ kind: "http", message });
          return;
        }

        const parsed = parse(body);
        if (!parsed) {
          setData(null);
          setFailure({ kind: "invalid" });
          return;
        }
        setData(parsed);
      } catch {
        if (active) {
          setData(null);
          setFailure({
            kind: controller.signal.aborted ? "timeout" : "network",
          });
        }
      } finally {
        clearTimeout(timeout);
        if (active) {
          setLoading(false);
          onLoadingChangeRef.current?.(false);
        }
      }
    })();

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
      onLoadingChangeRef.current?.(false);
    };
  }, [url, parse]);

  return { data, error, loading };
}
