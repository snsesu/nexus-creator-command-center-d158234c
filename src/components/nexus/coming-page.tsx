import { Link } from "@tanstack/react-router";
import { Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/lib/prefs";
import { EmptyState, PageHeader } from "./kit";

export function ComingPage({ fa, en, descFa, descEn }: { fa: string; en: string; descFa: string; descEn: string }) {
  const { t } = usePrefs();
  return (
    <div>
      <PageHeader title={t(fa, en)} desc={t(descFa, descEn)} />
      <EmptyState
        icon={Construction}
        title={t("این بخش هنوز ساخته نشده است", "This section isn't built yet")}
        desc={t("ساختار صفحه آماده است؛ محتوای کامل در مرحله بعد اضافه می‌شود.", "The page exists; its full content comes in the next step.")}
        action={<Button asChild variant="outline"><Link to="/">{t("بازگشت به نمای کلی", "Back to overview")}</Link></Button>}
      />
    </div>
  );
}
