import { Link, useRouterState } from "@tanstack/react-router";
import { Check, ChevronsUpDown, LogOut, Settings2, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarRail, useSidebar,
} from "@/components/ui/sidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { usePrefs } from "@/lib/prefs";
import { NAV } from "./nav";
import { NexusMark } from "./brand";

const WORKSPACES = ["Creator Lab", "Studio North", "Personal"];

export function AppSidebar() {
  const { t, dir } = usePrefs();
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;
  const path = useRouterState({ select: (r) => r.location.pathname });
  const [ws, setWs] = useState(WORKSPACES[0] ?? "Creator Lab");

  return (
    <Sidebar side={dir === "rtl" ? "right" : "left"} collapsible="icon">
      <SidebarHeader className="gap-3 p-3">
        <div className="flex items-center gap-2.5 px-1">
          <NexusMark className="size-8 shrink-0" />
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <p className="font-mono text-sm font-bold tracking-[0.2em]">NEXUS</p>
              <p className="truncate text-[11px] text-muted-foreground">{t("مرکز فرماندهی هوش مصنوعی", "AI Command Center")}</p>
            </div>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton className="border bg-background/40" tooltip={ws}>
              <span className="grid size-5 shrink-0 place-items-center rounded bg-accent text-[10px] font-bold text-accent-foreground">{ws.charAt(0)}</span>
              <span className="truncate">{ws}</span>
              <ChevronsUpDown className="ms-auto size-4 opacity-60" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>{t("فضای کاری", "Workspace")}</DropdownMenuLabel>
            {WORKSPACES.map((w) => (
              <DropdownMenuItem key={w} onSelect={() => { setWs(w); toast.success(t(`فضای کاری: ${w}`, `Switched to ${w}`)); }}>
                {w}
                {w === ws && <Check className="ms-auto size-4" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>

      <SidebarContent>
        {NAV.map((g) => (
          <SidebarGroup key={g.group.en}>
            <SidebarGroupLabel className="text-[11px] uppercase tracking-wider">{t(g.group.fa, g.group.en)}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map((item) => {
                  const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
                  const label = t(item.fa, item.en);
                  return (
                    <SidebarMenuItem key={item.to} className="relative">
                      {active && <span aria-hidden className="absolute inset-y-1.5 -start-2 w-[3px] rounded-full bg-primary" />}
                      <SidebarMenuButton asChild isActive={active} tooltip={label}>
                        <Link to={item.to} onClick={() => isMobile && setOpenMobile(false)} aria-current={active ? "page" : undefined}>
                          <item.icon className={active ? "text-primary" : ""} />
                          <span>{label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" tooltip="Sali">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary to-cyan text-xs font-bold text-primary-foreground">SA</span>
                  <span className="min-w-0 text-start leading-tight">
                    <span className="block truncate text-sm font-medium">Sali</span>
                    <span className="block truncate text-[11px] text-muted-foreground">{t("مالک · حالت دمو", "Owner · Demo mode")}</span>
                  </span>
                  <ChevronsUpDown className="ms-auto size-4 opacity-60" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuItem asChild><Link to="/settings"><Settings2 /> {t("تنظیمات", "Settings")}</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/settings" hash="security"><User /> {t("نشست و امنیت", "Session & security")}</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled><LogOut /> {t("خروج (ورود فعال نیست)", "Sign out (no sign-in yet)")}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
