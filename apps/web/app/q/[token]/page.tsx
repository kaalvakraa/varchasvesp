import { getTranslations } from "next-intl/server";
import { RfqAnswerForm, type PublicRfq } from "@/components/purchase/RfqAnswerForm";

const API_URL = process.env.API_URL ?? "http://localhost:4100";

async function load(token: string): Promise<PublicRfq | null> {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const res = await fetch(`${API_URL}/public/rfq/${token}`, { cache: "no-store" });
  return res.ok ? ((await res.json()) as PublicRfq) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ token: string }> }) {
  const s = await load((await params).token);
  const t = await getTranslations("rfqPublic");
  return { title: { absolute: s ? `${t("title")} ${s.number} · ${s.company}` : t("expiredTitle") }, robots: { index: false } };
}

/** A supplier's own page for answering one request for quotation: opens without signing in while the link is live, and shows only that request. */
export default async function RfqAnswerPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const s = await load(token);
  const t = await getTranslations("rfqPublic");
  if (!s) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-2 px-4 text-center">
        <h1 className="text-xl font-semibold">{t("expiredTitle")}</h1>
        <p className="text-muted">{t("expired")}</p>
      </main>
    );
  }
  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-4 py-6">
      <RfqAnswerForm token={token} rfq={s} />
    </main>
  );
}
