# Nexus Creator Command Center

Build a premium, visually exceptional AI Command Center dashboard named "NEXUS" for an advanced creator/AI automation workspace. This is a brand-new project. Make the actual app, not a static mockup.

VISUAL DIRECTION
- Premium dark command-center aesthetic: near-black graphite/navy background, subtle layered gradients, restrained electric violet/cyan accents, crisp borders, soft glow only for active states, excellent contrast.
- Sophisticated editorial typography, strong hierarchy, generous spacing, consistent 8px spacing system, polished micro-interactions, subtle motion, skeleton/loading states, empty states, tooltips, toast notifications, confirmation dialogs.
- Persian-first interface with correct RTL layout and Persian labels, but keep technical identifiers and model names in English. Add a visible Persian/English language toggle; English mode must switch the entire interface to LTR.
- Responsive desktop/tablet/mobile. On mobile use a compact collapsible navigation drawer and stacked cards. No overflowing tables.
- Avoid generic template look, excessive gradients, oversized empty hero sections, emoji icons, and fake glassmorphism. Use lucide icons consistently.
- Build reusable components and a coherent design system.

APP SHELL
- Left/right-aware collapsible sidebar with brand mark, workspace selector, grouped navigation, active item indicator, bottom profile/settings area.
- Top bar with breadcrumb/page title, global search/command palette (Ctrl/Cmd+K), notifications, theme/language controls, and user menu.
- Main overview page with a compact welcome header, live-system status strip, KPI cards, beautiful charts, activity feed, task queue, and quick actions.
- Navigation pages: Overview, OpenCode Chat, Agents, Tools & Skills, Creative Studio, Content Factory, Browser Center, Automations, Analytics, System & Settings.
- Each navigation item must open a real page with coherent content and interactions, not just change a heading.

OVERVIEW
- KPI cards: active agents, connected tools, queued jobs, completed outputs; use clearly labeled demo/sample data and mark it as demo until connected.
- Interactive time-range selector (24h/7d/30d), line/area chart, activity timeline, system health cards, recent jobs table with filters/search, quick action buttons.
- Status chips for Online, Idle, Needs attention, Disconnected.

OPENCODE CHAT
- High-quality chat workspace with conversation sidebar, new chat, model selector, message composer, attachment affordance, send/stop buttons, streaming-style response state, copy message, regenerate, code block rendering, tool-call cards, error/retry state.
- Since this cloud app cannot directly access the user's localhost OpenCode service, implement a clear connection settings panel for a configurable API base URL and API key, plus a connection test UI. Do not pretend it is connected or make up credentials. Keep secrets out of client storage; use secure server-side handling where supported. If no backend credentials exist, clearly label chat as Demo mode and show connection steps.
- Provide a clean API adapter boundary so a real OpenCode endpoint can be connected later.

AGENTS
- Agent cards/list with name, specialty, status, current task, model, last active, run/pause controls, detail drawer, activity logs. Use demo fixtures and visibly label them.

TOOLS & SKILLS
- Search, category filters, connected/disconnected state, tool detail panel, enable/configure UI, skill cards and import/add skill dialog. Do not claim real integrations are connected. Make states explicit.

CREATIVE STUDIO
- Project gallery, asset cards, prompt composer, aspect ratio selector, generate button in demo mode, recent renders, editable project details. Clearly distinguish UI simulation from real generation.

CONTENT FACTORY
- Exactly THREE account/channel cards, no fourth account. Niches: Atlas Minute (geography), Orbit Files (space), Creature Codex (wildlife/ocean), plus a fourth content brand only if this conflicts? No: show exactly three connected channel slots, and do not add a fourth. Each channel has draft queue, review status, performance chart, and manual publishing workflow. Publishing must be manual only; no automatic publishing. Add approve/reject/edit review actions and a clear "Manual publish only" indicator.
- Show a content pipeline board: Ideas, Research, Script, Production, Review, Ready to publish. Actions should work locally in UI.

BROWSER CENTER
- Browser session status, tab list, navigation input, bookmarks, activity. Clearly show "Not connected" until a real backend is configured; do not simulate actual browsing or claim CDP is working.

AUTOMATIONS
- Workflow cards, schedule display, run/pause controls, execution history, create workflow modal. Demo mode only until backend configured.

ANALYTICS
- Rich responsive charts, date filters, channel breakdown, top content, engagement metrics. Label all sample data as demo.

SYSTEM & SETTINGS
- Service health grid, API endpoint settings, theme, language, notifications, security/session info, export settings. Make controls functional in frontend state.

FUNCTIONALITY / QUALITY
- Use TypeScript, Tailwind, shadcn/ui, lucide-react, and a suitable chart library already available or install one if needed.
- Implement routing, reusable components, realistic demo fixtures, responsive charts/tables, functional search/filter/sort, dialogs, dropdowns, tabs, switches, toast feedback, and keyboard shortcuts.
- No dead buttons. Every visible button must have a meaningful action or be visibly disabled with an explanation.
- Persist harmless UI preferences (theme/language/sidebar) locally. Never persist API secrets in localStorage.
- Use accessible semantic HTML, keyboard navigation, focus states, and reduced-motion support.
- Do not connect external services or request credentials. Do not deploy/publish automatically.
- Include a clear global "DEMO DATA" indicator wherever metrics or integrations are simulated.
- Build a refined cohesive product with strong visual polish. Do not stop after scaffolding: finish the full dashboard, inspect it at desktop and mobile widths, fix visual issues, and verify key interactions.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/df421414-b9ae-4d2f-8b0c-0a88bfb63dd2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
