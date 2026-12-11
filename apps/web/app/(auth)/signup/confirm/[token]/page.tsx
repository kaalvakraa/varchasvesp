import { getTranslations } from "next-intl/server";
import { ConfirmSignup } from "@/components/account/ConfirmSignup";

export async function generateMetadata() {
  return { title: (await getTranslations("auth"))("signupConfirmTitle") };
}

export default async function ConfirmSignupPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const t = await getTranslations("auth");
  return (
    <>
      <h1 className="text-[1.75rem] leading-tight font-semibold">{t("signupConfirmTitle")}</h1>
      <ConfirmSignup token={token} />
    </>
  );
}
