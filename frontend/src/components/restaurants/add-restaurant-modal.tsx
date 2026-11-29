"use client";

import { X } from "lucide-react";

import RestaurantForm from "./restaurant-form";
import type { CreateRestaurantInput } from "@/types/restaurant";

interface AddRestaurantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (
    data: CreateRestaurantInput
  ) => void | Promise<void>;
  isSubmitting?: boolean;
}

export default function AddRestaurantModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
}: AddRestaurantModalProps) {
  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (data: CreateRestaurantInput) => {
    if (!onSubmit) {
      return;
    }

    await onSubmit(data);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-restaurant-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-stone-200 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="add-restaurant-title"
              className="text-lg font-bold text-stone-900"
            >
              Add Restaurant
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Create a restaurant and its business admin account.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close add restaurant modal"
            className="rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <div className="overflow-y-auto px-5 py-6 sm:px-6">
          <RestaurantForm
            onCancel={onClose}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  );
}