"use client";

import { useState } from "react";
import { Leaf, Sprout } from "lucide-react";

import Sidebar from "@/components/dashboard/sidebar";
import Navbar from "@/components/dashboard/navbar";

interface DashboardShellProps {
  children: React.ReactNode;
}

// [icon, left %, top %, size px, rotation deg]: faint herbs that sway slowly in the background
const HERBS = [
  [Leaf, 6, 20, 64, -25],
  [Sprout, 88, 14, 56, 15],
  [Leaf, 80, 72, 72, 140],
  [Sprout, 14, 78, 52, -10],
] as const;

/** Page background: earthy olive-sage green (it pairs with the espresso panels and orange accents) with soft glows, a faint dot grid and swaying leaves.
    Fixed, so it stays on screen while scrolling. On large screens it starts after the sidebar (w-72). */
function Canvas() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[#f2f3e7] via-[#e6e9d6] to-[#d5ddc2] lg:left-72">
      <style>{`
        @keyframes rs-sway { 50% { transform: translateY(-14px) rotate(calc(var(--r) + 10deg)) } }
        .rs-sway { transform: rotate(var(--r)); animation: rs-sway 9s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .rs-sway { animation: none } }
      `}</style>

      {/* Glows: muted sage and olive, plus a touch of warm amber to tie in with the rest of the app */}
      <div className="absolute -left-[10%] -top-[20%] aspect-square w-[45%] rounded-full bg-[#a3b18a]/45 blur-3xl" />
      <div className="absolute -bottom-[25%] -right-[10%] aspect-square w-[40%] rounded-full bg-[#b9c58f]/40 blur-3xl" />
      <div className="absolute -bottom-[10%] left-[20%] aspect-square w-[20%] rounded-full bg-amber-300/30 blur-3xl" />

      <div className="absolute inset-0 [background-image:radial-gradient(rgba(85,99,50,0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      {HERBS.map(([Icon, left, top, size, rot], i) => (
        <Icon
          key={i}
          className="rs-sway absolute text-[#4d5d2a]/[0.13]"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${-i * 2}s`, "--r": `${rot}deg` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

export default function DashboardShell({ children }: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative isolate flex min-h-screen bg-[#e6e9d6]">
      <Canvas />

      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}