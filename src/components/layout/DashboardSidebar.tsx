import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiStore3Line, RiDashboardLine, RiShoppingBagLine, RiBox3Line,
  RiTruckLine, RiMoneyDollarCircleLine, RiUserLine, RiBuildingLine,
  RiBarChartLine, RiSettingsLine, RiLogoutBoxLine, RiNotificationLine,
  RiArrowLeftLine, RiArrowRightLine, RiPriceTag3Line, RiFileListLine,
  RiShieldLine, RiMapPinLine, RiGroup2Line, RiCurrencyLine, RiExchangeLine,
  RiAlertLine, RiCheckLine,
} from "react-icons/ri";
import { FiGitBranch, FiHeadphones, FiList, FiPackage, FiActivity } from "react-icons/fi";
import { useAppStore } from "@/stores/appStore";
import type { UserRole } from "@/types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  badge?: number;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

const ROLE_NAV: Record<UserRole, NavGroup[]> = {
  business_owner: [
    {
      group: "Overview",
      items: [
        { label: "Dashboard", href: "/dashboard/owner", icon: RiDashboardLine },
        { label: "Analytics", href: "/dashboard/owner/analytics", icon: RiBarChartLine },
      ],
    },
    {
      group: "Business",
      items: [
        { label: "Companies", href: "/dashboard/owner/companies", icon: RiBuildingLine },
        { label: "Branches", href: "/dashboard/owner/branches", icon: RiMapPinLine },
        { label: "Employees", href: "/dashboard/owner/employees", icon: RiGroup2Line },
      ],
    },
    {
      group: "Operations",
      items: [
        { label: "Products", href: "/dashboard/owner/products", icon: RiBox3Line },
        { label: "Inventory", href: "/dashboard/owner/inventory", icon: RiStore3Line },
        { label: "Sales", href: "/dashboard/owner/sales", icon: RiShoppingBagLine },
        { label: "Procurement", href: "/dashboard/owner/procurement", icon: RiTruckLine },
        { label: "Finance", href: "/dashboard/owner/finance", icon: RiMoneyDollarCircleLine },
      ],
    },
    {
      group: "System",
      items: [
        { label: "Settings", href: "/dashboard/owner/settings", icon: RiSettingsLine },
      ],
    },
  ],
  store_manager: [
    {
      group: "Overview",
      items: [
        { label: "Dashboard", href: "/dashboard/store", icon: RiDashboardLine },
      ],
    },
    {
      group: "Inventory",
      items: [
        { label: "Products", href: "/dashboard/store/products", icon: RiBox3Line },
        { label: "Stock Management", href: "/dashboard/store/stock", icon: RiStore3Line },
        { label: "Stock Transfers", href: "/dashboard/store/transfers", icon: RiExchangeLine },
        { label: "Low Stock Alerts", href: "/dashboard/store/alerts", icon: RiAlertLine },
      ],
    },
    {
      group: "Sales",
      items: [
        { label: "POS / Billing", href: "/dashboard/store/pos", icon: RiPriceTag3Line },
        { label: "Sales Orders", href: "/dashboard/store/orders", icon: RiFileListLine },
        { label: "Returns", href: "/dashboard/store/returns", icon: RiExchangeLine },
      ],
    },
    {
      group: "Reports",
      items: [
        { label: "Store Reports", href: "/dashboard/store/reports", icon: RiBarChartLine },
      ],
    },
  ],
  warehouse_manager: [
    {
      group: "Overview",
      items: [{ label: "Dashboard", href: "/dashboard/warehouse", icon: RiDashboardLine }],
    },
    {
      group: "Warehouse",
      items: [
        { label: "Warehouse Map", href: "/dashboard/warehouse/map", icon: RiMapPinLine },
        { label: "Inventory", href: "/dashboard/warehouse/inventory", icon: RiBox3Line },
        { label: "Goods Receiving", href: "/dashboard/warehouse/grn", icon: RiTruckLine },
        { label: "Dispatch", href: "/dashboard/warehouse/dispatch", icon: FiPackage },
        { label: "Stock Transfers", href: "/dashboard/warehouse/transfers", icon: RiExchangeLine },
      ],
    },
    {
      group: "Operations",
      items: [
        { label: "Picking", href: "/dashboard/warehouse/picking", icon: RiCheckLine },
        { label: "Packing", href: "/dashboard/warehouse/packing", icon: FiPackage },
        { label: "Inventory Audit", href: "/dashboard/warehouse/audit", icon: FiList },
      ],
    },
    {
      group: "Reports",
      items: [{ label: "Warehouse Reports", href: "/dashboard/warehouse/reports", icon: RiBarChartLine }],
    },
  ],
  sales_executive: [
    {
      group: "Overview",
      items: [{ label: "Dashboard", href: "/dashboard/sales", icon: RiDashboardLine }],
    },
    {
      group: "Sales",
      items: [
        { label: "Quotations", href: "/dashboard/sales/quotations", icon: RiFileListLine },
        { label: "Sales Orders", href: "/dashboard/sales/orders", icon: RiShoppingBagLine },
        { label: "POS Billing", href: "/dashboard/sales/pos", icon: RiPriceTag3Line },
        { label: "Returns", href: "/dashboard/sales/returns", icon: RiExchangeLine },
      ],
    },
    {
      group: "CRM",
      items: [
        { label: "Customers", href: "/dashboard/sales/customers", icon: FiHeadphones },
        { label: "Leads", href: "/dashboard/sales/leads", icon: RiUserLine },
      ],
    },
    {
      group: "Logistics",
      items: [
        { label: "Shipment Tracking", href: "/dashboard/sales/logistics", icon: RiTruckLine },
        { label: "Sales Reports", href: "/dashboard/sales/reports", icon: RiBarChartLine },
      ],
    },
  ],
  supplier: [
    {
      group: "Overview",
      items: [{ label: "Dashboard", href: "/dashboard/supplier", icon: RiDashboardLine }],
    },
    {
      group: "Orders",
      items: [
        { label: "Purchase Orders", href: "/dashboard/supplier/orders", icon: RiFileListLine },
        { label: "Deliveries", href: "/dashboard/supplier/deliveries", icon: RiTruckLine },
        { label: "Invoices", href: "/dashboard/supplier/invoices", icon: RiCurrencyLine },
      ],
    },
    {
      group: "Finance",
      items: [
        { label: "Payment Status", href: "/dashboard/supplier/payments", icon: RiMoneyDollarCircleLine },
        { label: "Supply History", href: "/dashboard/supplier/history", icon: RiBarChartLine },
      ],
    },
    {
      group: "Catalog",
      items: [{ label: "My Products", href: "/dashboard/supplier/products", icon: RiBox3Line }],
    },
  ],
  accountant: [
    {
      group: "Overview",
      items: [{ label: "Dashboard", href: "/dashboard/accounts", icon: RiDashboardLine }],
    },
    {
      group: "Finance",
      items: [
        { label: "Invoices", href: "/dashboard/accounts/invoices", icon: RiFileListLine },
        { label: "Income", href: "/dashboard/accounts/income", icon: RiMoneyDollarCircleLine },
        { label: "Expenses", href: "/dashboard/accounts/expenses", icon: RiMoneyDollarCircleLine },
        { label: "Payments", href: "/dashboard/accounts/payments", icon: RiCurrencyLine },
      ],
    },
    {
      group: "Reports",
      items: [
        { label: "GST Reports", href: "/dashboard/accounts/gst", icon: RiCurrencyLine },
        { label: "Ledger", href: "/dashboard/accounts/ledger", icon: RiBarChartLine },
        { label: "P&L Report", href: "/dashboard/accounts/pnl", icon: RiBarChartLine },
        { label: "Balance Sheet", href: "/dashboard/accounts/balance", icon: FiList },
      ],
    },
  ],
  admin: [
    {
      group: "Overview",
      items: [{ label: "Dashboard", href: "/dashboard/admin", icon: RiDashboardLine }],
    },
    {
      group: "Administration",
      items: [
        { label: "User Management", href: "/dashboard/admin/users", icon: RiUserLine },
        { label: "Role Permissions", href: "/dashboard/admin/roles", icon: RiShieldLine },
        { label: "Subscriptions", href: "/dashboard/admin/subscriptions", icon: RiCurrencyLine },
        { label: "Security", href: "/dashboard/admin/security", icon: RiShieldLine },
      ],
    },
    {
      group: "Platform",
      items: [
        { label: "All Companies", href: "/dashboard/admin/companies", icon: RiBuildingLine },
        { label: "Audit Reports", href: "/dashboard/admin/logs", icon: FiActivity },
        { label: "System Monitor", href: "/dashboard/admin/monitor", icon: RiBarChartLine },
        { label: "Platform Settings", href: "/dashboard/admin/settings", icon: RiSettingsLine },
      ],
    },
  ],
};

const ROLE_LABELS: Record<UserRole, string> = {
  business_owner: "Business Owner",
  store_manager: "Store Manager",
  warehouse_manager: "Warehouse Manager",
  sales_executive: "Sales Executive",
  supplier: "Supplier / Vendor",
  accountant: "Accountant",
  admin: "System Admin",
};

interface DashboardSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function DashboardSidebar({ collapsed, onToggle }: DashboardSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, notifications, markAllNotificationsRead } = useAppStore();
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  if (!currentUser) return null;

  const navGroups = ROLE_NAV[currentUser.role] || ROLE_NAV.business_owner;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (href: string) => {
    const dashRoots = ["/dashboard/owner", "/dashboard/store", "/dashboard/warehouse", "/dashboard/sales", "/dashboard/supplier", "/dashboard/accounts", "/dashboard/admin"];
    if (dashRoots.includes(href)) {
      return location.pathname === href;
    }
    return location.pathname === href || location.pathname.startsWith(href + "/");
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="h-screen flex flex-col bg-brand-secondary border-r border-white/8 overflow-hidden flex-shrink-0"
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-white/8 flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center flex-shrink-0 shadow-card-green">
            <RiStore3Line className="text-white text-lg" />
          </div>
          {!collapsed && (
            <span className="font-display font-bold text-lg text-white whitespace-nowrap">
              Store<span className="text-forest-400">Woods</span>
            </span>
          )}
        </div>
        <button
          onClick={onToggle}
          className="ml-auto w-7 h-7 rounded-lg bg-white/8 hover:bg-white/12 flex items-center justify-center text-slate-400 hover:text-white transition-all flex-shrink-0"
        >
          {collapsed ? <RiArrowRightLine size={14} /> : <RiArrowLeftLine size={14} />}
        </button>
      </div>

      {/* User Profile */}
      <div className={`flex items-center gap-3 px-4 py-4 border-b border-white/8 flex-shrink-0 ${collapsed ? "justify-center" : ""}`}>
        <div className="w-9 h-9 bg-gradient-to-br from-forest-600 to-forest-800 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {currentUser.name.charAt(0)}
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white truncate">{currentUser.name}</div>
            <div className="text-xs text-slate-400 truncate">{ROLE_LABELS[currentUser.role]}</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3">
        {navGroups.map((group) => (
          <div key={group.group} className="mb-5">
            {!collapsed && (
              <div className="px-3 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                {group.group}
              </div>
            )}
            {group.items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`sidebar-link mb-1 ${active ? "active" : ""} ${collapsed ? "justify-center px-2" : ""}`}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className="flex-shrink-0" size={18} />
                  {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                  {!collapsed && item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-auto bg-brand-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold flex-shrink-0">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-white/8 flex-shrink-0 space-y-1 relative">
        {/* Notification Panel */}
        <AnimatePresence>
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <motion.div
                initial={{ opacity: 0, x: collapsed ? 8 : -8, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: collapsed ? 8 : -8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-full mb-2 left-0 w-80 bg-white rounded-2xl shadow-premium border border-gray-100 overflow-hidden z-50"
                style={{ left: collapsed ? "calc(100% + 8px)" : "0" }}
              >
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-brand-secondary">
                  <h3 className="font-bold text-white text-sm">Notifications</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{notifications.length} total</span>
                    {unreadCount > 0 && (
                      <button onClick={() => markAllNotificationsRead()} className="text-xs text-forest-400 hover:text-forest-300 font-medium">Mark all read</button>
                    )}
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-slate-400 text-sm">No notifications</div>
                  ) : (
                    notifications.slice(0, 10).map(n => (
                      <div key={n.id} className={`px-4 py-3 border-b border-gray-50 last:border-b-0 ${!n.isRead ? "bg-forest-50/60" : ""}`}>
                        <div className="flex items-start gap-2">
                          {!n.isRead && <div className="w-2 h-2 bg-brand-primary rounded-full flex-shrink-0 mt-1.5" />}
                          {n.isRead && <div className="w-2 h-2 flex-shrink-0" />}
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-800 text-xs">{n.title}</div>
                            <div className="text-slate-500 text-xs mt-0.5 leading-relaxed">{n.message}</div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50">
                  <button onClick={() => setNotifOpen(false)} className="text-xs text-slate-400 hover:text-slate-600 w-full text-center">Close</button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <button
          onClick={() => { setNotifOpen(!notifOpen); if (!notifOpen) markAllNotificationsRead(); }}
          className={`sidebar-link relative cursor-pointer w-full text-left ${collapsed ? "justify-center px-2" : ""}`}
        >
          <div className="relative flex-shrink-0">
            <RiNotificationLine size={18} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </div>
          {!collapsed && <span>Notifications</span>}
          {!collapsed && unreadCount > 0 && (
            <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-1.5 font-bold">{unreadCount}</span>
          )}
        </button>
        <button
          onClick={handleLogout}
          className={`sidebar-link w-full text-left ${collapsed ? "justify-center px-2" : ""} hover:bg-red-500/10 hover:text-red-400`}
        >
          <RiLogoutBoxLine size={18} className="flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </motion.aside>
  );
}
