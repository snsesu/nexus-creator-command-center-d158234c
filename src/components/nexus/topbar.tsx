import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, ChevronLeft, ChevronRight, Command as CmdIcon, Languages, Moon, Plus, Search, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { usePrefs } from "@/lib/prefs";
import { ACTIVITY, AGENTS } from "@/lib/demo-data";
import { NAV_FLAT } from "./nav";
import { DemoBadge, useAgo } from "./kit";

export function Topbar() {
  const { t, lang, setLang, theme, setTheme, dir } = usePrefs();
  const path = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const ago = useAgo();
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);
  const current = NAV_FLAT.find((n) => (n.to === "/" ? path === "/" : path.startsWith(n.to)));
  const Sep = dir === "rtl" ? ChevronLeft : ChevronRight;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (to: string) => { setOpen(false); void navigate({ to }); };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/85 px-3 backdrop-blur sm:px-4">
      <SidebarTrigger aria-label={t("باز و بسته کردن منو", "Toggle navigation")} />
      <nav aria-label="breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
        <Link to="/" className="hidden font-mono text-xs tracking-widest text-muted-foreground hover:text-foreground sm:inline">NEXUS</Link>
        <Sep className="hidden size-3.5 text-muted-foreground sm:block" aria-hidden />
        <span className="truncate font-medium">{current ? t(current.fa, current.en) : ""}</span>
      </nav>

      <button
        onClick={() => setOpen(true)}
        className="ms-auto flex h-9 items-center gap-2 rounded-lg border bg-muted/40 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted md:w-72"
        aria-label={t("جست‌وجو و فرمان‌ها", "Search and commands")}
      >
        <Search className="size-4" />
        <span className="hidden md:inline">{t("جست‌وجو یا اجرای فرمان…", "Search or run a command…")}</span>
        <kbd className="ms-auto hidden items-center gap-0.5 rounded border bg-background px-1.5 font-mono text-[10px] md:flex" dir="ltr"><CmdIcon className="size-3" />K</kbd>
      </button>

      <Popover onOpenChange={(o) => o && setRead(true)}>
        <Tooltip>
          <TooltipTrigger asChild>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label={t("اعلان‌ها", "Notifications")}>
                <Bell />
                {!read && <span className="absolute end-2 top-2 size-2 rounded-full bg-primary ring-2 ring-background" />}
              </Button>
            </PopoverTrigger>
          </TooltipTrigger>
          <TooltipContent>{t("اعلان‌ها", "Notifications")}</TooltipContent>
        </Tooltip>
        <PopoverContent align="end" className="w-80 p-0">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <p className="text-sm font-semibold">{t("اعلان‌ها", "Notifications")}</p>
            <DemoBadge />
          </div>
          <ul className="max-h-80 divide-y overflow-auto">
            {ACTIVITY.slice(0, 5).map((a) => (
              <li key={a.id} className="px-4 py-3 text-sm">
                <p>{t(a.fa, a.en)}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{ago(a.at)}</p>
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t("تغییر پوسته", "Toggle theme")}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{t("تغییر پوسته", "Toggle theme")}</TooltipContent>
      </Tooltip>

      <Button variant="outline" size="sm" className="gap-1.5 font-mono text-xs" onClick={() => setLang(lang === "fa" ? "en" : "fa")} aria-label={lang === "fa" ? "Switch to English" : "تغییر به فارسی"}>
        <Languages className="size-4" />
        {lang === "fa" ? "EN" : "فا"}
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder={t("صفحه، ایجنت یا فرمان را جست‌وجو کنید…", "Search pages, agents or commands…")} />
        <CommandList>
          <CommandEmpty>{t("نتیجه‌ای یافت نشد.", "No results found.")}</CommandEmpty>
          <CommandGroup heading={t("صفحات", "Pages")}>
            {NAV_FLAT.map((n) => (
              <CommandItem key={n.to} value={`${n.en} ${n.fa}`} onSelect={() => go(n.to)}>
                <n.icon /> {t(n.fa, n.en)}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading={t("فرمان‌ها", "Commands")}>
            <CommandItem value="new chat گفتگو" onSelect={() => go("/chat")}><Plus /> {t("گفت‌وگوی جدید", "New chat")}</CommandItem>
            <CommandItem value="theme پوسته" onSelect={() => { setTheme(theme === "dark" ? "light" : "dark"); setOpen(false); }}>
              {theme === "dark" ? <Sun /> : <Moon />} {t("تغییر پوسته", "Toggle theme")}
            </CommandItem>
            <CommandItem value="language زبان" onSelect={() => { setLang(lang === "fa" ? "en" : "fa"); setOpen(false); }}>
              <Languages /> {t("تغییر زبان به English", "Switch language to فارسی")}
            </CommandItem>
            <CommandItem value="sidebar" onSelect={() => { setOpen(false); toast(t("برای منو Ctrl+B را بزنید", "Press Ctrl+B to toggle the sidebar")); }}>
              <CmdIcon /> {t("نمایش میانبرها", "Show shortcuts")}<CommandShortcut dir="ltr">Ctrl B</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading={t("ایجنت‌ها (دمو)", "Agents (demo)")}>
            {AGENTS.map((a) => (
              <CommandItem key={a.id} value={`agent ${a.name}`} onSelect={() => go("/agents")}>{a.name}<span className="text-xs text-muted-foreground">{t(a.specialty.fa, a.specialty.en)}</span></CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </header>
  );
}
