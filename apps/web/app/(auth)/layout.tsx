import { getTranslations } from "next-intl/server";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations();
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-on-primary lg:flex">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-lg font-semibold">{t("brand.full")}</span>
        </div>
        <div className="max-w-md">
          <p className="text-3xl font-semibold leading-tight">{t("brand.tagline")}</p>
          <ul className="mt-8 space-y-2 text-sm opacity-90">
            <li>✓ {t("roadmap.accounts")}</li>
            <li>✓ {t("roadmap.sales")}</li>
            <li>✓ {t("roadmap.offline")}</li>
            <li>✓ {t("roadmap.payroll")}</li>
          </ul>
        </div>
        <p className="text-xs opacity-70">GST · e-Invoice · e-Way Bill · हिन्दी · English</p>
        <div aria-hidden className="absolute -right-24 -bottom-24 size-80 rounded-full bg-accent/30 blur-3xl" />
      </aside>
      <main className="flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between lg:justify-end">
          <span className="flex items-center gap-2 font-semibold lg:hidden"><Logo />{t("brand.name")}</span>
          <LanguageSwitch />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">{children}</div>
      </main>
    </div>
  );
}

function Logo() {
  return (
    <span aria-hidden className="grid size-9 place-items-center rounded-lg bg-accent text-lg font-bold text-white">व</span>
  );
}
