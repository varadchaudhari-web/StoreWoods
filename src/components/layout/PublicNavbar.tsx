import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { RiStore3Line, RiDashboardLine } from "react-icons/ri";
import { useAppStore } from "@/stores/appStore";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const ROLE_DASHBOARD_MAP: Record<string, string> = {
  business_owner: "/dashboard/owner",
  store_manager: "/dashboard/store",
  warehouse_manager: "/dashboard/warehouse",
  sales_executive: "/dashboard/sales",
  supplier: "/dashboard/supplier",
  accountant: "/dashboard/accounts",
  admin: "/dashboard/admin",
};

export default function PublicNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, currentUser, logout } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const goToDashboard = () => {
    if (currentUser) {
      navigate(ROLE_DASHBOARD_MAP[currentUser.role] || "/dashboard/owner");
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center shadow-card-green">
              <RiStore3Line className="text-white text-xl" />
            </div>
            <span className={`font-display font-bold text-xl ${scrolled ? "text-brand-secondary" : "text-white"}`}>
              Store<span className={scrolled ? "text-brand-primary" : "text-forest-300"}>Woods</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.href
                    ? (scrolled ? "text-brand-primary bg-forest-50" : "text-white bg-white/15")
                    : scrolled
                    ? "text-slate-600 hover:text-brand-primary hover:bg-forest-50"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated && currentUser ? (
              <div className="flex items-center gap-2">
                {/* Go to Dashboard button - prominent */}
                <button
                  onClick={goToDashboard}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-brand-primary text-white hover:bg-forest-700 transition-all shadow-card-green"
                >
                  <RiDashboardLine size={16} />
                  Dashboard
                </button>

                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      scrolled ? "text-slate-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
                    }`}
                  >
                    <div className="w-7 h-7 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {currentUser.name.charAt(0)}
                    </div>
                    <span>{currentUser.name.split(" ")[0]}</span>
                    <FiChevronDown size={14} className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-premium border border-gray-100 overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 border-b border-gray-100">
                          <div className="text-sm font-semibold text-slate-800">{currentUser.name}</div>
                          <div className="text-xs text-slate-500 capitalize">{currentUser.role.replace("_", " ")}</div>
                          <div className="text-xs text-slate-400">{currentUser.email}</div>
                        </div>
                        <button onClick={goToDashboard} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-forest-50 hover:text-brand-primary transition-colors">
                          <RiDashboardLine size={16} /> Go to Dashboard
                        </button>
                        <button onClick={() => { logout(); setUserMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors">
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    scrolled ? "text-slate-700 hover:text-brand-primary" : "text-white/90 hover:text-white"
                  }`}
                >
                  Sign In
                </Link>
                <Link to="/signup" className="btn-primary text-sm">
                  Get Started Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-slate-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
            }`}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "bg-forest-50 text-brand-primary"
                      : "text-slate-700 hover:bg-forest-50 hover:text-brand-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-gray-100 mt-2 flex flex-col gap-2">
                {isAuthenticated && currentUser ? (
                  <>
                    <div className="px-4 py-2 text-sm text-slate-500">{currentUser.name} — {currentUser.role.replace("_", " ")}</div>
                    <button onClick={goToDashboard} className="btn-primary justify-center">
                      <RiDashboardLine size={16} /> Go to Dashboard
                    </button>
                    <button onClick={logout} className="btn-secondary justify-center text-red-600 border-red-200 hover:bg-red-50">
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn-secondary justify-center">Sign In</Link>
                    <Link to="/signup" className="btn-primary justify-center">Get Started Free</Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
