"use client";

import { useEffect, useState } from "react";
import { Bell, Cake, Coffee, LogOut, Menu, Pizza, Salad, Sandwich, Soup, UtensilsCrossed, Wine } from "lucide-react";

import { useAuthStore } from "@/stores/auth.store";

interface NavbarProps {
  onMenuClick: () => void;
  onLogout?: () => void; // optional: shows a log out button
}

// [greeting, service label] for the current hour
const getService = (h: number) =>
  h >= 5 && h < 11 ? ["Good morning", "Breakfast service"]
  : h >= 11 && h < 16 ? ["Good afternoon", "Lunch service"]
  : h >= 16 && h < 22 ? ["Good evening", "Dinner service"]
  : ["Hello", "Late night"];

const FOOD = [Pizza, Soup, Coffee, UtensilsCrossed, Wine, Salad, Sandwich, Cake];
const ROW = Array.from({ length: 32 }, (_, i) => FOOD[i % FOOD.length]); // 32 icons, wide enough for big screens

/** Dark ember bar (same family as the sidebar and panels) with a slow conveyor of food icons and a light sweep. */
function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-gradient-to-r from-[#2b1409] via-[#1c120c] to-[#3a1708]">
      <style>{`
        @keyframes rs-belt  { to { transform: translateX(-50%) } }
        @keyframes rs-shine { from { transform: translateX(-150%) } to { transform: translateX(450%) } }
        .rs-belt  { animation: rs-belt 120s linear infinite }
        .rs-shine { animation: rs-shine 9s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .rs-belt, .rs-shine { animation: none } }
      `}</style>

      {/* Warm lights at both ends */}
      <div className="absolute -left-16 -top-24 h-48 w-72 rounded-full bg-orange-500/25 blur-3xl" />
      <div className="absolute -bottom-24 -right-16 h-48 w-72 rounded-full bg-amber-500/15 blur-3xl" />

      <div className="h-full [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="rs-belt flex h-full w-max items-center text-orange-300/[0.13]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {ROW.map((Icon, i) => (
                <Icon key={i} className={`mr-14 size-6 shrink-0 ${i % 2 ? "translate-y-3" : "-translate-y-3"}`} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="rs-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-orange-200/10 to-transparent" />
    </div>
  );
}

export default function Navbar({ onMenuClick, onLogout }: NavbarProps) {
  const user = useAuthStore((state) => state.user);
  const [hour, setHour] = useState<number | null>(null); // set after load to avoid hydration mismatch

  useEffect(() => setHour(new Date().getHours()), []);

  const [greeting, service] = hour === null ? ["Welcome back", ""] : getService(hour);
  const firstName = user?.name?.split(" ")[0];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-white/10 px-4 text-white shadow-lg shadow-orange-950/10 sm:h-20 sm:px-6">
      <Background />

      {/* Left: menu (mobile) + greeting */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-xl p-2 text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60 lg:hidden"
        >
          <Menu className="size-5" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold sm:text-lg">
            {greeting}{firstName && hour !== null ? `, ${firstName}` : ""}
          </h1>
          <p className="hidden truncate text-sm text-white/55 sm:block">Manage your restaurant with ease.</p>
        </div>
      </div>

      {/* Right: service chip, bell, user */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {service && (
          <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-orange-200 backdrop-blur md:flex">
            <span className="size-2 animate-pulse rounded-full bg-orange-400" />
            {service}
          </span>
        )}

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl p-2.5 text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60"
        >
          <Bell className="size-5" />
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-orange-500 ring-2 ring-[#1c120c]" />
        </button>

        <div className="flex items-center gap-3 border-l border-white/10 pl-3 sm:pl-4">
          <div className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-semibold text-white ring-2 ring-white/10">
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </div>

          <div className="hidden max-w-40 sm:block">
            <p className="truncate text-sm font-semibold">{user?.name ?? "User"}</p>
            <p className="truncate text-xs capitalize text-white/50">{user?.role?.replaceAll("_", " ").toLowerCase() ?? "user"}</p>
          </div>

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              aria-label="Log out"
              className="rounded-xl p-2 text-white/50 transition hover:bg-red-500/15 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/50"
            >
              <LogOut className="size-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}