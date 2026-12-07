import { createFileRoute } from "@tanstack/react-router";
import { ComingPage } from "@/components/nexus/coming-page";

export const Route = createFileRoute("/content")({
  head: () => ({
    meta: [
      { title: "Content Factory — NEXUS" },
      { name: "description", content: "Content Factory in the NEXUS AI command center." },
      { property: "og:title", content: "Content Factory — NEXUS" },
      { property: "og:description", content: "Content Factory in the NEXUS AI command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingPage fa="کارخانه محتوا" en="Content Factory" descFa="سه کانال، فقط انتشار دستی" descEn="Three channels, manual publish only" />,
});
