"use client";

import { useRef, useState } from "react";
import { Eye, EyeOff, ImagePlus, Loader2, X } from "lucide-react";
import { useForm } from "react-hook-form";

import type { CreateRestaurantInput } from "@/types/restaurant";

interface RestaurantFormProps {
  onSubmit?: (
    data: CreateRestaurantInput
  ) => void | Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const MAX_LOGO_SIZE = 2 * 1024 * 1024;

const ALLOWED_LOGO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function RestaurantForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: RestaurantFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const [logo, setLogo] = useState<File | undefined>();

  const [logoPreview, setLogoPreview] = useState<
    string | undefined
  >();

  const [logoError, setLogoError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateRestaurantInput>({
    defaultValues: {
      restaurant: {
        name: "",
        email: "",
        phone: "",
        address: "",
      },
      admin: {
        name: "",
        email: "",
        password: "",
      },
    },
  });

  const handleLogoChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setLogoError("");

    if (!ALLOWED_LOGO_TYPES.includes(file.type)) {
      setLogoError(
        "Only JPEG, PNG, and WebP images are allowed."
      );

      event.target.value = "";
      return;
    }

    if (file.size > MAX_LOGO_SIZE) {
      setLogoError("Logo size must be less than 2 MB.");

      event.target.value = "";
      return;
    }

    setLogo(file);

    const previewUrl = URL.createObjectURL(file);

    setLogoPreview(previewUrl);
  };

  const handleRemoveLogo = () => {
    setLogo(undefined);
    setLogoPreview(undefined);
    setLogoError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const submitForm = async (
    data: CreateRestaurantInput
  ) => {
    await onSubmit?.({
      ...data,
      logo,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      className="space-y-6"
    >
      {/* Restaurant Information */}
      <section>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-stone-900">
            Restaurant Information
          </h3>

          <p className="mt-1 text-xs text-stone-500">
            Basic information about the restaurant.
          </p>
        </div>

        <div className="space-y-5">
          {/* Restaurant Logo */}
          <div>
            <label className="text-sm font-medium text-stone-700">
              Restaurant Logo
            </label>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              {logoPreview ? (
                <div className="relative h-24 w-24 shrink-0">
                  <img
                    src={logoPreview}
                    alt="Restaurant logo preview"
                    className="h-24 w-24 rounded-2xl border border-stone-200 object-cover"
                  />

                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    disabled={isSubmitting}
                    aria-label="Remove restaurant logo"
                    className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-500 shadow-sm transition hover:bg-stone-100 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 text-stone-400">
                  <ImagePlus className="h-7 w-7" />
                </div>
              )}

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleLogoChange}
                  disabled={isSubmitting}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isSubmitting}
                  className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 shadow-sm transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {logo ? "Change Logo" : "Choose Logo"}
                </button>

                <p className="mt-2 text-xs text-stone-400">
                  JPEG, PNG or WebP · Maximum 2 MB
                </p>
              </div>
            </div>

            {logoError && (
              <p className="mt-2 text-xs font-medium text-red-500">
                {logoError}
              </p>
            )}
          </div>

          {/* Restaurant Name */}
          <div>
            <label
              htmlFor="restaurant-name"
              className="text-sm font-medium text-stone-700"
            >
              Restaurant Name
            </label>

            <input
              id="restaurant-name"
              type="text"
              placeholder="e.g. The Food House"
              {...register("restaurant.name", {
                required: "Restaurant name is required",
                minLength: {
                  value: 2,
                  message:
                    "Restaurant name must be at least 2 characters",
                },
                maxLength: {
                  value: 100,
                  message:
                    "Restaurant name cannot exceed 100 characters",
                },
              })}
              className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
            />

            {errors.restaurant?.name && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.restaurant.name.message}
              </p>
            )}
          </div>

          {/* Restaurant Email */}
          <div>
            <label
              htmlFor="restaurant-email"
              className="text-sm font-medium text-stone-700"
            >
              Restaurant Email
            </label>

            <input
              id="restaurant-email"
              type="email"
              placeholder="restaurant@example.com"
              {...register("restaurant.email", {
                required: "Restaurant email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message:
                    "Please enter a valid email address",
                },
              })}
              className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
            />

            {errors.restaurant?.email && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.restaurant.email.message}
              </p>
            )}
          </div>

          {/* Phone + Address */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="restaurant-phone"
                className="text-sm font-medium text-stone-700"
              >
                Phone
              </label>

              <input
                id="restaurant-phone"
                type="tel"
                placeholder="9800000000"
                {...register("restaurant.phone")}
                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label
                htmlFor="restaurant-address"
                className="text-sm font-medium text-stone-700"
              >
                Address
              </label>

              <input
                id="restaurant-address"
                type="text"
                placeholder="Kathmandu"
                {...register("restaurant.address")}
                className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Business Admin */}
      <section className="border-t border-stone-200 pt-6">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-stone-900">
            Business Admin
          </h3>

          <p className="mt-1 text-xs text-stone-500">
            Login account for managing this restaurant.
          </p>
        </div>

        <div className="space-y-5">
          {/* Admin Name */}
          <div>
            <label
              htmlFor="admin-name"
              className="text-sm font-medium text-stone-700"
            >
              Admin Name
            </label>

            <input
              id="admin-name"
              type="text"
              placeholder="John Doe"
              {...register("admin.name", {
                required: "Admin name is required",
                minLength: {
                  value: 2,
                  message:
                    "Admin name must be at least 2 characters",
                },
                maxLength: {
                  value: 100,
                  message:
                    "Admin name cannot exceed 100 characters",
                },
              })}
              className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
            />

            {errors.admin?.name && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.admin.name.message}
              </p>
            )}
          </div>

          {/* Admin Email */}
          <div>
            <label
              htmlFor="admin-email"
              className="text-sm font-medium text-stone-700"
            >
              Admin Email
            </label>

            <input
              id="admin-email"
              type="email"
              placeholder="admin@example.com"
              {...register("admin.email", {
                required: "Admin email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message:
                    "Please enter a valid email address",
                },
              })}
              className="mt-2 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
            />

            {errors.admin?.email && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.admin.email.message}
              </p>
            )}
          </div>

          {/* Admin Password */}
          <div>
            <label
              htmlFor="admin-password"
              className="text-sm font-medium text-stone-700"
            >
              Password
            </label>

            <div className="relative mt-2">
              <input
                id="admin-password"
                type={
                  showPassword ? "text" : "password"
                }
                placeholder="Minimum 6 characters"
                {...register("admin.password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message:
                      "Password must be at least 6 characters",
                  },
                })}
                className="h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 pr-11 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((value) => !value)
                }
                disabled={isSubmitting}
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {errors.admin?.password && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.admin.password.message}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-stone-200 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="h-11 rounded-xl border border-stone-200 px-5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}

          {isSubmitting
            ? "Creating..."
            : "Add Restaurant"}
        </button>
      </div>
    </form>
  );
}