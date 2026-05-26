import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "sonner";
import { useAppStore } from "@/stores/appStore";

// Public Pages
import Home from "@/pages/public/Home";
import Features from "@/pages/public/Features";
import Solutions from "@/pages/public/Solutions";
import Pricing from "@/pages/public/Pricing";
import About from "@/pages/public/About";
import Contact from "@/pages/public/Contact";
import Login from "@/pages/public/Login";
import Signup from "@/pages/public/Signup";
import Changelog from "@/pages/public/Changelog";
import Roadmap from "@/pages/public/Roadmap";
import Documentation from "@/pages/public/Documentation";
import ApiReference from "@/pages/public/ApiReference";
import VideoTutorials from "@/pages/public/VideoTutorials";
import Blog from "@/pages/public/Blog";
import Community from "@/pages/public/Community";
import Careers from "@/pages/public/Careers";
import PressKit from "@/pages/public/PressKit";
import PrivacyPolicy from "@/pages/public/PrivacyPolicy";
import TermsOfService from "@/pages/public/TermsOfService";
import CookiePolicy from "@/pages/public/CookiePolicy";

// Dashboard Pages — Business Owner
import BusinessOwnerDashboard from "@/pages/dashboard/BusinessOwner/index";
import AnalyticsPage from "@/pages/dashboard/BusinessOwner/Analytics";
import BranchManagement from "@/pages/dashboard/BusinessOwner/Branches";
import EmployeeManagement from "@/pages/dashboard/BusinessOwner/Employees";
import SalesOverview from "@/pages/dashboard/BusinessOwner/SalesOverview";
import ProcurementOverview from "@/pages/dashboard/BusinessOwner/ProcurementOverview";
import BusinessSettings from "@/pages/dashboard/BusinessOwner/Settings";

// Dashboard Pages — Store Manager (single component handles all tabs via route)
import StoreManagerDashboard from "@/pages/dashboard/StoreManager/index";
import StoreInventoryPage from "@/pages/dashboard/StoreManager/InventoryPage";

// Dashboard Pages — Warehouse Manager (single component handles all tabs via route)
import WarehouseManagerDashboard from "@/pages/dashboard/WarehouseManager/index";
import WarehouseMapPage from "@/pages/dashboard/WarehouseManager/WarehouseMap";
import DispatchPage from "@/pages/dashboard/WarehouseManager/DispatchPage";

// Dashboard Pages — Sales Executive (single component handles all tabs via route)
import SalesExecutiveDashboard from "@/pages/dashboard/SalesExecutive/index";
import QuotationsPage from "@/pages/dashboard/SalesExecutive/Quotations";
import ShipmentTracking from "@/pages/dashboard/SalesExecutive/ShipmentTracking";

// Dashboard Pages — Supplier (single component handles all tabs via route)
import SupplierDashboard from "@/pages/dashboard/Supplier/index";

// Dashboard Pages — Accountant (single component handles all tabs via route)
import AccountantDashboard from "@/pages/dashboard/Accountant/index";
import PLReport from "@/pages/dashboard/Accountant/PLReport";
import BalanceSheet from "@/pages/dashboard/Accountant/BalanceSheet";
import GSTReports from "@/pages/dashboard/Accountant/GSTReports";

// Dashboard Pages — Admin (single component handles all tabs via route)
import AdminDashboard from "@/pages/dashboard/Admin/index";

// Shared Pages
import ProductsPage from "@/pages/dashboard/shared/ProductsPage";

// Not Found
import NotFound from "@/pages/NotFound";

// Auto scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: { fontFamily: "Inter, sans-serif", fontSize: "14px" },
        }}
      />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/changelog" element={<Changelog />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/docs" element={<Documentation />} />
        <Route path="/api-reference" element={<ApiReference />} />
        <Route path="/video-tutorials" element={<VideoTutorials />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/community" element={<Community />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/press-kit" element={<PressKit />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />

        {/* ─── Business Owner Dashboard ─── */}
        <Route path="/dashboard/owner" element={<ProtectedRoute><BusinessOwnerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/owner/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
        <Route path="/dashboard/owner/branches" element={<ProtectedRoute><BranchManagement /></ProtectedRoute>} />
        <Route path="/dashboard/owner/employees" element={<ProtectedRoute><EmployeeManagement /></ProtectedRoute>} />
        <Route path="/dashboard/owner/sales" element={<ProtectedRoute><SalesOverview /></ProtectedRoute>} />
        <Route path="/dashboard/owner/procurement" element={<ProtectedRoute><ProcurementOverview /></ProtectedRoute>} />
        <Route path="/dashboard/owner/products" element={<ProtectedRoute><ProductsPage /></ProtectedRoute>} />
        <Route path="/dashboard/owner/inventory" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/owner/finance" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/owner/companies" element={<ProtectedRoute><BusinessOwnerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/owner/settings" element={<ProtectedRoute><BusinessSettings /></ProtectedRoute>} />

        {/* ─── Store Manager Dashboard ─── */}
        <Route path="/dashboard/store" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/store/products" element={<ProtectedRoute><ProductsPage /></ProtectedRoute>} />
        <Route path="/dashboard/store/stock" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/store/transfers" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/store/alerts" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/store/pos" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/store/orders" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/store/returns" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/store/reports" element={<ProtectedRoute><StoreManagerDashboard /></ProtectedRoute>} />

        {/* ─── Warehouse Manager Dashboard ─── */}
        <Route path="/dashboard/warehouse" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/map" element={<ProtectedRoute><WarehouseMapPage /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/inventory" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/grn" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/dispatch" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/transfers" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/picking" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/packing" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/audit" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/warehouse/reports" element={<ProtectedRoute><WarehouseManagerDashboard /></ProtectedRoute>} />

        {/* ─── Sales Executive Dashboard ─── */}
        <Route path="/dashboard/sales" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/sales/quotations" element={<ProtectedRoute><QuotationsPage /></ProtectedRoute>} />
        <Route path="/dashboard/sales/orders" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/sales/pos" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/sales/returns" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/sales/customers" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/sales/crm" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/sales/leads" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/sales/logistics" element={<ProtectedRoute><ShipmentTracking /></ProtectedRoute>} />
        <Route path="/dashboard/sales/reports" element={<ProtectedRoute><SalesExecutiveDashboard /></ProtectedRoute>} />

        {/* ─── Supplier Dashboard ─── */}
        <Route path="/dashboard/supplier" element={<ProtectedRoute><SupplierDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/supplier/orders" element={<ProtectedRoute><SupplierDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/supplier/deliveries" element={<ProtectedRoute><SupplierDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/supplier/invoices" element={<ProtectedRoute><SupplierDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/supplier/payments" element={<ProtectedRoute><SupplierDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/supplier/history" element={<ProtectedRoute><SupplierDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/supplier/products" element={<ProtectedRoute><SupplierDashboard /></ProtectedRoute>} />

        {/* ─── Accountant Dashboard ─── */}
        <Route path="/dashboard/accounts" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/invoices" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/income" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/expenses" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/gst" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/ledger" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/pnl" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/balance" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/payments" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/accounts/transactions" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />

        {/* ─── Admin Dashboard ─── */}
        <Route path="/dashboard/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/users" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/roles" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/subscriptions" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/logs" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/security" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/monitor" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/companies" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/settings" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />

        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
