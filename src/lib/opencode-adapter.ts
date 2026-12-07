// Client-side adapter boundary. Swap DemoAdapter for the remote one once OpenCode is configured server-side.
export type ChatRole = "user" | "assistant";
export type ToolCall = { name: string; args: string; result: string };
export type ChatMessage = { id: string; role: ChatRole; content: string; tool?: ToolCall; error?: boolean; streaming?: boolean };

export interface ChatAdapter {
  readonly mode: "demo" | "remote";
  reply(history: ChatMessage[], model: string): Promise<{ content: string; tool?: ToolCall }>;
}

export const demoReply = (prompt: string, lang: "fa" | "en"): { content: string; tool?: ToolCall } => {
  const fa = lang === "fa";
  return {
    tool: { name: "fs.read", args: '{ "path": "src/pipeline/render.ts" }', result: "142 lines · 4.1 KB" },
    content: (fa
      ? `این یک **پاسخ نمایشی** است — OpenCode هنوز متصل نیست.\n\nبرای درخواست «${prompt.slice(0, 60)}» یک نمونه کد:\n`
      : `This is a **demo response** — OpenCode is not connected yet.\n\nFor “${prompt.slice(0, 60)}”, here is a sample:\n`) +
      "\n```ts\nexport async function renderEpisode(id: string) {\n  const script = await loadScript(id);\n  const scenes = splitScenes(script);\n  return pipeline.run(scenes, { preset: \"shorts-1080\" });\n}\n```\n\n" +
      (fa ? "پس از اتصال، پاسخ‌ها از سرور OpenCode شما می‌آیند." : "Once connected, replies come from your OpenCode server."),
  };
};
