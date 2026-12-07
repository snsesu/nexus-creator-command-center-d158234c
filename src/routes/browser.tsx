import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/browser")({
  head: () => ({
    meta: [
      { title: "Browser Center — NEXUS" },
      { name: "description", content: "Browser Center in the NEXUS AI command center." },
      { property: "og:title", content: "Browser Center — NEXUS" },
      { property: "og:description", content: "Browser Center in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="مرکز مرورگر" en="Browser Center" descFa="متصل نیست تا پیکربندی بک‌اند" descEn="Not connected until a backend is configured" />,
});
