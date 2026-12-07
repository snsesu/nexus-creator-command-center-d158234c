import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { usePrefs } from "@/lib/prefs";

const tip = {
  contentStyle: { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, color: "var(--popover-foreground)" },
  labelStyle: { color: "var(--muted-foreground)" },
  cursor: { stroke: "var(--border)" },
};

type Point = { label: string; a: number; b?: number };

export function TrendChart({ data, height = 260, aLabel, bLabel, colorA = "var(--chart-1)", colorB = "var(--chart-2)" }: { data: Point[]; height?: number; aLabel: string; bLabel?: string; colorA?: string; colorB?: string }) {
  const { dir } = usePrefs();
  const id = aLabel.replace(/\W/g, "") || "g";
  return (
    <div style={{ height }} dir="ltr" role="img" aria-label={aLabel}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={`fa-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colorA} stopOpacity={0.35} />
              <stop offset="100%" stopColor={colorA} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" reversed={dir === "rtl"} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={24} />
          <YAxis orientation={dir === "rtl" ? "right" : "left"} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} width={44} />
          <Tooltip {...tip} />
          <Area type="monotone" dataKey="a" name={aLabel} stroke={colorA} strokeWidth={2} fill={`url(#fa-${id})`} />
          {bLabel && <Area type="monotone" dataKey="b" name={bLabel} stroke={colorB} strokeWidth={1.5} strokeDasharray="4 4" fill="transparent" />}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarsChart({ data, height = 220, label, color = "var(--chart-2)" }: { data: { label: string; v: number }[]; height?: number; label: string; color?: string }) {
  const { dir } = usePrefs();
  return (
    <div style={{ height }} dir="ltr" role="img" aria-label={label}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" reversed={dir === "rtl"} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis orientation={dir === "rtl" ? "right" : "left"} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} width={44} />
          <Tooltip {...tip} cursor={{ fill: "var(--muted)" }} />
          <Bar dataKey="v" name={label} fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Sparkline({ data, color = "var(--chart-1)" }: { data: number[]; color?: string }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const pts = data.map((v, i) => `${(i / Math.max(data.length - 1, 1)) * 100},${30 - ((v - min) / (max - min || 1)) * 28}`).join(" ");
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-8 w-full" aria-hidden>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
