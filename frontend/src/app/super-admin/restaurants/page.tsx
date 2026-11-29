"use client";

import { useMemo, useState } from "react";

import {
  Building2,
  ChevronDown,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react";

import DashboardShell from "@/components/dashboard/dashboard-shell";
import AddRestaurantModal from "@/components/restaurants/add-restaurant-modal";

import type { CreateRestaurantInput } from "@/types/restaurant";

interface Restaurant {
  id: string;
  name: string;
  admin: string;
  email: string;
  orders: string;
  status: "Active" | "Pending";
}


const statusStyles: Record<
  Restaurant["status"],
  string
> = {
  Active: "bg-emerald-50 text-emerald-600",
  Pending: "bg-amber-50 text-amber-600",
};

export default function RestaurantsPage() {
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<
    "All" | Restaurant["status"]
  >("All");
const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredRestaurants = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name
          .toLowerCase()
          .includes(searchTerm) ||
        restaurant.admin
          .toLowerCase()
          .includes(searchTerm) ||
        restaurant.email
          .toLowerCase()
          .includes(searchTerm);

      const matchesStatus =
        status === "All" ||
        restaurant.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const handleAddRestaurant = async (
    data: CreateRestaurantInput
  ) => {
    try {
      setIsSubmitting(true);

      // API integration will be added here.
      // For now, just inspect the submitted data.
      console.log("Restaurant form submitted:", data);

      // We will replace the console.log with:
      // await restaurantService.createRestaurant(data);

      setIsAddModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
  };

  return (
    
      <DashboardShell>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-orange-500">
                Platform Management
              </p>

              <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                Restaurants
              </h1>

              <p className="mt-2 text-sm text-stone-500">
                Manage all restaurants registered on the
                Manage Resto platform.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
            >
              <Plus className="h-4 w-4" />
              Add Restaurant
            </button>
          </div>

          {/* Search + Filter */}
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />

                <input
                  type="text"
                  placeholder="Search restaurants..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  className="h-11 w-full rounded-xl border border-stone-200 bg-stone-50 pl-10 pr-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Status Filter */}
              <div className="relative sm:w-40">
                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(
                      event.target.value as
                        | "All"
                        | Restaurant["status"]
                    )
                  }
                  className="h-11 w-full appearance-none rounded-xl border border-stone-200 bg-stone-50 px-4 pr-10 text-sm font-medium text-stone-600 outline-none transition hover:bg-stone-100 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
                >
                  <option value="All">
                    Status: All
                  </option>

                  <option value="Active">
                    Active
                  </option>

                  <option value="Pending">
                    Pending
                  </option>
                </select>

                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-stone-500">
              Showing{" "}
              <span className="font-semibold text-stone-700">
                {filteredRestaurants.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-stone-700">
                {restaurants.length}
              </span>{" "}
              restaurants
            </p>

            {(search || status !== "All") && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-orange-500 transition hover:text-orange-600"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px]">
                <thead className="border-b border-stone-200 bg-stone-50">
                  <tr>
                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Restaurant
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Business Admin
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Status
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Orders
                    </th>

                    <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-stone-100">
                  {filteredRestaurants.map(
                    (restaurant) => (
                      <tr
                        key={restaurant.id}
                        className="transition hover:bg-stone-50"
                      >
                        {/* Restaurant */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                              <Building2 className="h-5 w-5" />
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-stone-900">
                                {restaurant.name}
                              </p>

                              <p className="mt-0.5 text-xs text-stone-400">
                                Restaurant ID:{" "}
                                {restaurant.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Admin */}
                        <td className="px-5 py-4">
                          <p className="text-sm font-medium text-stone-700">
                            {restaurant.admin}
                          </p>

                          <p className="mt-0.5 text-xs text-stone-400">
                            {restaurant.email}
                          </p>
                        </td>

                        {/* Status */}
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[restaurant.status]}`}
                          >
                            {restaurant.status}
                          </span>
                        </td>

                        {/* Orders */}
                        <td className="px-5 py-4">
                          <span className="text-sm font-semibold text-stone-900">
                            {restaurant.orders}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            aria-label={`Actions for ${restaurant.name}`}
                            className="rounded-lg p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
                          >
                            <MoreHorizontal className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {filteredRestaurants.map(
              (restaurant) => (
                <div
                  key={restaurant.id}
                  className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                        <Building2 className="h-5 w-5" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-stone-900">
                          {restaurant.name}
                        </p>

                        <p className="truncate text-xs text-stone-400">
                          {restaurant.email}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={`Actions for ${restaurant.name}`}
                      className="shrink-0 rounded-lg p-2 text-stone-500 transition hover:bg-stone-100"
                    >
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4">
                    <div>
                      <p className="text-xs text-stone-400">
                        Business Admin
                      </p>

                      <p className="mt-1 text-sm font-medium text-stone-700">
                        {restaurant.admin}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-stone-400">
                        Orders
                      </p>

                      <p className="mt-1 text-sm font-semibold text-stone-900">
                        {restaurant.orders}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[restaurant.status]}`}
                    >
                      {restaurant.status}
                    </span>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Empty State */}
          {filteredRestaurants.length === 0 && (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-stone-100 text-stone-400">
                <Search className="h-5 w-5" />
              </div>

              <h2 className="mt-4 text-base font-semibold text-stone-900">
                No restaurants found
              </h2>

              <p className="mx-auto mt-1 max-w-sm text-sm text-stone-500">
                Try changing your search or status filter
                to find a restaurant.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-orange-500 hover:text-orange-600"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Add Restaurant Modal */}
        <AddRestaurantModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddRestaurant}
          isSubmitting={isSubmitting}
        />
      </DashboardShell>
   
  );
}