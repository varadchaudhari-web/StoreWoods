import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiEye, FiEyeOff, FiMail, FiSmartphone } from "react-icons/fi";
import { RiStore3Line } from "react-icons/ri";
import { useAppStore } from "@/stores/appStore";
import PublicNavbar from "@/components/layout/PublicNavbar";

const ROLE_DASHBOARD_MAP: Record<string, string> = {
  business_owner: "/dashboard/owner",
  store_manager: "/dashboard/store",
  warehouse_manager: "/dashboard/warehouse",
  sales_executive: "/dashboard/sales",
  supplier: "/dashboard/supplier",
  accountant: "/dashboard/accounts",
  admin: "/dashboard/admin",
};

const DEMO_ACCOUNTS = [
  { role: "Business Owner", email: "arjun@storewoods.com", color: "forest" },
  { role: "Store Manager", email: "priya@storewoods.com", color: "blue" },
  { role: "Warehouse Manager", email: "rahul@storewoods.com", color: "amber" },
  { role: "Sales Executive", email: "ananya@storewoods.com", color: "purple" },
  { role: "Accountant", email: "kavya@storewoods.com", color: "teal" },
  { role: "Admin", email: "admin@storewoods.com", color: "red" },
];

export default function Login() {
  const { login, loginWithMobile, sendOTP, isAuthenticated, currentUser } = useAppStore();
  
  // Redirect if already authenticated
  if (isAuthenticated && currentUser) {
    const ROLE_MAP: Record<string, string> = { business_owner: "/dashboard/owner", store_manager: "/dashboard/store", warehouse_manager: "/dashboard/warehouse", sales_executive: "/dashboard/sales", supplier: "/dashboard/supplier", accountant: "/dashboard/accounts", admin: "/dashboard/admin" };
    window.location.replace(ROLE_MAP[currentUser.role] || "/dashboard/owner");
    return null;
  }
  const navigate = useNavigate();
  const [tab, setTab] = useState<"email" | "mobile">("email");
  const [form, setForm] = useState({ email: "", password: "", mobile: "", otp: "" });
  const [otpStep, setOtpStep] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const result = login(form.email, form.password);
      setLoading(false);
      if (result.success && result.user) {
        navigate(ROLE_DASHBOARD_MAP[result.user.role] || "/dashboard/owner");
      } else {
        setError(result.error || "Login failed");
      }
    }, 600);
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const sent = sendOTP(form.mobile);
      setLoading(false);
      if (sent) {
        setOtpStep(true);
      } else {
        setError("No account found with this mobile number.");
      }
    }, 600);
  };

  const handleOTPLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const result = loginWithMobile(form.mobile, form.otp);
      setLoading(false);
      if (result.success && result.user) {
        navigate(ROLE_DASHBOARD_MAP[result.user.role] || "/dashboard/owner");
      } else {
        setError(result.error || "Invalid OTP");
      }
    }, 600);
  };

  const quickLogin = (email: string) => {
    const result = login(email, "password123");
    if (result.success && result.user) {
      navigate(ROLE_DASHBOARD_MAP[result.user.role] || "/dashboard/owner");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicNavbar />
      <div className="pt-24 pb-12 flex items-center justify-center px-4">
        <div className="w-full max-w-4xl">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Demo Accounts Panel */}
            <div className="lg:col-span-2 space-y-3">
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Demo Accounts</div>
              <p className="text-slate-400 text-xs mb-4">Click any role to instantly access that dashboard with demo data.</p>
              {DEMO_ACCOUNTS.map((acc) => (
                <motion.button
                  key={acc.email}
                  whileHover={{ x: 4 }}
                  onClick={() => quickLogin(acc.email)}
                  className="w-full flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-brand-primary hover:shadow-card-green transition-all text-left"
                >
                  <div className="w-9 h-9 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {acc.role.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-slate-800 font-semibold text-sm">{acc.role}</div>
                    <div className="text-slate-400 text-xs truncate">{acc.email}</div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Login Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3 bg-white rounded-2xl shadow-premium border border-gray-100 p-8"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center">
                  <RiStore3Line className="text-white text-lg" />
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-slate-800">Welcome back</div>
                  <div className="text-slate-400 text-sm">Sign in to StoreWoods</div>
                </div>
              </div>

              {/* Tab Toggle */}
              <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
                {[
                  { id: "email", label: "Email", icon: FiMail },
                  { id: "mobile", label: "Mobile OTP", icon: FiSmartphone },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => { setTab(t.id as "email" | "mobile"); setError(""); setOtpStep(false); }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === t.id ? "bg-white text-brand-primary shadow-sm" : "text-slate-500"}`}
                  >
                    <t.icon size={14} />
                    {t.label}
                  </button>
                ))}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-6">
                  {error}
                </div>
              )}

              {tab === "email" ? (
                <form onSubmit={handleEmailLogin} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" placeholder="you@company.com" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-semibold text-slate-700">Password</label>
                      <button type="button" className="text-xs text-brand-primary hover:underline">Forgot password?</button>
                    </div>
                    <div className="relative">
                      <input required type={showPwd ? "text" : "password"} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="input-field pr-10" placeholder="Enter password (min 6 chars)" />
                      <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {showPwd ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                    {loading ? "Signing In..." : "Sign In"}
                  </button>
                </form>
              ) : !otpStep ? (
                <form onSubmit={handleSendOTP} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Mobile Number</label>
                    <input required value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} className="input-field" placeholder="9876543210" maxLength={10} />
                  </div>
                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                    {loading ? "Sending OTP..." : "Send OTP"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleOTPLogin} className="space-y-5">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">
                    OTP sent to {form.mobile}. Use <strong>123456</strong> for demo.
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Enter OTP</label>
                    <input required value={form.otp} onChange={e => setForm({...form, otp: e.target.value})} className="input-field text-center text-xl tracking-widest font-bold" placeholder="------" maxLength={6} />
                  </div>
                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                    {loading ? "Verifying..." : "Verify & Login"}
                  </button>
                  <button type="button" onClick={() => setOtpStep(false)} className="w-full text-center text-sm text-slate-500 hover:text-brand-primary">
                    Change mobile number
                  </button>
                </form>
              )}

              <p className="text-center text-slate-500 text-sm mt-6">
                Don't have an account?{" "}
                <Link to="/signup" className="text-brand-primary font-semibold hover:underline">Create one free</Link>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
