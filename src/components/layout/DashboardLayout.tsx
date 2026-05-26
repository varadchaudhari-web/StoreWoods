import { useState } from "react";
import type { ReactNode } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiGlobe } from "react-icons/fi";
import DashboardSidebar from "./DashboardSidebar";
import { useAppStore } from "@/stores/appStore";
import { RiNotificationLine, RiArrowLeftLine } from "react-icons/ri";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { currentUser, notifications, markAllNotificationsRead } = useAppStore();
  const navigate = useNavigate();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Desktop */}
      <div className="hidden lg:flex flex-shrink-0">
        <DashboardSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      </div>

      {/* Sidebar - Mobile */}
      <motion.div
        animate={{ x: mobileSidebarOpen ? 0 : -280 }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 z-50 lg:hidden"
      >
        <DashboardSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 lg:px-6 h-14 bg-white border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile menu */}
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-gray-100 rounded-lg"
            >
              <FiMenu size={20} />
            </button>

            {/* Back to Website Button */}
            <Link
              to="/"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-primary hover:bg-forest-50 border border-gray-200 hover:border-forest-200 transition-all"
            >
              <RiArrowLeftLine size={14} />
              <span className="hidden sm:inline">Back to Website</span>
              <span className="sm:hidden"><FiGlobe size={14} /></span>
            </Link>
          </div>

          {/* Center brand - mobile only */}
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">SW</span>
            </div>
            <span className="font-display font-bold text-slate-800">StoreWoods</span>
          </div>

          {/* Right: Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(!notifOpen); if (!notifOpen) markAllNotificationsRead(); }}
              className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-gray-100 rounded-lg transition-colors relative"
            >
              <RiNotificationLine size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-premium border border-gray-100 overflow-hidden z-50"
                >
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-sm">Notifications</h3>
                    <span className="text-xs text-slate-400">{notifications.length} total</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.slice(0, 8).map(n => (
                      <div key={n.id} className={`px-4 py-3 border-b border-gray-50 text-sm ${!n.isRead ? "bg-forest-50/50" : ""}`}>
                        <div className="font-semibold text-slate-800 text-xs">{n.title}</div>
                        <div className="text-slate-500 text-xs mt-0.5 leading-relaxed">{n.message}</div>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <div className="px-4 py-6 text-center text-slate-400 text-sm">No notifications</div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 lg:p-8 min-h-full"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
