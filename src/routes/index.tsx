import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Activity, AlertTriangle, Bot, Boxes, CheckCircle2, Clapperboard, Cpu, ListTodo, MessageSquareCode, Plus, Search, Server, Workflow, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DemoBadge, EmptyState, Panel, Segmented, StatusChip, useAgo } from "@/components/nexus/kit";
import { Sparkline, TrendChart } from "@/components/nexus/charts";
import { usePrefs } from "@/lib/prefs";
import { ACTIVITY, AGENTS, JOBS, RANGES, SERVICES, TOOLS, series, rangeLabels, type Job, type Range } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — NEXUS" },
      { name: "description", content: "Live overview of agents, tools, jobs and outputs in the NEXUS AI command center." },
      { property: "og:title", content: "Overview — NEXUS" },
      { property: "og:description", content: "Live overview of agents, tools, jobs and outputs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Overview,
});

const JOB_STYLE: Record<Job["status"], string> = {
  running: "text-cyan bg-cyan/10 border-cyan/25",
  queued: "text-muted-foreground bg-muted border-border",
  done: "text-success bg-success/10 border-success/25",
  failed: "text-destructive bg-destructive/10 border-destructive/25",
};

function Overview() {
  const { t, fmt, lang } = usePrefs();
  const ago = useAgo();
  const [range, setRange] = useState<Range>("7d");
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | Job["status"]>("all");
  const [queue, setQueue] = useState(JOBS.filter((j) => j.status !== "done"));

  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(id);
  }, [range]);

  const data = useMemo(() => {
    const labels = rangeLabels(range, lang);
    const seed = range === "24h" ? 1 : range === "7d" ? 2 : 5;
    return series(labels.length, 40, 18, seed).map((p, i) => ({ label: labels[i] ?? "", a: p.a, b: p.b }));
  }, [range, lang]);

  const jobs = JOBS.filter((j) => (status === "all" || j.status === status) && (j.name + j.agent + j.id).toLowerCase().includes(q.toLowerCase()));
  const statusLabel: Record<Job["status"], string> = { running: t("در حال اجرا", "Running"), queued: t("در صف", "Queued"), done: t("انجام شد", "Done"), failed: t("ناموفق", "Failed") };

  const kpis = [
    { icon: Bot, label: t("ایجنت‌های فعال", "Active agents"), value: AGENTS.filter((a) => a.status === "online").length, delta: "+1", spark: [2, 3, 3, 2, 4, 3, 3] },
    { icon: Boxes, label: t("ابزارهای در دسترس", "Available tools"), value: TOOLS.filter((x) => x.state === "available").length, delta: "0", spark: [3, 3, 3, 3, 3, 3, 3] },
    { icon: ListTodo, label: t("کارهای در صف", "Queued jobs"), value: queue.length, delta: "-2", spark: [9, 8, 7, 8, 6, 5, queue.length] },
    { icon: CheckCircle2, label: t("خروجی‌های تکمیل‌شده", "Completed outputs"), value: data.reduce((s, p) => s + p.b, 0), delta: "+12%", spark: data.slice(-8).map((p) => p.b) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted-foreground" dir="ltr">MON · 07 DEC 2026</p>
          <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{t("صبح بخیر، Sali", "Good morning, Sali")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t("۳ ایجنت مشغول کارند و ۳ پیش‌نویس منتظر بازبینی شماست.", "3 agents are working and 3 drafts are waiting for your review.")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline"><Link to="/content"><CheckCircle2 /> {t("بازبینی پیش‌نویس‌ها", "Review drafts")}</Link></Button>
          <Button asChild><Link to="/chat"><MessageSquareCode /> {t("گفت‌وگوی جدید", "New chat")}</Link></Button>
        </div>
      </div>

      {/* Live status strip */}
      <div className="flex gap-2 overflow-x-auto rounded-xl border bg-card/60 p-2" aria-label={t("وضعیت سیستم", "System status")}>
        {SERVICES.map((s) => (
          <div key={s.id} className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-xs">
            <span className="font-medium">{s.name}</span>
            <StatusChip status={s.status} />
          </div>
        ))}
        <DemoBadge className="ms-auto self-center" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="group rounded-xl border bg-card p-4 transition-colors hover:border-primary/40">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground"><k.icon className="size-4" />{k.label}</span>
              <DemoBadge />
            </div>
            <div className="mt-3 flex items-end justify-between gap-4">
              {loading ? <Skeleton className="h-9 w-20" /> : <span className="num font-display text-3xl font-semibold">{fmt(k.value)}</span>}
              <span className="num font-mono text-xs text-muted-foreground" dir="ltr">{k.delta}</span>
            </div>
            <div className="mt-2"><Sparkline data={k.spark} /></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          icon={Activity}
          title={<span className="flex items-center gap-2">{t("خروجی و توان پردازش", "Throughput & outputs")} <DemoBadge /></span>}
          action={<Segmented label={t("بازه زمانی", "Time range")} value={range} onChange={setRange} options={(["24h", "7d", "30d"] as const).map((r) => ({ value: r, label: r }))} />}
        >
          {loading ? <Skeleton className="h-[260px] w-full" /> : <TrendChart data={data} aLabel={t("کارهای اجراشده", "Jobs run")} bLabel={t("خروجی‌ها", "Outputs")} />}
          <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-chart-1" />{t("کارهای اجراشده", "Jobs run")}</span>
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded border-t border-dashed border-chart-2" />{t("خروجی‌ها", "Outputs")}</span>
          </div>
        </Panel>

        <Panel icon={Zap} title={t("فعالیت‌ها", "Activity")} action={<DemoBadge />} bodyClass="p-0 sm:p-0">
          <ol className="relative space-y-0 px-4 py-3 sm:px-5">
            {ACTIVITY.map((a) => (
              <li key={a.id} className="relative flex gap-3 pb-4 last:pb-0">
                <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", a.kind === "error" ? "bg-destructive" : a.kind === "agent" ? "bg-primary" : a.kind === "content" ? "bg-cyan" : "bg-muted-foreground")} />
                <div className="min-w-0">
                  <p className="text-sm">{t(a.fa, a.en)}</p>
                  <p className="text-xs text-muted-foreground">{ago(a.at)}</p>
                </div>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Panel icon={Server} title={t("سلامت سیستم", "System health")} action={<DemoBadge />}>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Cpu, l: "CPU", v: 38 },
              { icon: Server, l: t("حافظه", "Memory"), v: 71 },
              { icon: ListTodo, l: t("صف", "Queue"), v: 24 },
              { icon: AlertTriangle, l: t("خطا", "Errors"), v: 6 },
            ].map((m) => (
              <div key={m.l} className="rounded-lg border bg-muted/30 p-3">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><m.icon className="size-3.5" />{m.l}</p>
                <p className="num mt-1 font-display text-xl font-semibold">{fmt(m.v)}{t("٪", "%")}</p>
                <div className="mt-2 h-1 rounded-full bg-muted"><div className={cn("h-1 rounded-full", m.v > 65 ? "bg-warning" : "bg-primary")} style={{ width: `${m.v}%` }} /></div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel icon={ListTodo} title={t("صف کارها", "Task queue")} action={<DemoBadge />}>
          {queue.length === 0 ? (
            <EmptyState title={t("صف خالی است", "Queue is empty")} desc={t("کار جدیدی در انتظار نیست.", "Nothing is waiting to run.")} />
          ) : (
            <ul className="space-y-2">
              {queue.map((j) => (
                <li key={j.id} className="flex items-center gap-3 rounded-lg border px-3 py-2">
                  <span className={cn("rounded border px-1.5 py-0.5 text-[10px] font-medium", JOB_STYLE[j.status])}>{statusLabel[j.status]}</span>
                  <span className="min-w-0 flex-1 truncate font-mono text-xs">{j.name}</span>
                  <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => { setQueue((qq) => qq.filter((x) => x.id !== j.id)); toast.success(t(`${j.id} از صف حذف شد`, `${j.id} removed from queue`)); }}>
                    {t("حذف", "Dismiss")}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel icon={Plus} title={t("اقدامات سریع", "Quick actions")}>
          <div className="grid grid-cols-2 gap-2">
            {[
              { to: "/chat" as const, icon: MessageSquareCode, l: t("گفت‌وگو", "Chat") },
              { to: "/agents" as const, icon: Bot, l: t("اجرای ایجنت", "Run agent") },
              { to: "/studio" as const, icon: Clapperboard, l: t("تولید تصویر", "New render") },
              { to: "/automations" as const, icon: Workflow, l: t("اتوماسیون", "Automation") },
            ].map((a) => (
              <Link key={a.to} to={a.to} className="flex flex-col gap-2 rounded-lg border bg-muted/30 p-3 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-accent">
                <a.icon className="size-4 text-primary" />
                {a.l}
              </Link>
            ))}
          </div>
        </Panel>
      </div>

      <Panel
        icon={ListTodo}
        title={<span className="flex items-center gap-2">{t("کارهای اخیر", "Recent jobs")} <DemoBadge /></span>}
        action={
          <div className="flex gap-2">
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute start-2.5 top-2.5 size-4 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("جست‌وجو…", "Search…")} className="h-9 w-48 ps-8" aria-label={t("جست‌وجوی کارها", "Search jobs")} />
            </div>
            <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
              <SelectTrigger className="h-9 w-32" aria-label={t("فیلتر وضعیت", "Status filter")}><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("همه", "All")}</SelectItem>
                {(Object.keys(statusLabel) as Job["status"][]).map((s) => <SelectItem key={s} value={s}>{statusLabel[s]}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        }
        bodyClass="p-0 sm:p-0"
      >
        <div className="p-3 sm:hidden">
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("جست‌وجو…", "Search…")} aria-label={t("جست‌وجوی کارها", "Search jobs")} />
        </div>
        {jobs.length === 0 ? (
          <div className="p-4"><EmptyState icon={Search} title={t("کاری پیدا نشد", "No jobs match")} desc={t("فیلترها را تغییر دهید.", "Try changing the filters.")} /></div>
        ) : (
          <>
            <table className="hidden w-full text-sm md:table">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b">
                  {[t("شناسه", "ID"), t("کار", "Job"), t("ایجنت", "Agent"), t("وضعیت", "Status"), t("مدت", "Duration"), t("زمان", "When")].map((h) => <th key={h} className="px-5 py-2.5 text-start font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id} className="border-b last:border-0 hover:bg-muted/40">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{j.id}</td>
                    <td className="px-5 py-3 font-mono text-xs">{j.name}</td>
                    <td className="px-5 py-3">{j.agent}</td>
                    <td className="px-5 py-3"><span className={cn("rounded border px-1.5 py-0.5 text-[11px] font-medium", JOB_STYLE[j.status])}>{statusLabel[j.status]}</span></td>
                    <td className="num px-5 py-3 font-mono text-xs">{j.duration ? `${Math.floor(j.duration / 60)}m ${j.duration % 60}s` : "—"}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{ago(j.at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="divide-y md:hidden">
              {jobs.map((j) => (
                <li key={j.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs">{j.name}</p>
                    <p className="text-xs text-muted-foreground">{j.agent} · {ago(j.at)}</p>
                  </div>
                  <span className={cn("shrink-0 rounded border px-1.5 py-0.5 text-[11px] font-medium", JOB_STYLE[j.status])}>{statusLabel[j.status]}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Panel>
    </div>
  );
}
