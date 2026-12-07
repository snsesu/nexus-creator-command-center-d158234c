// All fixtures in this file are DEMO data, shown with a visible DEMO badge in the UI.
export type Status = "online" | "idle" | "attention" | "disconnected";

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function series(points: number, base: number, spread: number, seed: number) {
  const r = seeded(seed);
  let v = base;
  return Array.from({ length: points }, (_, i) => {
    v = Math.max(0, v + (r() - 0.45) * spread);
    return { i, a: Math.round(v), b: Math.round(v * (0.55 + r() * 0.2)) };
  });
}

export const RANGES = { "24h": 24, "7d": 7, "30d": 30 } as const;
export type Range = keyof typeof RANGES;

export type Agent = {
  id: string;
  name: string;
  specialty: { fa: string; en: string };
  status: Status;
  task: { fa: string; en: string };
  model: string;
  lastActive: number; // minutes ago
  runs: number;
  success: number;
};

export const AGENTS: Agent[] = [
  { id: "a1", name: "Scout", specialty: { fa: "تحقیق و جمع‌آوری منابع", en: "Research & sourcing" }, status: "online", task: { fa: "جمع‌آوری منابع درباره کمربند کویپر", en: "Gathering sources on the Kuiper belt" }, model: "claude-sonnet-4.5", lastActive: 1, runs: 412, success: 97 },
  { id: "a2", name: "Quill", specialty: { fa: "نگارش اسکریپت", en: "Script writing" }, status: "online", task: { fa: "پیش‌نویس اسکریپت Atlas Minute #48", en: "Drafting Atlas Minute #48 script" }, model: "gpt-5", lastActive: 3, runs: 288, success: 94 },
  { id: "a3", name: "Prism", specialty: { fa: "تولید تصویر و تامبنیل", en: "Image & thumbnail generation" }, status: "idle", task: { fa: "در انتظار وظیفه", en: "Waiting for work" }, model: "gemini-2.5-flash-image", lastActive: 42, runs: 156, success: 91 },
  { id: "a4", name: "Cutter", specialty: { fa: "تدوین ویدیو", en: "Video editing" }, status: "attention", task: { fa: "رندر متوقف شد — حافظه ناکافی", en: "Render halted — out of memory" }, model: "local/ffmpeg-pipeline", lastActive: 18, runs: 97, success: 82 },
  { id: "a5", name: "Sentinel", specialty: { fa: "پایش کیفیت و بازبینی", en: "QA & review" }, status: "online", task: { fa: "بازبینی واقعیت‌های Creature Codex", en: "Fact-checking Creature Codex" }, model: "claude-opus-4.1", lastActive: 0, runs: 530, success: 99 },
  { id: "a6", name: "Relay", specialty: { fa: "اتوماسیون مرورگر", en: "Browser automation" }, status: "disconnected", task: { fa: "بک‌اند مرورگر متصل نیست", en: "Browser backend not connected" }, model: "opencode/agent", lastActive: 1440, runs: 0, success: 0 },
];

export type Job = {
  id: string;
  name: string;
  agent: string;
  status: "running" | "queued" | "done" | "failed";
  duration: number; // seconds
  at: number; // minutes ago
};

export const JOBS: Job[] = [
  { id: "J-2041", name: "atlas-48-script", agent: "Quill", status: "running", duration: 124, at: 2 },
  { id: "J-2040", name: "orbit-files-thumb", agent: "Prism", status: "queued", duration: 0, at: 4 },
  { id: "J-2039", name: "codex-factcheck", agent: "Sentinel", status: "running", duration: 312, at: 6 },
  { id: "J-2038", name: "atlas-47-render", agent: "Cutter", status: "failed", duration: 841, at: 19 },
  { id: "J-2037", name: "kuiper-research", agent: "Scout", status: "done", duration: 455, at: 34 },
  { id: "J-2036", name: "codex-voiceover", agent: "Quill", status: "done", duration: 98, at: 51 },
  { id: "J-2035", name: "orbit-12-script", agent: "Quill", status: "done", duration: 203, at: 77 },
  { id: "J-2034", name: "weekly-digest", agent: "Sentinel", status: "queued", duration: 0, at: 90 },
];

export type Activity = { id: string; kind: "agent" | "content" | "system" | "error"; fa: string; en: string; at: number };
export const ACTIVITY: Activity[] = [
  { id: "e1", kind: "agent", fa: "Sentinel بازبینی ۳ پیش‌نویس را تمام کرد", en: "Sentinel finished reviewing 3 drafts", at: 1 },
  { id: "e2", kind: "content", fa: "اسکریپت Orbit Files #12 برای بازبینی ارسال شد", en: "Orbit Files #12 script sent to review", at: 9 },
  { id: "e3", kind: "error", fa: "رندر Atlas Minute #47 ناموفق بود", en: "Atlas Minute #47 render failed", at: 19 },
  { id: "e4", kind: "system", fa: "اتوماسیون «خلاصه هفتگی» زمان‌بندی شد", en: "“Weekly digest” automation scheduled", at: 45 },
  { id: "e5", kind: "agent", fa: "Scout ۲۴ منبع جدید ثبت کرد", en: "Scout logged 24 new sources", at: 62 },
  { id: "e6", kind: "content", fa: "تامبنیل Creature Codex تأیید شد", en: "Creature Codex thumbnail approved", at: 130 },
];

export type Tool = {
  id: string;
  name: string;
  category: "ai" | "media" | "data" | "dev" | "publish";
  desc: { fa: string; en: string };
  state: "available" | "disabled" | "needs-config";
};

export const TOOLS: Tool[] = [
  { id: "t1", name: "OpenCode", category: "dev", desc: { fa: "سرویس کدنویسی محلی از طریق API", en: "Local coding agent via API" }, state: "needs-config" },
  { id: "t2", name: "Web Search", category: "data", desc: { fa: "جست‌وجوی وب برای تحقیق", en: "Web search for research" }, state: "available" },
  { id: "t3", name: "FFmpeg Pipeline", category: "media", desc: { fa: "برش، ترکیب و رندر ویدیو", en: "Trim, mux and render video" }, state: "available" },
  { id: "t4", name: "Image Generator", category: "ai", desc: { fa: "تولید تصویر از متن", en: "Text-to-image generation" }, state: "disabled" },
  { id: "t5", name: "Text-to-Speech", category: "ai", desc: { fa: "صداگذاری روایت", en: "Narration voiceover" }, state: "disabled" },
  { id: "t6", name: "YouTube Upload", category: "publish", desc: { fa: "آپلود دستی — نیازمند تأیید انسانی", en: "Manual upload — human approval required" }, state: "needs-config" },
  { id: "t7", name: "Sheets Export", category: "data", desc: { fa: "خروجی گرفتن گزارش‌ها", en: "Export reports" }, state: "disabled" },
  { id: "t8", name: "Git", category: "dev", desc: { fa: "نسخه‌بندی اسکریپت‌ها و پرامپت‌ها", en: "Version scripts and prompts" }, state: "available" },
  { id: "t9", name: "Browser (CDP)", category: "dev", desc: { fa: "کنترل مرورگر — بک‌اند لازم است", en: "Browser control — backend required" }, state: "needs-config" },
];

export type Skill = { id: string; name: string; desc: { fa: string; en: string }; uses: number };
export const SKILLS: Skill[] = [
  { id: "s1", name: "fact-check", desc: { fa: "تطبیق ادعاها با منابع معتبر", en: "Cross-check claims against sources" }, uses: 318 },
  { id: "s2", name: "hook-writer", desc: { fa: "نوشتن سه ثانیه اول جذاب", en: "Write a strong first 3 seconds" }, uses: 204 },
  { id: "s3", name: "thumbnail-brief", desc: { fa: "بریف بصری برای تامبنیل", en: "Visual brief for thumbnails" }, uses: 141 },
  { id: "s4", name: "shorts-cutdown", desc: { fa: "تبدیل ویدیوی بلند به شورت", en: "Cut long video into shorts" }, uses: 87 },
];

export type Channel = { id: string; name: string; niche: { fa: string; en: string }; hue: string; subs: number; seed: number };
export const CHANNELS: Channel[] = [
  { id: "atlas", name: "Atlas Minute", niche: { fa: "جغرافیا", en: "Geography" }, hue: "var(--chart-2)", subs: 48200, seed: 3 },
  { id: "orbit", name: "Orbit Files", niche: { fa: "فضا", en: "Space" }, hue: "var(--chart-1)", subs: 31900, seed: 7 },
  { id: "codex", name: "Creature Codex", niche: { fa: "حیات وحش و اقیانوس", en: "Wildlife & ocean" }, hue: "var(--chart-3)", subs: 22700, seed: 11 },
];

export const STAGES = ["ideas", "research", "script", "production", "review", "ready"] as const;
export type Stage = (typeof STAGES)[number];
export const STAGE_LABEL: Record<Stage, { fa: string; en: string }> = {
  ideas: { fa: "ایده‌ها", en: "Ideas" },
  research: { fa: "تحقیق", en: "Research" },
  script: { fa: "اسکریپت", en: "Script" },
  production: { fa: "تولید", en: "Production" },
  review: { fa: "بازبینی", en: "Review" },
  ready: { fa: "آماده انتشار", en: "Ready to publish" },
};

export type ContentItem = {
  id: string;
  channel: string;
  title: string;
  stage: Stage;
  review: "pending" | "approved" | "rejected" | "none";
};

export const CONTENT: ContentItem[] = [
  { id: "c1", channel: "atlas", title: "Why Chile is so long", stage: "script", review: "none" },
  { id: "c2", channel: "atlas", title: "The border that splits a library", stage: "review", review: "pending" },
  { id: "c3", channel: "atlas", title: "Islands that vanished", stage: "ideas", review: "none" },
  { id: "c4", channel: "orbit", title: "What's inside Europa", stage: "research", review: "none" },
  { id: "c5", channel: "orbit", title: "The loneliest probe", stage: "review", review: "pending" },
  { id: "c6", channel: "orbit", title: "A day on Venus", stage: "ready", review: "approved" },
  { id: "c7", channel: "codex", title: "Octopus camouflage, explained", stage: "production", review: "none" },
  { id: "c8", channel: "codex", title: "The deepest fish ever filmed", stage: "review", review: "pending" },
  { id: "c9", channel: "codex", title: "How whales sleep", stage: "ideas", review: "none" },
];

export type Workflow = {
  id: string;
  name: string;
  desc: { fa: string; en: string };
  cron: string;
  schedule: { fa: string; en: string };
  active: boolean;
  steps: number;
};
export const WORKFLOWS: Workflow[] = [
  { id: "w1", name: "daily-research-sweep", desc: { fa: "جمع‌آوری ایده و منابع برای هر سه کانال", en: "Collect ideas and sources for all three channels" }, cron: "0 7 * * *", schedule: { fa: "هر روز ساعت ۷:۰۰", en: "Daily at 07:00" }, active: true, steps: 4 },
  { id: "w2", name: "script-to-review", desc: { fa: "نگارش اسکریپت و ارسال به صف بازبینی", en: "Draft script and send to review queue" }, cron: "0 */6 * * *", schedule: { fa: "هر ۶ ساعت", en: "Every 6 hours" }, active: true, steps: 3 },
  { id: "w3", name: "thumbnail-batch", desc: { fa: "تولید گزینه‌های تامبنیل برای آیتم‌های آماده", en: "Generate thumbnail options for ready items" }, cron: "30 18 * * 1-5", schedule: { fa: "روزهای کاری ۱۸:۳۰", en: "Weekdays 18:30" }, active: false, steps: 2 },
  { id: "w4", name: "weekly-digest", desc: { fa: "گزارش هفتگی عملکرد کانال‌ها", en: "Weekly channel performance report" }, cron: "0 9 * * 1", schedule: { fa: "دوشنبه‌ها ۹:۰۰", en: "Mondays 09:00" }, active: true, steps: 5 },
];

export type Render = { id: string; title: string; ratio: string; hue: number; project: string };
export const RENDERS: Render[] = [
  { id: "r1", title: "Andes ridge at dusk", ratio: "16:9", hue: 210, project: "atlas" },
  { id: "r2", title: "Europa ice cracks", ratio: "1:1", hue: 285, project: "orbit" },
  { id: "r3", title: "Bioluminescent squid", ratio: "9:16", hue: 175, project: "codex" },
  { id: "r4", title: "Saturn ring shadow", ratio: "16:9", hue: 260, project: "orbit" },
  { id: "r5", title: "Fjord topography", ratio: "4:5", hue: 195, project: "atlas" },
  { id: "r6", title: "Mantis shrimp eye", ratio: "1:1", hue: 330, project: "codex" },
];

export const SERVICES = [
  { id: "web", name: "Web App", status: "online" as Status, latency: 42 },
  { id: "opencode", name: "OpenCode API", status: "disconnected" as Status, latency: 0 },
  { id: "browser", name: "Browser / CDP", status: "disconnected" as Status, latency: 0 },
  { id: "queue", name: "Job Queue (demo)", status: "online" as Status, latency: 12 },
  { id: "render", name: "Render Worker (demo)", status: "attention" as Status, latency: 380 },
  { id: "scheduler", name: "Scheduler (demo)", status: "idle" as Status, latency: 0 },
];

export function rangeLabels(range: Range, lang: "fa" | "en") {
  const n = RANGES[range];
  return Array.from({ length: n }, (_, i) =>
    range === "24h" ? `${String(i).padStart(2, "0")}:00` : lang === "fa" ? `روز ${i + 1}` : `D${i + 1}`,
  );
}

