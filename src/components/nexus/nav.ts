import type { LucideIcon } from "lucide-react";
import { Activity, Bot, Boxes, Clapperboard, Factory, Globe, LayoutDashboard, MessageSquareCode, Settings2, Workflow } from "lucide-react";

export type NavPath = "/" | "/chat" | "/agents" | "/tools" | "/studio" | "/content" | "/browser" | "/automations" | "/analytics" | "/settings";
export type NavItem = { to: NavPath; icon: LucideIcon; fa: string; en: string };
export type NavGroup = { group: { fa: string; en: string }; items: NavItem[] };

export const NAV: NavGroup[] = [
  {
    group: { fa: "فرماندهی", en: "Command" },
    items: [
      { to: "/", icon: LayoutDashboard, fa: "نمای کلی", en: "Overview" },
      { to: "/chat", icon: MessageSquareCode, fa: "گفت‌وگوی OpenCode", en: "OpenCode Chat" },
      { to: "/agents", icon: Bot, fa: "ایجنت‌ها", en: "Agents" },
      { to: "/tools", icon: Boxes, fa: "ابزارها و مهارت‌ها", en: "Tools & Skills" },
    ],
  },
  {
    group: { fa: "تولید", en: "Production" },
    items: [
      { to: "/studio", icon: Clapperboard, fa: "استودیوی خلاق", en: "Creative Studio" },
      { to: "/content", icon: Factory, fa: "کارخانه محتوا", en: "Content Factory" },
      { to: "/browser", icon: Globe, fa: "مرکز مرورگر", en: "Browser Center" },
      { to: "/automations", icon: Workflow, fa: "اتوماسیون‌ها", en: "Automations" },
    ],
  },
  {
    group: { fa: "پایش", en: "Insight" },
    items: [
      { to: "/analytics", icon: Activity, fa: "تحلیل‌ها", en: "Analytics" },
      { to: "/settings", icon: Settings2, fa: "سیستم و تنظیمات", en: "System & Settings" },
    ],
  },
];

export const NAV_FLAT: NavItem[] = NAV.flatMap((g) => g.items);
