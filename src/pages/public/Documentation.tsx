import { useState } from "react";
import { motion } from "framer-motion";
import { RiSearchLine, RiBookLine, RiArrowRightLine, RiCheckLine } from "react-icons/ri";
import { FiBox, FiTruck, FiShoppingCart, FiBarChart2, FiSettings, FiUsers, FiDatabase, FiShield } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link } from "react-router-dom";

const DOC_SECTIONS = [
  {
    icon: FiSettings,
    color: "from-forest-700 to-forest-600",
    title: "Getting Started",
    desc: "Initial setup, onboarding, and first steps with StoreWoods.",
    articles: ["Quick Start Guide", "Company Setup", "Adding Users & Roles", "Warehouse Configuration", "Initial Product Import"],
    readTime: "15 min read",
  },
  {
    icon: FiBox,
    color: "from-blue-600 to-blue-700",
    title: "Product & Inventory",
    desc: "Managing your product catalog, SKUs, barcodes, and stock levels.",
    articles: ["Adding Products", "SKU & Barcode Management", "Product Variants", "Bulk Import via CSV", "Stock Adjustments"],
    readTime: "20 min read",
  },
  {
    icon: FiDatabase,
    color: "from-purple-600 to-purple-700",
    title: "Warehouse Operations",
    desc: "Rack management, GRN, picking, packing, and dispatch workflows.",
    articles: ["Warehouse Setup", "Rack & Bin Management", "Creating GRNs", "Picking & Packing", "Dispatch & Shipping"],
    readTime: "25 min read",
  },
  {
    icon: FiTruck,
    color: "from-amber-500 to-amber-600",
    title: "Procurement",
    desc: "Purchase orders, supplier management, RFQ, and approval flows.",
    articles: ["Creating Purchase Orders", "RFQ Workflow", "Supplier Onboarding", "Approval Configuration", "GRN Reconciliation"],
    readTime: "18 min read",
  },
  {
    icon: FiShoppingCart,
    color: "from-rose-500 to-rose-600",
    title: "Sales & Billing",
    desc: "POS, sales orders, GST invoices, returns, and payment tracking.",
    articles: ["POS Quick Guide", "Creating Sales Orders", "GST Invoice Generation", "Processing Returns", "Payment Reconciliation"],
    readTime: "22 min read",
  },
  {
    icon: FiBarChart2,
    color: "from-teal-600 to-teal-700",
    title: "Finance & GST",
    desc: "Income tracking, expense management, ledger, and GSTR reports.",
    articles: ["Income & Expense Setup", "GST Configuration", "Generating GSTR-1", "P&L Statement", "Balance Sheet Export"],
    readTime: "30 min read",
  },
  {
    icon: FiUsers,
    color: "from-indigo-500 to-indigo-600",
    title: "CRM & Customers",
    desc: "Customer profiles, loyalty programs, segmentation, and campaigns.",
    articles: ["Customer Database", "Loyalty Points Setup", "Customer Segmentation", "Campaign Management", "Purchase History"],
    readTime: "15 min read",
  },
  {
    icon: FiShield,
    color: "from-slate-600 to-slate-700",
    title: "Administration",
    desc: "User management, permissions, audit logs, and security settings.",
    articles: ["Role Permissions Matrix", "Audit Log Overview", "Security Settings", "Subscription Management", "Data Export & Backup"],
    readTime: "20 min read",
  },
];

const POPULAR = [
  "How to generate a GST invoice",
  "Setting up multi-warehouse transfers",
  "Configuring user roles and permissions",
  "Bulk product import via CSV template",
  "Creating and approving purchase orders",
  "Understanding the demand forecasting model",
];

export default function Documentation() {
  const [search, setSearch] = useState("");
  const filtered = DOC_SECTIONS.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.articles.some(a => a.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiBookLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">StoreWoods Knowledge Base</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Documentation</h1>
            <p className="text-white/70 text-xl mb-8">Everything you need to get the most out of StoreWoods.</p>
            <div className="relative max-w-lg mx-auto">
              <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-forest-400 text-base"
                placeholder="Search documentation..."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Articles */}
      {!search && (
        <section className="py-12 bg-gray-50 border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-lg font-bold text-slate-700 mb-4">Popular Articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {POPULAR.map(article => (
                <Link key={article} to="/docs" className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 hover:border-brand-primary hover:shadow-sm transition-all text-sm font-medium text-slate-700 hover:text-brand-primary">
                  <RiArrowRightLine size={16} className="text-brand-primary flex-shrink-0" />
                  {article}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Doc Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="premium-card p-6 hover:shadow-card-hover cursor-pointer group"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  <section.icon size={22} />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{section.title}</h3>
                <p className="text-slate-500 text-sm mb-4 leading-relaxed">{section.desc}</p>
                <div className="space-y-1.5">
                  {section.articles.map(article => (
                    <div key={article} className="flex items-center gap-2 text-xs text-slate-500 hover:text-brand-primary cursor-pointer">
                      <RiArrowRightLine size={12} className="text-slate-300 flex-shrink-0" />
                      {article}
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-slate-400">{section.readTime}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Help Banner */}
      <section className="py-16 bg-forest-50 border-t border-forest-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Can't find what you're looking for?</h2>
          <p className="text-slate-500 mb-6">Our support team responds within 4 hours. Or join our community forum for peer help.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary py-3 px-8">Contact Support</Link>
            <Link to="/community" className="btn-secondary py-3 px-8">Community Forum</Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
