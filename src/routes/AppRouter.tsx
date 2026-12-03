import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../components/dashboard/layout/DashboardLayout";
import Home from "../pages/app/Landing/Home";
import Shop from "../pages/app/Shop/Shop";

// Auth
import Login from "../pages/auth/Auth";          // 👈 customer login
import AdminLogin from "../pages/admin/AdminLogin"; // 👈 admin login

// Dashboard Pages
import DashboardHome from "../pages/dashboard/DashboardHome";
import Categories from "../pages/dashboard/Categories";
import Products from "../pages/dashboard/Products";
import ProductDetail from "../pages/dashboard/ProductDetail";
import Orders from "../pages/dashboard/Orders";
import Users from "../pages/dashboard/Users";
import Brands from "../pages/dashboard/Brands";
import Warehouse from "../pages/dashboard/Warehouse";
import Supplier from "../pages/dashboard/Supplier";
import Settings from "../pages/dashboard/Settings";
import Scan from "../pages/dashboard/Scan";
import Checkin from "../pages/dashboard/CheckIn";
import InventoryCounts from "../pages/dashboard/InventoryCounts";
import InventoryCountDetail from "../pages/dashboard/InventoryCountDetail";
import NotFound from "../pages/errors/NotFound";

const ADMIN_PREFIX = import.meta.env.VITE_ADMIN_PREFIX_PATH;
const ADMIN_ROLES = ["super_admin", "admin1", "admin2"];

const AppRouter = () => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const isAdmin = !!user && ADMIN_ROLES.includes(user.role);

  // Avoid flash of wrong page while auth restores
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-gray-500">
        Loading…
      </div>
    );
  }

  return (
    <Routes>
      {/* ═══ CUSTOMER LOGIN ═══ */}
      <Route
        path="/login"
        element={
          !isAuthenticated ? <Login /> : <Navigate to="/" replace />
        }
      />

      {/* ═══ ADMIN LOGIN — secret route ═══ */}
      <Route
        path={`${ADMIN_PREFIX}/login`}
        element={
          !isAuthenticated ? (
            <AdminLogin />
          ) : isAdmin ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/" replace />   // logged-in customer → not allowed here
          )
        }
      />

      {/* ═══ DASHBOARD (admin-only) ═══ */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="categories" element={<Categories />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="orders" element={<Orders />} />
        <Route path="customers" element={<Users />} />
        <Route path="users" element={<Users />} />
        <Route path="settings" element={<Settings />} />
        <Route path="brands" element={<Brands />} />
        <Route path="warehouse" element={<Warehouse />} />
        <Route path="supplier" element={<Supplier />} />
        <Route path="scanner" element={<Scan />} />
        <Route path="inventory" element={<Checkin />} />
        <Route path="inventory_operations" element={<InventoryCounts />} />
        <Route path=":id" element={<InventoryCountDetail />} />
      </Route>

      {/* ═══ STOREFRONT ═══ */}
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />

      {/* ═══ 404 (single catch-all) ═══ */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRouter;