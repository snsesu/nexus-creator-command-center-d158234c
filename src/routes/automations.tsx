import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/automations")({
  head: () => ({
    meta: [
      { title: "Automations — NEXUS" },
      { name: "description", content: "Automations in the NEXUS AI command center." },
      { property: "og:title", content: "Automations — NEXUS" },
      { property: "og:description", content: "Automations in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="اتوماسیون‌ها" en="Automations" descFa="گردش‌کارها و زمان‌بندی" descEn="Workflows and schedules" />,
});
