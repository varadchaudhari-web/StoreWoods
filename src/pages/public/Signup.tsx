import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiEye, FiEyeOff, FiCheck } from "react-icons/fi";
import { RiStore3Line } from "react-icons/ri";
import { useAppStore } from "@/stores/appStore";
import PublicNavbar from "@/components/layout/PublicNavbar";
import type { UserRole } from "@/types";

const ROLES: { value: UserRole; label: string; description: string }[] = [
  { value: "business_owner", label: "Business Owner", description: "Full platform access and management" },
  { value: "store_manager", label: "Store Manager", description: "Inventory, sales, and staff management" },
  { value: "warehouse_manager", label: "Warehouse Manager", description: "Warehouse operations and inventory" },
  { value: "sales_executive", label: "Sales Executive", description: "Orders, billing, and customer management" },
  { value: "supplier", label: "Supplier / Vendor", description: "PO management and delivery tracking" },
  { value: "accountant", label: "Accountant", description: "Finance, invoices, and GST reports" },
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

export default function Signup() {
  const { signup, isAuthenticated, currentUser } = useAppStore();
  const navigate = useNavigate();
  
  if (isAuthenticated && currentUser) {
    const ROLE_MAP: Record<string, string> = { business_owner: "/dashboard/owner", store_manager: "/dashboard/store", warehouse_manager: "/dashboard/warehouse", sales_executive: "/dashboard/sales", supplier: "/dashboard/supplier", accountant: "/dashboard/accounts", admin: "/dashboard/admin" };
    navigate(ROLE_MAP[currentUser.role] || "/dashboard/owner", { replace: true });
    return null;
  }
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    role: "" as UserRole | "",
    otp: "",
    company: "",
  });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.role) { setError("Please select your role."); return; }
    setError("");
    setStep(2);
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 600);
  };

  const handleStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.otp !== "123456") { setError("Invalid OTP. Use 123456 for demo."); return; }
    setError("");
    setLoading(true);
    setTimeout(() => {
      const result = signup({
        name: form.name,
        email: form.email,
        mobile: form.mobile,
        role: form.role as UserRole,
        password: form.password,
      });
      setLoading(false);
      if (result.success) {
        navigate(ROLE_DASHBOARD_MAP[form.role as string] || "/dashboard/owner");
      } else {
        setError(result.error || "Signup failed.");
        setStep(2);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicNavbar />
      <div className="pt-24 pb-12 flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
          <div className="bg-white rounded-2xl shadow-premium border border-gray-100 p-8">
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center">
                <RiStore3Line className="text-white text-lg" />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-slate-800">Create your account</div>
                <div className="text-slate-400 text-sm">Free 14-day trial, no credit card required</div>
              </div>
            </div>

            {/* Steps */}
            <div className="flex items-center gap-2 mb-8 mt-6">
              {["Role", "Account", "Verify"].map((s, i) => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${step > i + 1 ? "bg-brand-primary text-white" : step === i + 1 ? "bg-brand-primary text-white" : "bg-gray-100 text-slate-400"}`}>
                    {step > i + 1 ? <FiCheck size={12} /> : i + 1}
                  </div>
                  <span className={`text-xs font-medium ${step === i + 1 ? "text-brand-primary" : "text-slate-400"}`}>{s}</span>
                  {i < 2 && <div className={`flex-1 h-px ${step > i + 1 ? "bg-brand-primary" : "bg-gray-200"}`} />}
                </div>
              ))}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-5">
                {error}
              </div>
            )}

            {/* Step 1: Role */}
            {step === 1 && (
              <form onSubmit={handleStep1} className="space-y-4">
                <div className="text-sm font-semibold text-slate-700 mb-3">Select your role in the business</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {ROLES.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setForm({ ...form, role: role.value })}
                      className={`text-left p-4 rounded-xl border-2 transition-all ${form.role === role.value ? "border-brand-primary bg-forest-50" : "border-gray-100 hover:border-gray-300"}`}
                    >
                      <div className="font-semibold text-slate-800 text-sm mb-1">{role.label}</div>
                      <div className="text-slate-400 text-xs leading-relaxed">{role.description}</div>
                    </button>
                  ))}
                </div>
                <button type="submit" className="btn-primary w-full justify-center py-3 mt-2">
                  Continue
                </button>
              </form>
            )}

            {/* Step 2: Account Details */}
            {step === 2 && (
              <form onSubmit={handleStep2} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                  <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" placeholder="Your full name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email *</label>
                  <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Mobile Number *</label>
                  <input required value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} className="input-field" placeholder="9876543210" maxLength={10} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Password *</label>
                  <div className="relative">
                    <input required type={showPwd ? "text" : "password"} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="input-field pr-10" placeholder="Minimum 6 characters" />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                      {showPwd ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center py-3">Back</button>
                  <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center py-3">
                    {loading ? "Processing..." : "Send OTP"}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: OTP */}
            {step === 3 && (
              <form onSubmit={handleStep3} className="space-y-5">
                <div className="text-center p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="text-green-700 font-semibold text-sm mb-1">OTP Sent!</div>
                  <div className="text-green-600 text-xs">A verification code has been sent to {form.mobile}.</div>
                  <div className="text-green-700 font-bold text-xs mt-1">Use: <strong>123456</strong> for demo</div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Enter 6-digit OTP</label>
                  <input required value={form.otp} onChange={e => setForm({...form, otp: e.target.value})} className="input-field text-center text-2xl tracking-widest font-bold" placeholder="------" maxLength={6} />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                  {loading ? "Creating Account..." : "Verify & Create Account"}
                </button>
              </form>
            )}

            <p className="text-center text-slate-500 text-sm mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-brand-primary font-semibold hover:underline">Sign in</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
