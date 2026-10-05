import type { Metadata } from "next";
import {
  Inter, Noto_Sans_Bengali, Noto_Sans_Devanagari, Noto_Sans_Gujarati, Noto_Sans_Gurmukhi, Noto_Sans_Kannada, Noto_Sans_Malayalam, Noto_Sans_Oriya,
  Noto_Sans_Tamil, Noto_Sans_Telugu,
} from "next/font/google";
import { cookies } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", weight: ["400", "500", "600", "700"] });
// Other Indian scripts: not preloaded, so a browser fetches one only when a page shows that script.
const gujarati = Noto_Sans_Gujarati({ subsets: ["gujarati"], variable: "--font-gujarati", weight: ["400", "500", "600", "700"], preload: false });
const bengali = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-bengali", weight: ["400", "500", "600", "700"], preload: false });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-tamil", weight: ["400", "500", "600", "700"], preload: false });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu", weight: ["400", "500", "600", "700"], preload: false });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], variable: "--font-kannada", weight: ["400", "500", "600", "700"], preload: false });
const malayalam = Noto_Sans_Malayalam({ subsets: ["malayalam"], variable: "--font-malayalam", weight: ["400", "500", "600", "700"], preload: false });
const gurmukhi = Noto_Sans_Gurmukhi({ subsets: ["gurmukhi"], variable: "--font-gurmukhi", weight: ["400", "500", "600", "700"], preload: false });
const oriya = Noto_Sans_Oriya({ subsets: ["oriya"], variable: "--font-oriya", weight: ["400", "500", "600", "700"], preload: false });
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
    <html lang={locale} data-theme={theme} className={[inter, devanagari, ...indic].map((f) => f.variable).join(" ")} suppressHydrationWarning>
      <body className="min-h-dvh font-sans antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
