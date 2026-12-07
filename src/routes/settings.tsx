import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "System & Settings — NEXUS" },
      { name: "description", content: "System & Settings in the NEXUS AI command center." },
      { property: "og:title", content: "System & Settings — NEXUS" },
      { property: "og:description", content: "System & Settings in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="سیستم و تنظیمات" en="System & Settings" descFa="سلامت سرویس‌ها و تنظیمات" descEn="Service health and settings" />,
});
