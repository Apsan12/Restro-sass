import Link from "next/link";
import { Building2, CheckCircle2, UserPlus, Utensils, type LucideIcon } from "lucide-react";

// Each tone has its own colors (full class names, as Tailwind needs).
const TONES = {
  orange: "bg-orange-400/15 text-orange-300 ring-orange-400/25",
  sky: "bg-sky-400/15 text-sky-300 ring-sky-400/25",
  emerald: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/25",
  violet: "bg-violet-400/15 text-violet-300 ring-violet-400/25",
};

interface Activity {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: LucideIcon;
  tone: keyof typeof TONES;
}

const activities: Activity[] = [
  { id: "1", title: "New restaurant registered", description: "The Food House joined Manage Resto", time: "10 minutes ago", icon: Building2, tone: "orange" },
  { id: "2", title: "Business Admin created", description: "Sarah Smith was added as a Business Admin", time: "32 minutes ago", icon: UserPlus, tone: "sky" },
  { id: "3", title: "Restaurant activated", description: "Urban Bites is now active on the platform", time: "1 hour ago", icon: CheckCircle2, tone: "emerald" },
  { id: "4", title: "Menu activity", description: "Cafe Aroma added 12 new menu items", time: "2 hours ago", icon: Utensils, tone: "violet" },
];

export default function RecentPlatformActivity() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#2b1409] via-[#1c120c] to-[#3a1708] text-white shadow-xl shadow-orange-900/10">
      <style>{`
        @keyframes rs-pop  { from { opacity: 0; transform: translateY(18px) scale(.92) } }
        @keyframes rs-icon { from { transform: scale(0) rotate(-45deg) } }
        @keyframes rs-draw { from { transform: scaleY(0) } }
        @keyframes rs-glow { 50% { transform: translate(24px, -20px); opacity: .85 } }
        .rs-pop  { animation: rs-pop .6s cubic-bezier(.34, 1.56, .64, 1) both }
        .rs-icon { animation: rs-icon .55s cubic-bezier(.34, 1.56, .64, 1) both }
        .rs-draw { transform-origin: top; animation: rs-draw .5s ease-out both }
        .rs-glow { animation: rs-glow 14s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .rs-pop, .rs-icon, .rs-draw, .rs-glow { animation: none } }
      `}</style>

      {/* Background: warm lights and a faint dot texture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="rs-glow absolute -left-[10%] -top-[30%] aspect-square w-[45%] rounded-full bg-orange-500/25 blur-3xl" />
        <div className="rs-glow absolute -bottom-[40%] -right-[5%] aspect-square w-[40%] rounded-full bg-red-500/15 blur-3xl [animation-delay:-7s]" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,180,100,0.13)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-base font-semibold">Recent Platform Activity</h2>
          <p className="mt-1 text-sm text-white/55">Recent activity across Manage Resto.</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-xs font-medium text-orange-200 sm:flex">
            <span className="size-1.5 animate-pulse rounded-full bg-orange-400" /> Live
          </span>
          <Link href="/super-admin/activity" className="rounded-lg px-2 py-1 text-sm font-semibold text-orange-300 transition hover:bg-white/10 hover:text-orange-200">
            View all
          </Link>
        </div>
      </div>

      {/* Timeline: each item pops in, its icon spins into place, and the line draws down to the next one */}
      <ul className="py-2">
        {activities.map(({ id, title, description, time, icon: Icon, tone }, i) => {
          const delay = i * 140;
          const isLast = i === activities.length - 1;

          return (
            <li
              key={id}
              style={{ animationDelay: `${delay}ms` }}
              className="rs-pop group flex items-start gap-4 px-5 py-3 transition-colors hover:bg-white/[0.04] sm:px-6"
            >
              <div className="relative shrink-0 self-stretch">
                {i === 0 && <span className="absolute left-0 top-0 size-10 animate-ping rounded-xl bg-orange-400/30 [animation-duration:2.5s]" />}

                <span
                  style={{ animationDelay: `${delay + 150}ms` }}
                  className={`rs-icon relative flex size-10 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${TONES[tone]}`}
                >
                  <Icon className="size-5" />
                </span>

                {!isLast && (
                  <span
                    style={{ animationDelay: `${delay + 350}ms` }}
                    className="rs-draw absolute -bottom-6 left-1/2 top-12 w-px -translate-x-1/2 bg-gradient-to-b from-white/25 to-white/5"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1 pb-1">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <p className="text-sm font-semibold">{title}</p>
                  <span className="shrink-0 text-xs text-white/40">{time}</span>
                </div>
                <p className="mt-1 text-sm text-white/55">{description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}