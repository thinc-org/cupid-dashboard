import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/lib/i18n/types";
import { I18nProvider } from "@/lib/i18n/context";
import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import { cn } from "@/lib/utils";

const plusJakartaSans = localFont({
  src: "../assets/fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-latin",
  display: "swap",
});

const thai = localFont({
  src: "../assets/fonts/noto-sans-thai.woff2",
  variable: "--font-thai",
  display: "swap",
  weight: "400 700",
});
export const metadata: Metadata = {
  title: "CUpid Analytics & Insights",
  description:
    "Internal staff analytics dashboard for CUpid platform cohort health, demographics, and deck insights.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const locale =
    (await cookies()).get(LOCALE_COOKIE)?.value === "th" ? "th" : "en";
  return (
    <html
      lang={locale}
      className={cn("font-sans", plusJakartaSans.variable, thai.variable)}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <I18nProvider initialLocale={locale}>{children}</I18nProvider>
      </body>
    </html>
  );
}
