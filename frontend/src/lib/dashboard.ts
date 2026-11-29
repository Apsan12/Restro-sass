import { AccountRole } from "@/types/roles";

export const getDashboardPath = (
  role: AccountRole
): string => {
  switch (role) {
    case AccountRole.SUPER_ADMIN:
      return "/super-admin";

    case AccountRole.BUSINESS_ADMIN:
      return "/dashboard";

    case AccountRole.STAFF:
      return "/staff";

    case AccountRole.KITCHEN_STAFF:
      return "/staff";

    default:
      return "/login";
  }
};