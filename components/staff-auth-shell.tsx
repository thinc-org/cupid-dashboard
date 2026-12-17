import { useI18n } from "@/lib/i18n/context";
import { LanguageSwitcher } from "./language-switcher";
import { DashboardGuideDialog } from "./insights/dashboard-guide-dialog";
import { BadgeCheck, Heart } from "lucide-react";
import type { RefObject } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { googleClientId, type SessionStatus } from "@/lib/use-staff-auth";

export function DashboardHeader({
  status,
  email,
  busy,
  onSignOut,
}: {
  status: SessionStatus;
  email: string;
  busy: boolean;
  onSignOut: () => Promise<void>;
}) {
  const { messages: m } = useI18n();
  const initialLetter = email.trim().charAt(0).toUpperCase() || "S";

  return (
    <header className="sticky top-0 z-40 border-b border-pink-100/80 bg-white/90 h-[68px] px-2 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-1">
        <div className="flex items-center gap-1 sm:gap-3">
          <div className="flex size-7 sm:size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#fb7185] to-[#f472b6] shadow-md shadow-pink-300/30">
            <Heart
              className="size-5 fill-white text-white"
              aria-hidden="true"
            />
          </div>
          <div>
            <span className="block font-black text-pink-600">CUpid</span>
            <h1 className="hidden lg:block text-base leading-tight font-bold tracking-tight text-slate-900">
              {m.analytics}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          {status === "signed-in" && <DashboardGuideDialog />}
          <LanguageSwitcher />
          {status === "signed-in" && (
            <>
              <div className="flex items-center gap-2 rounded-full border border-pink-100 bg-white p-1 sm:px-3 shadow-xs">
                <span className="flex size-5 items-center justify-center rounded-full bg-pink-100 text-xs font-bold text-[#db2777]">
                  {initialLetter}
                </span>
                <span className="hidden max-w-40 truncate text-xs font-medium text-slate-700 sm:block">
                  {email}
                </span>
                <BadgeCheck
                  className="hidden sm:block size-3.5 text-indigo-500"
                  aria-hidden="true"
                />
              </div>
              <Button
                className="max-sm:px-1.5"
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => void onSignOut()}
              >
                {busy ? m.signingOut : m.signOut}
              </Button>
            </>
          )}{" "}
        </div>
      </div>
    </header>
  );
}

export function StaffSignInCard({
  busy,
  buttonRef,
}: {
  busy: boolean;
  buttonRef: RefObject<HTMLDivElement | null>;
}) {
  const { messages: m } = useI18n();
  return (
    <Card className="mt-4">
      <CardContent className="space-y-4 pt-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{m.signIn}</h2>
          <p className="mt-1 text-sm text-slate-500">{m.authHint}</p>
        </div>
        {googleClientId ? (
          <div
            ref={buttonRef}
            className={busy ? "pointer-events-none opacity-50" : undefined}
            aria-busy={busy}
            inert={busy}
          />
        ) : (
          <p className="text-sm text-slate-500">{m.notConfigured}</p>
        )}
        {busy ? (
          <p className="text-sm text-slate-500" role="status">
            {m.signingIn}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
