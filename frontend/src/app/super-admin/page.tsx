"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Cake, ChefHat, ClipboardList, Coffee, DollarSign, Pizza, Plus, Salad, Soup, Users, Wine } from "lucide-react";

import DashboardShell from "@/components/dashboard/dashboard-shell";
import ProtectedRoute from "@/components/protected-route";
import StatCard from "@/components/dashboard/stat-card";
import RestaurantOverview from "@/components/dashboard/restaurant-overview";
import RecentPlatformActivity from "@/components/dashboard/recent-platform-activity";
import PlatformRevenueChart from "@/components/dashboard/platform-chart";

import { useAuthStore } from "@/stores/auth.store";

/* ───────────── Content ───────────── */

// `featured` cards use the dark ember look; the others are light.
const STATS = [
  { title: "Total Restaurants", value: "48", description: "Registered restaurants", icon: Building2 },
  { title: "Total Orders", value: "12,840", description: "Across all restaurants", icon: ClipboardList },
  { title: "Platform Revenue", value: "Rs. 485K", description: "This month", trend: "+14.8%", icon: DollarSign, featured: true },
  { title: "Total Users", value: "326", description: "Admins and staff", icon: Users },
];

/* ───────────── Helpers ───────────── */

/** Fades and slides its children in when they scroll into view. `at` delays it (ms). */
function Reveal({ at = 0, children }: { at?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShow(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShow(true), io.disconnect()), { threshold: 0.1 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${at}ms` }}
      className={`h-full transition duration-700 ease-out [&>*]:h-full ${show ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.98] opacity-0"}`}
    >
      {children}
    </div>
  );
}

/* ───────────── Hero: a dark "command center" with a plate under a silver dome, and a live pulse line ───────────── */

// One heartbeat-style tile. All moves are relative and end at the same height, so the tiles join smoothly.
const PULSE = `M0 40 ${"h60 l8-8 l8 16 l10-36 l10 52 l8-24 h36 ".repeat(20)}`; // 20 tiles x 140px = 2800px wide

const FOODS = [Pizza, Coffee, Soup, Wine, Salad, Cake]; // circle the plate

/** A plate in the corner: foods orbit it, and the dome lifts now and then to reveal the chef's hat. */
function PlateScene() {
  return (
    <div className="absolute -right-28 top-1/2 hidden size-[24rem] -translate-y-1/2 scale-[0.65] md:block">
      <span className="absolute inset-0 animate-ping rounded-full border border-orange-300/20 [animation-duration:5s]" />
      <span className="absolute inset-0 rounded-full border border-dashed border-orange-300/25" />

      {/* Foods circle the plate; each one spins back so it stays upright */}
      <div className="rs-orbit absolute inset-0">
        {FOODS.map((Icon, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 -ml-5 -mt-5"
            style={{ transform: `rotate(${i * 60}deg) translateY(-192px) rotate(${-i * 60}deg)` }}
          >
            <span className="rs-orbit-back flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-orange-200 backdrop-blur">
              <Icon className="size-5" />
            </span>
          </div>
        ))}
      </div>

      {/* The plate */}
      <div className="absolute inset-16 rounded-full border border-white/15 bg-gradient-to-br from-white/15 to-white/[0.03] shadow-[0_0_100px_20px_rgba(249,115,22,0.25)]">
        <div className="absolute inset-6 rounded-full border border-white/10 bg-[#120b07]/60" />
      </div>

      {/* Dome, steam and the revealed chef's hat */}
      <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-[45%]">
        <span className="rs-reveal absolute inset-x-0 bottom-3 mx-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 shadow-[0_0_40px_8px_rgba(249,115,22,0.5)]">
          <ChefHat className="size-7 text-white" />
        </span>

        {[40, 50, 60].map((left, i) => (
          <span key={left} className="rs-steam absolute bottom-14 size-4 rounded-full bg-white/60 blur-md" style={{ left: `${left}%`, animationDelay: `${i * 0.25}s` }} />
        ))}

        <div className="rs-cloche absolute inset-x-2 bottom-2 origin-bottom-left">
          <span className="mx-auto block size-3 rounded-full bg-orange-300" />
          <div className="relative h-16 rounded-t-full bg-gradient-to-b from-orange-300 to-orange-500 shadow-lg shadow-orange-500/30">
            <span className="absolute left-4 top-3 h-7 w-2 rotate-[25deg] rounded-full bg-white/40" />
          </div>
          <div className="-mx-1.5 h-1.5 rounded-full bg-orange-600" />
        </div>
      </div>
    </div>
  );
}

function Hero({ name }: { name: string }) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#241208] via-[#160e09] to-[#2e1306] px-6 pb-16 pt-6 text-white shadow-xl shadow-orange-900/20 sm:px-10 sm:pt-8">
      {/* Background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Fine grid that fades out from the right */}
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_80%_40%,black,transparent_70%)]" />
        <div className="rs-glow absolute -left-[10%] -top-[50%] aspect-square w-[45%] rounded-full bg-orange-500/20 blur-3xl" />

        <PlateScene />

        {/* Embers rising from the kitchen. Positions are computed, not random. */}
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="rs-ember absolute -bottom-3 rounded-full bg-orange-400 shadow-[0_0_10px_3px_rgba(249,115,22,0.6)]"
            style={{
              left: `${(i * 37) % 60}%`,
              width: 3 + (i % 3) * 2,
              height: 3 + (i % 3) * 2,
              "--x": `${(i % 2 ? 1 : -1) * (15 + (i % 4) * 12)}px`,
              animationDuration: `${7 + (i % 4) * 1.6}s`,
              animationDelay: `${-i * 0.9}s`,
            } as React.CSSProperties}
          />
        ))}

        {/* Live pulse line across the bottom */}
        <div className="absolute inset-x-0 bottom-0 h-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <svg viewBox="0 0 2800 80" preserveAspectRatio="none" className="rs-wave h-12 w-[2800px] text-orange-400 [filter:drop-shadow(0_0_6px_rgba(251,146,60,0.8))]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d={PULSE} vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>

      <div className="max-w-xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm font-medium text-orange-200 backdrop-blur">
          <span className="size-2 animate-pulse rounded-full bg-orange-400" /> Platform Overview · Live
        </p>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome back, <span className="text-orange-400">{name}</span>
        </h1>
        <p className="mt-2 text-white/60">Monitor and manage the entire Manage Resto platform.</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/super-admin/restaurants/new"
            className="group inline-flex h-10 items-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400/40"
          >
            <Plus className="size-4" /> Add restaurant
          </Link>
          <Link
            href="/super-admin/restaurants"
            className="group inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 text-sm font-semibold backdrop-blur transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
          >
            View restaurants <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Page ───────────── */

export default function SuperAdminPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <ProtectedRoute>
      <DashboardShell>
        <style>{`
          @keyframes rs-wave   { to { transform: translateX(-1400px) } }
          @keyframes rs-spin   { to { transform: rotate(360deg) } }
          @keyframes rs-glow   { 50% { transform: translate(24px, -20px); opacity: .85 } }
          @keyframes rs-lift   { 0%, 12% { transform: none } 28%, 72% { transform: translateY(-52px) rotate(-10deg) } 88%, 100% { transform: none } }
          @keyframes rs-reveal { 0%, 24% { opacity: 0; transform: scale(.6) } 36%, 72% { opacity: 1; transform: none } 84%, 100% { opacity: 0; transform: scale(.6) } }
          @keyframes rs-steam  { 0%, 26% { opacity: 0; transform: scale(.6) } 40% { opacity: .7 } 72% { opacity: 0; transform: translateY(-44px) scale(1.5) } 100% { opacity: 0 } }
          @keyframes rs-ember  { 0% { transform: translate(0, 0); opacity: 0 } 15% { opacity: .9 } 100% { transform: translate(var(--x), -420px) scale(.4); opacity: 0 } }
          .rs-wave       { animation: rs-wave 14s linear infinite }
          .rs-orbit      { animation: rs-spin 50s linear infinite }
          .rs-orbit-back { animation: rs-spin 50s linear infinite reverse }
          .rs-glow       { animation: rs-glow 14s ease-in-out infinite }
          .rs-cloche     { animation: rs-lift 7s ease-in-out infinite }
          .rs-reveal     { animation: rs-reveal 7s ease-in-out infinite }
          .rs-steam      { animation: rs-steam 7s ease-out infinite }
          .rs-ember      { animation: rs-ember linear infinite }
          @media (prefers-reduced-motion: reduce) {
            .rs-wave, .rs-orbit, .rs-orbit-back, .rs-glow, .rs-reveal { animation: none }
            .rs-cloche { animation: none; transform: translateY(-52px) rotate(-10deg) }
            .rs-steam, .rs-ember { display: none }
          }
        `}</style>

        <div className="space-y-6 sm:space-y-8">
          <Reveal><Hero name={user?.name ?? "Super Admin"} /></Reveal>

          {/* Platform stats: light cards, with the revenue card in dark ember to stand out */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STATS.map(({ featured, ...stat }, i) => (
              <Reveal key={stat.title} at={i * 100}>
                <StatCard {...stat} tone={featured ? "dark" : "light"} />
              </Reveal>
            ))}
          </div>

          {/* Revenue + Restaurants */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal><PlatformRevenueChart /></Reveal>
            <Reveal at={150}><RestaurantOverview /></Reveal>
          </div>

          <Reveal><RecentPlatformActivity /></Reveal>
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}