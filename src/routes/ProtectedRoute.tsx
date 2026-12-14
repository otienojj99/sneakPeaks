// src/routes/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import LoadingSpinner from "../components/common/LoadingSpinner";
import NotFound from "../pages/errors/NotFound";

// const ADMIN_PREFIX = import.meta.env.VITE_ADMIN_PREFIX_PATH;
const ADMIN_ROLES = ["super_admin", "admin1", "admin2"];

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) return <LoadingSpinner />;

  // Not logged in → go to admin login (secret path)
  if (!isAuthenticated || !user) {
    return <NotFound />;
  }

  // Logged in but not admin → pretend the dashboard doesn't exist
  if (!ADMIN_ROLES.includes(user.role)) {
    return <Navigate to="/" replace />; // or <NotFound />
  }

  return <>{children}</>;
}
