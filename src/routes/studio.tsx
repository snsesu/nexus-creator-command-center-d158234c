import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Creative Studio — NEXUS" },
      { name: "description", content: "Creative Studio in the NEXUS AI command center." },
      { property: "og:title", content: "Creative Studio — NEXUS" },
      { property: "og:description", content: "Creative Studio in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="استودیوی خلاق" en="Creative Studio" descFa="پروژه‌ها و رندرها" descEn="Projects and renders" />,
});
