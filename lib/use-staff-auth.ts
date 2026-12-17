"use client";

import { useEffect, useRef, useState } from "react";

export type SessionStatus = "checking" | "signed-out" | "signed-in";

type GoogleCredentialResponse = { credential: string };

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: GoogleCredentialResponse) => void;
            auto_select?: boolean;
            hd?: string;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: string;
              size?: string;
              text?: string;
              shape?: string;
              width?: number;
              locale?: string;
            },
          ) => void;
          disableAutoSelect: () => void;
        };
      };
    };
  }
}

export const googleClientId =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() ?? "";

import { useI18n } from "./i18n/context";
type AuthError =
  | ""
  | "googleFailed"
  | "rejected"
  | "invalidSession"
  | "authNetwork"
  | "sessionError"
  | "sessionNetwork"
  | "signOutError";
export function useStaffAuth() {
  const [status, setStatus] = useState<SessionStatus>("checking");
  const [email, setEmail] = useState("");
  const { locale, messages } = useI18n();
  const [error, setError] = useState<AuthError>("");
  const [googleReady, setGoogleReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const googleInitializedRef = useRef(false);
  const signingInRef = useRef(false);
  const signInRef = useRef<(credential: string) => void>(() => {});

  signInRef.current = (credential) => {
    if (status !== "signed-out" || signingInRef.current) return;
    signingInRef.current = true;
    setBusy(true);
    setError("");
    void (async () => {
      try {
        const response = await fetch("/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ credential }),
          credentials: "same-origin",
          signal: AbortSignal.timeout(15_000),
        });
        if (!response.ok) {
          setError("rejected");
          return;
        }
        const body = await response.json();
        if (typeof body?.email !== "string" || !body.email.trim()) {
          setError("invalidSession");
          return;
        }
        setEmail(body.email);
        setStatus("signed-in");
      } catch {
        setError("authNetwork");
      } finally {
        signingInRef.current = false;
        setBusy(false);
      }
    })();
  };

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/auth/session", {
          credentials: "same-origin",
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          if (cancelled) return;
          if (response.status !== 401) setError("sessionError");
          setStatus("signed-out");
          return;
        }
        const body = await response.json();
        if (cancelled) return;
        if (typeof body?.email !== "string" || !body.email.trim()) {
          setError("invalidSession");
          setStatus("signed-out");
          return;
        }
        setEmail(body.email);
        setStatus("signed-in");
      } catch {
        if (!cancelled) {
          setError("sessionNetwork");
          setStatus("signed-out");
        }
      } finally {
        clearTimeout(timeout);
      }
    })();
    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const parent = buttonRef.current;
    const google = window.google?.accounts.id;
    if (
      status !== "signed-out" ||
      !googleClientId ||
      !googleReady ||
      !parent ||
      !google
    )
      return;
    if (!googleInitializedRef.current) {
      google.initialize({
        client_id: googleClientId,
        auto_select: false,
        hd: "student.chula.ac.th",
        callback: (response) => signInRef.current(response.credential),
      });
      googleInitializedRef.current = true;
    }
    parent.replaceChildren();
    google.renderButton(parent, {
      theme: "outline",
      size: "large",
      text: "signin_with",
      shape: "rectangular",
      width: 280,
      locale,
    });
    return () => parent.replaceChildren();
  }, [googleReady, status, locale]);

  const signOut = async () => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/sign-out", {
        method: "POST",
        credentials: "same-origin",
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) {
        setError("signOutError");
        return;
      }
      window.google?.accounts.id.disableAutoSelect();
      setEmail("");
      setStatus("signed-out");
    } catch {
      setError("signOutError");
    } finally {
      setBusy(false);
    }
  };

  return {
    status,
    email,
    error: error ? messages[error] : "",
    busy,
    buttonRef,
    setGoogleReady,
    setError,
    signOut,
  };
}
