import Link from "next/link";

interface Restaurant {
  id: string;
  name: string;
  admin: string;
  orders: string;
  status: "Active" | "Pending";
}

const restaurants: Restaurant[] = [
  { id: "1", name: "The Food House", admin: "John Doe", orders: "1,240", status: "Active" },
  { id: "2", name: "Urban Bites", admin: "Sarah Smith", orders: "986", status: "Active" },
  { id: "3", name: "Cafe Aroma", admin: "David Wilson", orders: "542", status: "Pending" },
  { id: "4", name: "Taste Corner", admin: "Michael Brown", orders: "428", status: "Active" },
];

// Each status has its own colors (full class names, as Tailwind needs).
const statusStyles: Record<Restaurant["status"], { pill: string; dot: string }> = {
  Active: { pill: "bg-emerald-400/15 text-emerald-300", dot: "bg-emerald-300" },
  Pending: { pill: "bg-amber-400/15 text-amber-300", dot: "bg-amber-300" },
};

// The bar under each order count compares it to the busiest restaurant.
const toNumber = (orders: string) => Number(orders.replace(/,/g, ""));
const maxOrders = Math.max(...restaurants.map((r) => toNumber(r.orders)));

export default function RestaurantOverview() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#2b1409] via-[#1c120c] to-[#3a1708] text-white shadow-xl shadow-orange-900/10">
      <style>{`
        @keyframes rs-up    { from { opacity: 0; transform: translateY(10px) } }
        @keyframes rs-glow  { 50% { transform: translate(-24px, 20px); opacity: .85 } }
        @keyframes rs-grow  { from { transform: scaleX(0) } }
        .rs-up   { animation: rs-up .5s cubic-bezier(.22, 1, .36, 1) both }
        .rs-glow { animation: rs-glow 14s ease-in-out infinite }
        .rs-bar  { transform-origin: left; animation: rs-grow .9s cubic-bezier(.22, 1, .36, 1) .3s both }
        @media (prefers-reduced-motion: reduce) { .rs-up, .rs-glow, .rs-bar { animation: none } }
      `}</style>

      {/* Background: warm lights (on the opposite corners from Recent Orders) and a faint dot texture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="rs-glow absolute -right-[10%] -top-[30%] aspect-square w-[45%] rounded-full bg-orange-500/25 blur-3xl" />
        <div className="rs-glow absolute -bottom-[40%] -left-[5%] aspect-square w-[40%] rounded-full bg-amber-500/15 blur-3xl [animation-delay:-7s]" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,180,100,0.13)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-base font-semibold">Restaurant Overview</h2>
          <p className="mt-1 text-sm text-white/55">Monitor restaurants registered on the platform.</p>
        </div>

        <Link href="/super-admin/restaurants" className="shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-orange-300 transition hover:bg-white/10 hover:text-orange-200">
          View all
        </Link>
      </div>

      <ul className="divide-y divide-white/10">
        {restaurants.map((restaurant, i) => {
          const { pill, dot } = statusStyles[restaurant.status];

          return (
            <li
              key={restaurant.id}
              style={{ animationDelay: `${i * 80}ms` }}
              className="rs-up flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-white/[0.05] sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-bold shadow-lg shadow-orange-500/25">
                  {restaurant.name.charAt(0).toUpperCase()}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{restaurant.name}</p>
                  <p className="truncate text-xs text-white/55">Admin: {restaurant.admin}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 sm:justify-end">
                <div className="w-28">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-white/45">Orders</span>
                    <span className="text-sm font-semibold tabular-nums">{restaurant.orders}</span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="rs-bar h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-300"
                      style={{ width: `${(toNumber(restaurant.orders) / maxOrders) * 100}%` }}
                    />
                  </div>
                </div>

                <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${pill}`}>
                  <span className={`size-1.5 rounded-full ${dot} ${restaurant.status === "Pending" ? "animate-pulse" : ""}`} />
                  {restaurant.status}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}