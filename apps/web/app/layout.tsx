import type { Metadata } from "next";
import {
  Anek_Bangla, Anek_Devanagari, Anek_Gujarati, Anek_Gurmukhi, Anek_Kannada, Anek_Malayalam, Anek_Odia, Anek_Tamil, Anek_Telugu, Inter,
} from "next/font/google";
import { cookies } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import "./globals.css";

// Inter sets Latin with tabular figures and a slashed zero for amounts and codes. Anek (Ek Type) carries
// each Indian script; Devanagari (which also carries ₹) loads up front, the others only when a page shows them.
const latin = Inter({ subsets: ["latin"], variable: "--font-inter" });
const devanagari = Anek_Devanagari({ subsets: ["devanagari"], variable: "--font-anek-devanagari", axes: ["wdth"] });
const gujarati = Anek_Gujarati({ subsets: ["gujarati"], variable: "--font-anek-gujarati", axes: ["wdth"], preload: false });
const bengali = Anek_Bangla({ subsets: ["bengali"], variable: "--font-anek-bangla", axes: ["wdth"], preload: false });
const tamil = Anek_Tamil({ subsets: ["tamil"], variable: "--font-anek-tamil", axes: ["wdth"], preload: false });
const telugu = Anek_Telugu({ subsets: ["telugu"], variable: "--font-anek-telugu", axes: ["wdth"], preload: false });
const kannada = Anek_Kannada({ subsets: ["kannada"], variable: "--font-anek-kannada", axes: ["wdth"], preload: false });
const malayalam = Anek_Malayalam({ subsets: ["malayalam"], variable: "--font-anek-malayalam", axes: ["wdth"], preload: false });
const gurmukhi = Anek_Gurmukhi({ subsets: ["gurmukhi"], variable: "--font-anek-gurmukhi", axes: ["wdth"], preload: false });
const oriya = Anek_Odia({ subsets: ["oriya"], variable: "--font-anek-odia", axes: ["wdth"], preload: false });
const indic = [gujarati, bengali, tamil, telugu, kannada, malayalam, gurmukhi, oriya];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("brand");
  return { title: { default: t("full"), template: `%s · ${t("name")}` }, description: t("tagline") };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  // The chosen theme is a cookie, applied on the server, so the first paint is already right
  // (no inline script needed). No cookie = follow the operating system via prefers-color-scheme.
  const saved = (await cookies()).get("vtheme")?.value;
  const theme = saved === "light" || saved === "dark" ? saved : undefined;
  return (
    <html lang={locale} data-theme={theme} className={[latin, devanagari, ...indic].map((f) => f.variable).join(" ")} suppressHydrationWarning>
      <body className="min-h-dvh font-sans antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
