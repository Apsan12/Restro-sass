import ProtectedRoute from "@/components/protected-route";
import { AccountRole } from "@/types/roles";

interface SuperAdminLayoutProps {
  children: React.ReactNode;
}

export default function SuperAdminLayout({
  children,
}: SuperAdminLayoutProps) {
  return (
    <ProtectedRoute
      allowedRoles={[AccountRole.SUPER_ADMIN]}
    >
      {children}
    </ProtectedRoute>
  );
}