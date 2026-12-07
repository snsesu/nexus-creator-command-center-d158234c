import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — NEXUS" },
      { name: "description", content: "Analytics in the NEXUS AI command center." },
      { property: "og:title", content: "Analytics — NEXUS" },
      { property: "og:description", content: "Analytics in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="تحلیل‌ها" en="Analytics" descFa="عملکرد کانال‌ها" descEn="Channel performance" />,
});
