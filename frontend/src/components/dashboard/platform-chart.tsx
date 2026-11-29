"use client";

import { Area, AreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Store } from "lucide-react";

const data = [
  { month: "Jan", revenue: 82000 },
  { month: "Feb", revenue: 97000 },
  { month: "Mar", revenue: 91000 },
  { month: "Apr", revenue: 118000 },
  { month: "May", revenue: 135000 },
  { month: "Jun", revenue: 154000 },
  { month: "Jul", revenue: 142000 },
];

const money = (n: number) => `Rs. ${Math.round(n).toLocaleString()}`;

// Numbers shown above the chart are calculated from the data, so they always match it.
const total = data.reduce((sum, d) => sum + d.revenue, 0);
const best = data.reduce((a, b) => (b.revenue > a.revenue ? b : a));
const first = data[0];
const last = data[data.length - 1];
const growth = ((last.revenue - first.revenue) / first.revenue) * 100;

const stats = [
  { label: "Total revenue", value: money(total) },
  { label: "Best month", value: `${best.month} · ${money(best.revenue)}` },
  { label: `Growth since ${first.month}`, value: `${growth >= 0 ? "+" : ""}${growth.toFixed(1)}%`, tone: growth >= 0 ? "text-emerald-300" : "text-red-300" },
];

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-white px-3.5 py-2.5 shadow-xl shadow-black/30">
      <p className="text-xs text-stone-500">{label}</p>
      <p className="text-sm font-semibold text-stone-900">{money(payload[0].value)}</p>
    </div>
  );
}

export default function PlatformRevenueChart() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#2b1409] via-[#1c120c] to-[#3a1708] p-5 text-white shadow-xl shadow-orange-900/10 sm:p-6">
      <style>{`
        @keyframes rs-glow { 50% { transform: translate(24px, -20px); opacity: .85 } }
        .rs-glow { animation: rs-glow 14s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .rs-glow { animation: none } }
      `}</style>

      {/* Background: warm lights and a faint dot texture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="rs-glow absolute -left-[8%] -top-[40%] aspect-square w-[45%] rounded-full bg-orange-500/30 blur-3xl" />
        <div className="rs-glow absolute -bottom-[50%] right-[5%] aspect-square w-[40%] rounded-full bg-red-500/20 blur-3xl [animation-delay:-7s]" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,180,100,0.13)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Platform Revenue</h2>
          <p className="mt-1 text-sm text-white/55">Revenue performance across all restaurants.</p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-orange-200 sm:flex">
          <Store className="size-3.5" /> All restaurants
        </span>
      </div>

      {/* Summary numbers */}
      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map(({ label, value, tone }) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3">
            <p className="truncate text-[11px] text-white/50 sm:text-xs">{label}</p>
            <p className={`mt-0.5 truncate text-xs font-semibold sm:text-sm ${tone ?? ""}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 8, left: -4, bottom: 0 }}>
            <defs>
              <linearGradient id="platformFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fb923c" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#fb923c" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "rgba(255,255,255,0.5)" }} dy={8} />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={56}
              tick={{ fontSize: 12, fill: "rgba(255,255,255,0.5)" }}
              tickFormatter={(v) => `Rs. ${v / 1000}k`}
            />

            <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#fb923c", strokeOpacity: 0.5, strokeDasharray: "4 4" }} />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#fb923c"
              strokeWidth={3}
              fill="url(#platformFill)"
              activeDot={{ r: 6, fill: "#fb923c", stroke: "#1c120c", strokeWidth: 3 }}
              animationDuration={1200}
            />

            {/* Marks the best month */}
            <ReferenceDot x={best.month} y={best.revenue} r={6} fill="#fb923c" stroke="#1c120c" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}