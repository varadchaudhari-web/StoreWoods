import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { RiCheckLine, RiCloseLine, RiStarLine, RiArrowRightLine } from "react-icons/ri";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { toast } from "sonner";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 2999,
    annualPrice: 2399,
    description: "Perfect for small retailers and single-branch businesses.",
    color: "border-gray-200",
    headerColor: "bg-gray-50",
    cta: "Start Free Trial",
    popular: false,
    features: {
      "Business Setup": [
        { label: "Companies", value: "1" },
        { label: "Branches", value: "2" },
        { label: "Users", value: "10" },
        { label: "Warehouses", value: "1" },
      ],
      "Inventory": [
        { label: "Products / SKUs", value: "1,000" },
        { label: "Stock Management", value: true },
        { label: "Batch Tracking", value: false },
        { label: "Serial Tracking", value: false },
      ],
      "Sales & Billing": [
        { label: "GST Invoices", value: true },
        { label: "POS System", value: true },
        { label: "Sales Orders", value: true },
        { label: "Credit Sales", value: false },
      ],
      "Analytics": [
        { label: "Basic Reports", value: true },
        { label: "AI Forecasting", value: false },
        { label: "Custom Reports", value: false },
      ],
    },
  },
  {
    id: "professional",
    name: "Professional",
    monthlyPrice: 7999,
    annualPrice: 6399,
    description: "For growing businesses with multi-branch operations.",
    color: "border-brand-primary",
    headerColor: "bg-gradient-to-br from-brand-primary to-brand-primary-light",
    cta: "Start Free Trial",
    popular: true,
    features: {
      "Business Setup": [
        { label: "Companies", value: "3" },
        { label: "Branches", value: "10" },
        { label: "Users", value: "50" },
        { label: "Warehouses", value: "5" },
      ],
      "Inventory": [
        { label: "Products / SKUs", value: "10,000" },
        { label: "Stock Management", value: true },
        { label: "Batch Tracking", value: true },
        { label: "Serial Tracking", value: true },
      ],
      "Sales & Billing": [
        { label: "GST Invoices", value: true },
        { label: "POS System", value: true },
        { label: "Sales Orders", value: true },
        { label: "Credit Sales", value: true },
      ],
      "Analytics": [
        { label: "Advanced Reports", value: true },
        { label: "AI Forecasting", value: true },
        { label: "Custom Reports", value: true },
      ],
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: null,
    annualPrice: null,
    description: "Unlimited scale for large enterprises and groups.",
    color: "border-brand-secondary",
    headerColor: "bg-brand-secondary",
    cta: "Contact Sales",
    popular: false,
    features: {
      "Business Setup": [
        { label: "Companies", value: "Unlimited" },
        { label: "Branches", value: "Unlimited" },
        { label: "Users", value: "Unlimited" },
        { label: "Warehouses", value: "Unlimited" },
      ],
      "Inventory": [
        { label: "Products / SKUs", value: "Unlimited" },
        { label: "Stock Management", value: true },
        { label: "Batch Tracking", value: true },
        { label: "Serial Tracking", value: true },
      ],
      "Sales & Billing": [
        { label: "GST Invoices", value: true },
        { label: "POS System", value: true },
        { label: "Sales Orders", value: true },
        { label: "Credit Sales", value: true },
      ],
      "Analytics": [
        { label: "Advanced Reports", value: true },
        { label: "AI Forecasting", value: true },
        { label: "Custom Reports", value: true },
      ],
    },
  },
];

const ADD_ONS = [
  { name: "Additional Branch", price: "Rs.499/month", description: "Add more branches beyond plan limit" },
  { name: "Additional User", price: "Rs.199/month", description: "Add extra user seats to any plan" },
  { name: "API Access", price: "Rs.1,999/month", description: "Full REST API access for integrations" },
  { name: "White-label Portal", price: "Rs.4,999/month", description: "Custom branded supplier/customer portal" },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [planModal, setPlanModal] = useState<{ open: boolean; planName: string }>({ open: false, planName: "" });
  const [demoModal, setDemoModal] = useState(false);
  const [planForm, setPlanForm] = useState({ name: "", email: "", company: "", mobile: "", businessType: "Retail" });
  const [submitted, setSubmitted] = useState(false);

  const handlePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Simple, Transparent Pricing</h1>
            <p className="text-white/70 text-xl mb-10">No hidden fees. No per-transaction charges. Scale at your own pace.</p>

            {/* Annual Toggle */}
            <div className="inline-flex items-center gap-4 bg-white/12 border border-white/20 rounded-2xl p-2">
              <button
                onClick={() => setAnnual(false)}
                className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${!annual ? "bg-white text-brand-primary" : "text-white/70"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${annual ? "bg-white text-brand-primary" : "text-white/70"}`}
              >
                Annual
                <span className="bg-amber-400 text-amber-900 text-xs px-2 py-0.5 rounded-full font-bold">Save 20%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 -mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white rounded-2xl border-2 ${plan.color} overflow-hidden shadow-premium flex flex-col ${plan.popular ? "ring-2 ring-brand-primary ring-offset-4" : ""}`}
              >
                {/* Header */}
                <div className={`p-8 ${plan.popular ? plan.headerColor : "bg-gray-50"} ${plan.popular ? "text-white" : ""}`}>
                  {plan.popular && (
                    <div className="flex items-center gap-2 mb-3">
                      <RiStarLine size={14} />
                      <span className="text-sm font-bold uppercase tracking-wider">Most Popular</span>
                    </div>
                  )}
                  <div className={`text-2xl font-bold font-display mb-2 ${plan.popular ? "text-white" : "text-slate-800"}`}>
                    {plan.name}
                  </div>
                  <div className="mb-4">
                    {plan.monthlyPrice ? (
                      <div className="flex items-baseline gap-2">
                        <span className={`text-4xl font-extrabold font-display ${plan.popular ? "text-white" : "text-brand-primary"}`}>
                          Rs.{annual ? plan.annualPrice?.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                        </span>
                        <span className={`text-sm ${plan.popular ? "text-white/70" : "text-slate-400"}`}>/month</span>
                      </div>
                    ) : (
                      <div className={`text-3xl font-extrabold font-display ${plan.popular ? "text-white" : "text-slate-800"}`}>Custom Pricing</div>
                    )}
                    {annual && plan.monthlyPrice && (
                      <div className={`text-sm mt-1 ${plan.popular ? "text-white/70" : "text-slate-400"}`}>
                        Billed Rs.{((plan.annualPrice || 0) * 12).toLocaleString()}/year
                      </div>
                    )}
                  </div>
                  <p className={`text-sm ${plan.popular ? "text-white/80" : "text-slate-500"}`}>{plan.description}</p>
                </div>

                {/* Features */}
                <div className="p-8 flex-1">
                  {Object.entries(plan.features).map(([group, items]) => (
                    <div key={group} className="mb-6">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{group}</div>
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div key={item.label} className="flex items-center justify-between">
                            <span className="text-slate-600 text-sm">{item.label}</span>
                            {typeof item.value === "boolean" ? (
                              item.value ? (
                                <RiCheckLine className="text-brand-primary" size={18} />
                              ) : (
                                <RiCloseLine className="text-slate-300" size={18} />
                              )
                            ) : (
                              <span className="text-slate-800 font-semibold text-sm">{item.value}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="p-8 pt-0">
                  <button
                    onClick={() => setPlanModal({ open: true, planName: plan.name })}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                      plan.popular
                        ? "btn-primary"
                        : plan.id === "enterprise"
                        ? "bg-brand-secondary text-white hover:bg-slate-700"
                        : "btn-secondary"
                    }`}
                  >
                    {plan.cta}
                    <RiArrowRightLine size={16} />
                  </button>
                  <p className="text-center text-slate-400 text-xs mt-3">
                    {plan.id === "enterprise" ? "Custom contract available" : "14-day free trial included"}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-800 font-display mb-2">Optional Add-ons</h2>
            <p className="text-slate-500">Enhance any plan with powerful extensions</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {ADD_ONS.map((addon) => (
              <div key={addon.name} className="premium-card p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-slate-800">{addon.name}</div>
                  <div className="text-slate-500 text-sm mt-1">{addon.description}</div>
                </div>
                <div className="text-brand-primary font-bold text-sm whitespace-nowrap">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-800 font-display mb-2">Pricing FAQ</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Is the 14-day trial completely free?", a: "Yes. No credit card required. Full access to all Professional plan features for 14 days." },
              { q: "Can I switch plans at any time?", a: "Absolutely. You can upgrade or downgrade at any time. Upgrades take effect immediately. Downgrades apply at the next billing cycle." },
              { q: "Are there any setup fees?", a: "No setup fees whatsoever. You pay only the monthly or annual subscription." },
              { q: "Do you offer GST invoice for subscription payments?", a: "Yes. All subscription payments come with a GST-compliant invoice for your accounting records." },
            ].map((faq, i) => (
              <div key={i} className="premium-card p-6">
                <div className="font-semibold text-slate-800 mb-2">{faq.q}</div>
                <div className="text-slate-500 text-sm">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />

      {/* Plan Subscription Modal */}
      <AnimatePresence>
        {planModal.open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => { if (!submitted) setPlanModal({ open: false, planName: "" }); }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="relative bg-white rounded-2xl shadow-premium w-full max-w-md p-8"
            >
              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RiCheckLine className="text-brand-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Request Submitted!</h3>
                  <p className="text-slate-500 text-sm mb-2">This is a demo site. Payment is not enabled.</p>
                  <p className="text-slate-400 text-xs mb-6">In a live version, you would be redirected to a secure payment gateway.</p>
                  <button onClick={() => { setPlanModal({ open: false, planName: "" }); setSubmitted(false); setPlanForm({ name: "", email: "", company: "", mobile: "", businessType: "Retail" }); }} className="btn-primary w-full justify-center">
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <button onClick={() => setPlanModal({ open: false, planName: "" })} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-slate-400 hover:text-slate-600"><RiCloseLine size={16} /></button>
                  <div className="mb-6">
                    <div className="badge-green mb-2">{planModal.planName} Plan</div>
                    <h3 className="text-2xl font-bold text-slate-800">Subscribe to {planModal.planName}</h3>
                    <p className="text-slate-500 text-sm mt-1">Fill in your details to get started with StoreWoods.</p>
                  </div>
                  <form onSubmit={handlePlanSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
                      <input required value={planForm.name} onChange={e => setPlanForm({...planForm, name: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary" placeholder="Ramesh Agarwal" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Business Email *</label>
                      <input required type="email" value={planForm.email} onChange={e => setPlanForm({...planForm, email: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary" placeholder="you@company.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Company Name *</label>
                      <input required value={planForm.company} onChange={e => setPlanForm({...planForm, company: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary" placeholder="Agarwal Enterprises Pvt. Ltd." />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile Number *</label>
                      <input required value={planForm.mobile} onChange={e => setPlanForm({...planForm, mobile: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary" placeholder="9876543210" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Business Type</label>
                      <select value={planForm.businessType} onChange={e => setPlanForm({...planForm, businessType: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary">
                        {["Retail", "Wholesale", "Distribution", "Manufacturing", "E-Commerce", "F&B", "Other"].map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center py-3 mt-2">Submit Request <RiArrowRightLine size={16} /></button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
