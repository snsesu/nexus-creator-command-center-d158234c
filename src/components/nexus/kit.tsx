import type { ReactNode } from "react";
import { FlaskConical, Inbox, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefs } from "@/lib/prefs";
import type { Status } from "@/lib/demo-data";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function DemoBadge({ className }: { className?: string }) {
  const { t } = usePrefs();
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          tabIndex={0}
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-md border border-warning/30 bg-warning/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-warning",
            className,
          )}
        >
          <FlaskConical className="size-3" aria-hidden />
          Demo data
        </span>
      </TooltipTrigger>
      <TooltipContent>{t("داده نمونه — تا اتصال بک‌اند واقعی", "Sample data until a real backend is connected")}</TooltipContent>
    </Tooltip>
  );
}

const STATUS_STYLE: Record<Status, string> = {
  online: "text-success bg-success/10 border-success/25",
  idle: "text-muted-foreground bg-muted border-border",
  attention: "text-warning bg-warning/10 border-warning/30",
  disconnected: "text-destructive bg-destructive/10 border-destructive/25",
};
const DOT: Record<Status, string> = {
  online: "bg-success",
  idle: "bg-muted-foreground",
  attention: "bg-warning",
  disconnected: "bg-destructive",
};

export function StatusChip({ status, className }: { status: Status; className?: string }) {
  const { t } = usePrefs();
  const label: Record<Status, string> = {
    online: t("آنلاین", "Online"),
    idle: t("بیکار", "Idle"),
    attention: t("نیاز به توجه", "Needs attention"),
    disconnected: t("قطع", "Disconnected"),
  };
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium", STATUS_STYLE[status], className)}>
      <span className={cn("size-1.5 rounded-full", DOT[status], status === "online" && "animate-pulse")} aria-hidden />
      {label[status]}
    </span>
  );
}

export function PageHeader({ title, desc, actions, demo = true }: { title: string; desc?: string; actions?: ReactNode; demo?: boolean }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-[28px]">{title}</h1>
          {demo && <DemoBadge />}
        </div>
        {desc && <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{desc}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, icon: Icon, action, children, className, bodyClass }: { title?: ReactNode; icon?: LucideIcon; action?: ReactNode; children: ReactNode; className?: string; bodyClass?: string }) {
  return (
    <section className={cn("min-w-0 rounded-xl border bg-card text-card-foreground", className)}>
      {title && (
        <header className="flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
          <h2 className="flex min-w-0 items-center gap-2 text-sm font-semibold">
            {Icon && <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
            <span className="truncate">{title}</span>
          </h2>
          {action}
        </header>
      )}
      <div className={cn("p-4 sm:p-5", bodyClass)}>{children}</div>
    </section>
  );
}

export function EmptyState({ icon: Icon = Inbox, title, desc, action }: { icon?: LucideIcon; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-10 text-center">
      <div className="grid size-10 place-items-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-5" aria-hidden />
      </div>
      <p className="text-sm font-medium">{title}</p>
      {desc && <p className="max-w-sm text-xs text-muted-foreground">{desc}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function useAgo() {
  const { t, fmt } = usePrefs();
  return (min: number) => {
    if (min < 1) return t("همین حالا", "just now");
    if (min < 60) return t(`${fmt(min)} دقیقه پیش`, `${min}m ago`);
    if (min < 1440) return t(`${fmt(Math.round(min / 60))} ساعت پیش`, `${Math.round(min / 60)}h ago`);
    return t(`${fmt(Math.round(min / 1440))} روز پیش`, `${Math.round(min / 1440)}d ago`);
  };
}

export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-lg border bg-muted/50 p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-md px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
            value === o.value && "bg-background text-foreground shadow-xs",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
