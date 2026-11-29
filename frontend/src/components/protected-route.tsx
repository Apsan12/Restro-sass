"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { getDashboardPath } from "@/lib/dashboard";
import { useAuthStore } from "@/stores/auth.store";
import { AccountRole } from "@/types/roles";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: AccountRole[];
}

export default function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();

  const user = useAuthStore((state) => state.user);

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );

  useEffect(() => {
    if (!isInitialized) {
      return;
    }

    // Not logged in
    if (!isAuthenticated || !user) {
      router.replace(
        `/login?redirect=${encodeURIComponent(pathname)}`
      );

      return;
    }

    // Logged in but wrong role
    if (
      allowedRoles &&
      !allowedRoles.includes(user.role)
    ) {
      router.replace(getDashboardPath(user.role));
    }
  }, [
    isInitialized,
    isAuthenticated,
    user,
    allowedRoles,
    pathname,
    router,
  ]);

  // Still initializing auth
  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f6f2]">
        <p className="text-sm text-stone-500">
          Loading Manage Resto...
        </p>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated || !user) {
    return null;
  }

  // Wrong role
  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return null;
  }

  return <>{children}</>;
}