import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, Copy, KeyRound, Loader2, MessageSquarePlus, Paperclip, PlugZap, RotateCcw, Send, Square, Trash2, Wrench, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DemoBadge, StatusChip } from "@/components/nexus/kit";
import { usePrefs } from "@/lib/prefs";
import { cn } from "@/lib/utils";
import { demoReply, type ChatMessage } from "@/lib/opencode-adapter";
import { getOpenCodeStatus, sendOpenCodeMessage, testOpenCodeConnection } from "@/lib/opencode.functions";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "OpenCode Chat — NEXUS" },
      { name: "description", content: "Chat workspace for your OpenCode coding agent, with demo mode until connected." },
      { property: "og:title", content: "OpenCode Chat — NEXUS" },
      { property: "og:description", content: "Chat workspace for your OpenCode coding agent." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

const MODELS = ["opencode/default", "claude-sonnet-4.5", "gpt-5", "gemini-2.5-pro"];
type Convo = { id: string; title: string; messages: ChatMessage[] };
let seq = 0;
const uid = () => `m${Date.now().toString(36)}${(seq++).toString(36)}`;

function ChatPage() {
  const { t, lang } = usePrefs();
  const statusFn = useServerFn(getOpenCodeStatus);
  const sendFn = useServerFn(sendOpenCodeMessage);
  const status = useQuery({ queryKey: ["opencode-status"], queryFn: () => statusFn() });
  const remote = status.data?.configured === true;

  const [convos, setConvos] = useState<Convo[]>([
    { id: "c1", title: "Render pipeline refactor", messages: [] },
    { id: "c2", title: "Thumbnail script bug", messages: [] },
  ]);
  const [active, setActive] = useState("c1");
  const [model, setModel] = useState(MODELS[0] ?? "opencode/default");
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const convo = convos.find((c) => c.id === active);
  const messages = convo?.messages ?? [];

  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages]);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const patch = (fn: (m: ChatMessage[]) => ChatMessage[]) =>
    setConvos((cs) => cs.map((c) => (c.id === active ? { ...c, messages: fn(c.messages) } : c)));

  const stream = (id: string, full: string) => {
    let i = 0;
    timer.current = setInterval(() => {
      i += 6;
      patch((ms) => ms.map((m) => (m.id === id ? { ...m, content: full.slice(0, i), streaming: i < full.length } : m)));
      if (i >= full.length) { if (timer.current) clearInterval(timer.current); setBusy(false); }
    }, 20);
  };

  const respond = async (history: ChatMessage[], prompt: string) => {
    setBusy(true);
    const id = uid();
    if (/\/fail\b/.test(prompt)) {
      setTimeout(() => { patch((ms) => [...ms, { id, role: "assistant", content: "", error: true }]); setBusy(false); }, 600);
      return;
    }
    if (remote) {
      patch((ms) => [...ms, { id, role: "assistant", content: "", streaming: true }]);
      const r = await sendFn({ data: { model, messages: history.map((m) => ({ role: m.role, content: m.content })) } });
      if (!r.ok) { patch((ms) => ms.map((m) => (m.id === id ? { ...m, streaming: false, error: true } : m))); setBusy(false); return; }
      stream(id, r.content);
      return;
    }
    const r = demoReply(prompt, lang);
    patch((ms) => [...ms, { id, role: "assistant", content: "", streaming: true, ...(r.tool ? { tool: r.tool } : {}) }]);
    setTimeout(() => stream(id, r.content), 500);
  };

  const send = () => {
    const text = input.trim();
    if (!text || busy) return;
    const msg: ChatMessage = { id: uid(), role: "user", content: files.length ? `${text}\n\n📎 ${files.join(", ")}`.replace("📎", "[files]") : text };
    const history = [...messages, msg];
    patch(() => history);
    if (convo && convo.messages.length === 0) setConvos((cs) => cs.map((c) => (c.id === active ? { ...c, title: text.slice(0, 40) } : c)));
    setInput(""); setFiles([]);
    void respond(history, text);
  };

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    patch((ms) => ms.map((m) => (m.streaming ? { ...m, streaming: false } : m)));
    setBusy(false);
    toast(t("تولید پاسخ متوقف شد", "Generation stopped"));
  };

  const regenerate = (id: string) => {
    const idx = messages.findIndex((m) => m.id === id);
    const history = messages.slice(0, idx);
    const lastUser = [...history].reverse().find((m) => m.role === "user");
    patch(() => history);
    void respond(history, lastUser?.content.replace("/fail", "") ?? "");
  };

  const newChat = () => {
    const id = `c${Date.now()}`;
    setConvos((cs) => [{ id, title: t("گفت‌وگوی جدید", "New chat"), messages: [] }, ...cs]);
    setActive(id);
  };

  return (
    <div className="-mx-4 -my-6 grid h-[calc(100svh-3.5rem)] grid-cols-1 sm:-mx-6 lg:-mx-8 lg:-my-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="hidden flex-col border-e bg-sidebar/50 lg:flex" aria-label={t("گفت‌وگوها", "Conversations")}>
        <div className="p-3"><Button className="w-full" onClick={newChat}><MessageSquarePlus /> {t("گفت‌وگوی جدید", "New chat")}</Button></div>
        <ul className="flex-1 space-y-0.5 overflow-auto px-2">
          {convos.map((c) => (
            <li key={c.id} className="group relative">
              <button onClick={() => setActive(c.id)} className={cn("w-full truncate rounded-md px-3 py-2 pe-8 text-start text-sm text-muted-foreground hover:bg-accent hover:text-foreground", c.id === active && "bg-accent text-foreground")}>{c.title}</button>
              <button aria-label={t("حذف گفت‌وگو", "Delete conversation")} onClick={() => { setConvos((cs) => cs.filter((x) => x.id !== c.id)); if (c.id === active) setActive(convos.find((x) => x.id !== c.id)?.id ?? ""); toast(t("گفت‌وگو حذف شد", "Conversation deleted")); }} className="absolute end-1 top-1.5 rounded p-1 text-muted-foreground opacity-0 hover:text-destructive focus:opacity-100 group-hover:opacity-100">
                <Trash2 className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="flex min-h-0 min-w-0 flex-col">
        <div className="flex flex-wrap items-center gap-2 border-b px-4 py-2.5">
          <Button variant="outline" size="sm" className="lg:hidden" onClick={newChat}><MessageSquarePlus /> {t("جدید", "New")}</Button>
          <Select value={model} onValueChange={setModel}>
            <SelectTrigger className="h-8 w-48 font-mono text-xs" aria-label={t("مدل", "Model")}><SelectValue /></SelectTrigger>
            <SelectContent>{MODELS.map((m) => <SelectItem key={m} value={m} className="font-mono text-xs">{m}</SelectItem>)}</SelectContent>
          </Select>
          {status.isLoading ? <Loader2 className="size-4 animate-spin text-muted-foreground" /> : remote ? <StatusChip status="online" /> : <><StatusChip status="disconnected" /><DemoBadge /></>}
          <Button variant="ghost" size="sm" className="ms-auto" onClick={() => setSettingsOpen(true)}><PlugZap /> {t("اتصال", "Connection")}</Button>
        </div>

        {!remote && !status.isLoading && (
          <div className="flex items-start gap-3 border-b bg-warning/5 px-4 py-2.5 text-xs">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" />
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">{t("حالت دمو. ", "Demo mode. ")}</span>
              {t("پاسخ‌ها شبیه‌سازی شده‌اند. این برنامه ابری به localhost شما دسترسی ندارد؛ OpenCode را از طریق یک آدرس عمومی (مثلاً تونل) در تنظیمات اتصال وصل کنید.", "Replies are simulated. This cloud app can't reach your localhost; expose OpenCode via a public URL (e.g. a tunnel) and configure it under Connection.")}
            </p>
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-auto px-4 py-6" aria-live="polite">
          <div className="mx-auto max-w-3xl space-y-6">
            {messages.length === 0 && (
              <div className="py-12 text-center">
                <p className="font-display text-xl font-semibold">{t("از OpenCode چه می‌خواهید؟", "What should OpenCode do?")}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t("یک نمونه را امتحان کنید. برای دیدن حالت خطا /fail بنویسید.", "Try a starter. Type /fail to preview the error state.")}</p>
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {["Refactor the render pipeline into steps", "Write a script to batch-resize thumbnails", "Explain the failing job J-2038", "Add retries to the upload queue"].map((s) => (
                    <button key={s} onClick={() => setInput(s)} className="rounded-lg border bg-card p-3 text-start text-sm hover:border-primary/40" dir="ltr">{s}</button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m) => <Bubble key={m.id} m={m} onRegenerate={() => regenerate(m.id)} busy={busy} />)}
            <div ref={endRef} />
          </div>
        </div>

        <div className="border-t p-3 sm:p-4">
          <div className="mx-auto max-w-3xl rounded-xl border bg-card focus-within:border-primary/50">
            {files.length > 0 && (
              <div className="flex flex-wrap gap-1.5 px-3 pt-3">
                {files.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 font-mono text-xs">{f}
                    <button aria-label={t("حذف پیوست", "Remove attachment")} onClick={() => setFiles((fs) => fs.filter((x) => x !== f))}><X className="size-3" /></button>
                  </span>
                ))}
              </div>
            )}
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder={t("پیام خود را بنویسید… (Enter برای ارسال، Shift+Enter خط جدید)", "Message OpenCode… (Enter to send, Shift+Enter for newline)")}
              className="min-h-[64px] resize-none border-0 bg-transparent shadow-none focus-visible:ring-0"
              aria-label={t("پیام", "Message")}
            />
            <div className="flex items-center justify-between px-2 pb-2">
              <input ref={fileRef} type="file" multiple hidden onChange={(e) => { setFiles(Array.from(e.target.files ?? []).map((f) => f.name)); e.target.value = ""; }} />
              <Tooltip>
                <TooltipTrigger asChild><Button variant="ghost" size="icon" onClick={() => fileRef.current?.click()} aria-label={t("پیوست فایل", "Attach file")}><Paperclip /></Button></TooltipTrigger>
                <TooltipContent>{t("فقط نام فایل در دمو ارسال می‌شود", "Demo sends file names only")}</TooltipContent>
              </Tooltip>
              {busy ? (
                <Button size="sm" variant="secondary" onClick={stop}><Square className="fill-current" /> {t("توقف", "Stop")}</Button>
              ) : (
                <Button size="sm" onClick={send} disabled={!input.trim()}><Send className="rtl:-scale-x-100" /> {t("ارسال", "Send")}</Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <ConnectionSheet open={settingsOpen} onOpenChange={setSettingsOpen} configured={remote} serverUrl={status.data?.baseUrl ?? null} />
    </div>
  );
}

function Bubble({ m, onRegenerate, busy }: { m: ChatMessage; onRegenerate: () => void; busy: boolean }) {
  const { t } = usePrefs();
  const [copied, setCopied] = useState(false);
  if (m.role === "user") {
    return <div className="flex justify-end"><div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-ee-sm bg-primary/15 px-4 py-2.5 text-sm">{m.content}</div></div>;
  }
  return (
    <div className="space-y-3">
      {m.tool && (
        <div className="rounded-lg border bg-muted/30 p-3 font-mono text-xs" dir="ltr">
          <p className="flex items-center gap-2 text-muted-foreground"><Wrench className="size-3.5 text-cyan" /> tool_call · <span className="text-foreground">{m.tool.name}</span></p>
          <p className="mt-1.5 text-muted-foreground">{m.tool.args}</p>
          <p className="mt-1 text-success">→ {m.tool.result}</p>
        </div>
      )}
      {m.error ? (
        <div className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
          <AlertTriangle className="size-4 shrink-0 text-destructive" />
          <span className="flex-1">{t("پاسخ دریافت نشد. اتصال یا سرور OpenCode را بررسی کنید.", "No response received. Check the OpenCode connection or server.")}</span>
          <Button size="sm" variant="outline" onClick={onRegenerate} disabled={busy}><RotateCcw /> {t("تلاش دوباره", "Retry")}</Button>
        </div>
      ) : (
        <div className="text-sm leading-7">
          <Rich text={m.content} />
          {m.streaming && <span className="ms-0.5 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-primary align-middle" aria-label={t("در حال نوشتن", "Typing")} />}
        </div>
      )}
      {!m.streaming && !m.error && (
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={() => { void navigator.clipboard.writeText(m.content); setCopied(true); toast.success(t("کپی شد", "Copied")); setTimeout(() => setCopied(false), 1500); }}>
            {copied ? <Check /> : <Copy />} {t("کپی", "Copy")}
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={onRegenerate} disabled={busy}><RotateCcw /> {t("بازتولید", "Regenerate")}</Button>
        </div>
      )}
    </div>
  );
}

function Rich({ text }: { text: string }) {
  const parts = text.split(/```(\w*)\n?([\s\S]*?)(?:```|$)/g);
  const out = [];
  for (let i = 0; i < parts.length; i += 3) {
    const prose = parts[i] ?? "";
    if (prose) out.push(<p key={`p${i}`} className="whitespace-pre-wrap">{prose.split(/\*\*(.+?)\*\*/g).map((s, j) => (j % 2 ? <strong key={j}>{s}</strong> : s))}</p>);
    const code = parts[i + 2];
    if (code !== undefined) out.push(<CodeBlock key={`c${i}`} lang={parts[i + 1] ?? ""} code={code} />);
  }
  return <>{out}</>;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const { t } = usePrefs();
  return (
    <div className="my-3 overflow-hidden rounded-lg border bg-sidebar" dir="ltr">
      <div className="flex items-center justify-between border-b px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
        {lang || "code"}
        <button className="flex items-center gap-1 hover:text-foreground" onClick={() => { void navigator.clipboard.writeText(code); toast.success(t("کد کپی شد", "Code copied")); }}><Copy className="size-3" /> copy</button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-6"><code>{code}</code></pre>
    </div>
  );
}

function ConnectionSheet({ open, onOpenChange, configured, serverUrl }: { open: boolean; onOpenChange: (o: boolean) => void; configured: boolean; serverUrl: string | null }) {
  const { t, dir } = usePrefs();
  const testFn = useServerFn(testOpenCodeConnection);
  const [url, setUrl] = useState(serverUrl ?? "");
  const [key, setKey] = useState(""); // memory only — never persisted
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState<null | { ok: boolean; msg: string }>(null);

  const test = async () => {
    setTesting(true); setResult(null);
    try {
      const r = await testFn({ data: { baseUrl: url, ...(key ? { apiKey: key } : {}) } });
      const msg = r.code === "ok" ? t(`پاسخ دریافت شد (${r.ms}ms)`, `Reachable (${r.ms}ms)`)
        : r.code === "localhost" ? t("آدرس localhost از سرور ابری قابل دسترسی نیست. از یک تونل عمومی استفاده کنید.", "localhost can't be reached from the cloud server. Use a public tunnel URL.")
        : r.code === "http" ? t(`سرور پاسخ داد اما با کد ${r.status}`, `Server answered with HTTP ${r.status}`)
        : t("سرور در دسترس نیست.", "Server unreachable.");
      setResult({ ok: r.ok, msg });
    } catch {
      setResult({ ok: false, msg: t("آدرس نامعتبر است.", "Invalid URL.") });
    } finally { setTesting(false); }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={dir === "rtl" ? "left" : "right"} className="w-full overflow-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2"><PlugZap className="size-5" /> {t("اتصال OpenCode", "OpenCode connection")}</SheetTitle>
          <SheetDescription>{configured ? t("سرور با اطلاعات محرمانه سمت سرور پیکربندی شده است.", "Server is configured with server-side secrets.") : t("هنوز متصل نیست — گفت‌وگو در حالت دمو اجرا می‌شود.", "Not connected yet — chat runs in demo mode.")}</SheetDescription>
        </SheetHeader>
        <div className="space-y-5 px-4 pb-6">
          <div className="space-y-2">
            <Label htmlFor="oc-url">API base URL</Label>
            <Input id="oc-url" dir="ltr" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://your-tunnel.example.com" className="font-mono text-xs" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="oc-key" className="flex items-center gap-1.5"><KeyRound className="size-3.5" /> API key <span className="text-muted-foreground">({t("اختیاری، فقط برای تست", "optional, test only")})</span></Label>
            <Input id="oc-key" dir="ltr" type="password" autoComplete="off" value={key} onChange={(e) => setKey(e.target.value)} className="font-mono text-xs" />
            <p className="text-xs text-muted-foreground">{t("این کلید فقط در حافظه همین صفحه نگه داشته می‌شود و هرگز در مرورگر ذخیره نمی‌شود.", "This key stays in page memory only and is never saved in the browser.")}</p>
          </div>
          <Button onClick={test} disabled={!url || testing} className="w-full">{testing ? <Loader2 className="animate-spin" /> : <PlugZap />} {t("تست اتصال", "Test connection")}</Button>
          {result && (
            <div role="status" className={cn("rounded-lg border p-3 text-sm", result.ok ? "border-success/30 bg-success/5 text-success" : "border-destructive/30 bg-destructive/5 text-destructive")}>{result.msg}</div>
          )}
          <div className="rounded-lg border bg-muted/30 p-4 text-sm">
            <p className="font-semibold">{t("مراحل اتصال دائمی", "Steps to connect permanently")}</p>
            <ol className="mt-2 list-decimal space-y-1.5 ps-5 text-muted-foreground">
              <li>{t("OpenCode را روی سیستم خود اجرا کنید.", "Run OpenCode on your machine.")}</li>
              <li>{t("آن را با یک تونل امن (مثلاً Cloudflare Tunnel) در یک آدرس عمومی HTTPS در دسترس قرار دهید.", "Expose it at a public HTTPS URL with a secure tunnel (e.g. Cloudflare Tunnel).")}</li>
              <li>{t("آدرس و کلید را به‌عنوان secret سمت سرور با نام‌های OPENCODE_BASE_URL و OPENCODE_API_KEY اضافه کنید.", "Add the URL and key as server-side secrets named OPENCODE_BASE_URL and OPENCODE_API_KEY.")}</li>
              <li>{t("صفحه را تازه کنید؛ حالت دمو خاموش می‌شود.", "Reload; demo mode turns off.")}</li>
            </ol>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
