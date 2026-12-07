import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * OpenCode adapter — server side.
 * Credentials come from server secrets OPENCODE_BASE_URL / OPENCODE_API_KEY.
 * A key typed in the UI is sent only for a one-off connection test and is never stored.
 */
function serverConfig() {
  const baseUrl = process.env["OPENCODE_BASE_URL"];
  const apiKey = process.env["OPENCODE_API_KEY"];
  return { baseUrl, apiKey };
}

export const getOpenCodeStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { baseUrl, apiKey } = serverConfig();
  return { configured: Boolean(baseUrl), hasKey: Boolean(apiKey), baseUrl: baseUrl ?? null };
});

const testInput = z.object({
  baseUrl: z.string().url().refine((u) => /^https?:\/\//.test(u), "http(s) only"),
  apiKey: z.string().max(500).optional(),
});

export const testOpenCodeConnection = createServerFn({ method: "POST" })
  .inputValidator((d) => testInput.parse(d))
  .handler(async ({ data }) => {
    const host = new URL(data.baseUrl).hostname;
    if (["localhost", "127.0.0.1", "0.0.0.0", "::1"].includes(host)) {
      return { ok: false as const, code: "localhost" as const, ms: 0, status: 0 };
    }
    const key = data.apiKey || serverConfig().apiKey;
    const started = Date.now();
    try {
      const res = await fetch(data.baseUrl, {
        headers: key ? { Authorization: `Bearer ${key}` } : {},
        signal: AbortSignal.timeout(6000),
      });
      return { ok: res.ok, code: res.ok ? ("ok" as const) : ("http" as const), status: res.status, ms: Date.now() - started };
    } catch (e) {
      console.error("opencode test failed", e);
      return { ok: false as const, code: "unreachable" as const, status: 0, ms: Date.now() - started };
    }
  });

const chatInput = z.object({
  model: z.string().max(100),
  messages: z.array(z.object({ role: z.enum(["user", "assistant", "system"]), content: z.string().max(20000) })).max(50),
});

export const sendOpenCodeMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => chatInput.parse(d))
  .handler(async ({ data }) => {
    const { baseUrl, apiKey } = serverConfig();
    if (!baseUrl) return { ok: false as const, error: "not_configured" as const, content: "" };
    try {
      // Assumes an OpenAI-compatible chat endpoint; adjust the path for your OpenCode server.
      const res = await fetch(`${baseUrl.replace(/\/$/, "")}/v1/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}) },
        body: JSON.stringify({ model: data.model, messages: data.messages }),
        signal: AbortSignal.timeout(60000),
      });
      if (!res.ok) return { ok: false as const, error: "upstream" as const, content: "" };
      const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      return { ok: true as const, error: null, content: json.choices?.[0]?.message?.content ?? "" };
    } catch (e) {
      console.error("opencode chat failed", e);
      return { ok: false as const, error: "unreachable" as const, content: "" };
    }
  });
