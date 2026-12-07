import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "Tools & Skills — NEXUS" },
      { name: "description", content: "Tools & Skills in the NEXUS AI command center." },
      { property: "og:title", content: "Tools & Skills — NEXUS" },
      { property: "og:description", content: "Tools & Skills in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="ابزارها و مهارت‌ها" en="Tools & Skills" descFa="ابزارها و مهارت‌های در دسترس" descEn="Available tools and skills" />,
});
