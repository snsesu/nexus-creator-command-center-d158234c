import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: [
      { title: "Agents — NEXUS" },
      { name: "description", content: "Agents in the NEXUS AI command center." },
      { property: "og:title", content: "Agents — NEXUS" },
      { property: "og:description", content: "Agents in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="ایجنت‌ها" en="Agents" descFa="مدیریت و پایش ایجنت‌ها" descEn="Manage and monitor agents" />,
});
