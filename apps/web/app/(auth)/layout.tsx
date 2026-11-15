import { BadgeCheck, CloudOff, IndianRupee, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LanguageList } from "@/components/LanguageList";
import { LanguageSwitch } from "@/components/LanguageSwitch";

/**
 * Sign-in, sign-up and recovery: a dark aurora story panel with frosted glass cards on the left, and the form on a
 * soft-UI card on the right. Phones get the form alone, on the same calm canvas as the app.
 */
export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations();
  const points = [
    { icon: IndianRupee, text: t("roadmap.accounts") },
    { icon: BadgeCheck, text: t("roadmap.sales") },
    { icon: CloudOff, text: t("roadmap.offline") },
    { icon: Users, text: t("roadmap.payroll") },
  ];
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <aside className="cover margin-rule relative hidden flex-col justify-between gap-12 overflow-hidden px-12 py-10 lg:flex xl:px-16">
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_30%_30%,black,transparent_75%)]" />
        <div className="relative flex items-center gap-3">
          <Logo />
          <span className="wordmark text-lg font-semibold">{t("brand.full")}</span>
        </div>
        <div className="relative flex max-w-xl flex-col gap-8">
          <p className="text-[2.9rem] leading-[1.06] font-bold tracking-tight text-balance [font-variation-settings:'wdth'_118]">{t("brand.tagline")}</p>
          <ul className="grid grid-cols-2 gap-3">
            {points.map((p) => (
              <li key={p.text} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-4 text-[0.9375rem] text-white/90 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] backdrop-blur-xl">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/15 ring-1 ring-white/20"><p.icon className="size-4" aria-hidden /></span>
                <span className="pt-1 leading-snug">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative"><LanguageList label={t("common.language")} /></div>
      </aside>
      <main className="flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between lg:justify-end">
          <span className="flex items-center gap-2.5 font-semibold lg:hidden"><Logo /><span className="wordmark">{t("brand.name")}</span></span>
          <LanguageSwitch />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <div className="neu rounded-3xl p-7 sm:p-9">{children}</div>
        </div>
      </main>
    </div>
  );
}

function Logo() {
  return (
    <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-grad-brand text-lg font-semibold text-white shadow-[0_8px_22px_-6px_rgb(91_94_240/0.75),inset_0_1px_0_rgb(255_255_255/0.35)]">
      व
    </span>
  );
}
