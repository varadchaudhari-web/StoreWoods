import { motion } from "framer-motion";
import { RiCheckLine, RiArrowRightLine, RiShoppingBagLine, RiBuildingLine, RiStore3Line, RiDashboardLine } from "react-icons/ri";
import { FiTruck, FiDollarSign, FiBarChart2, FiUsers } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link, useNavigate } from "react-router-dom";
import { useAppStore } from "@/stores/appStore";

const ROLE_DASHBOARD_MAP: Record<string, string> = {
  business_owner: "/dashboard/owner",
  store_manager: "/dashboard/store",
  warehouse_manager: "/dashboard/warehouse",
  sales_executive: "/dashboard/sales",
  supplier: "/dashboard/supplier",
  accountant: "/dashboard/accounts",
  admin: "/dashboard/admin",
};

const SOLUTIONS = [
  {
    id: "retail",
    icon: RiShoppingBagLine,
    color: "from-forest-700 to-forest-600",
    title: "Retail Management",
    subtitle: "Complete retail operations in one platform",
    desc: "Whether you run a single boutique or a nationwide retail chain, StoreWoods gives you complete visibility and control — from stock counting to GST compliance.",
    features: ["Point-of-Sale (POS) terminal", "Multi-branch inventory sync", "Customer loyalty programs", "GST invoice generation", "Returns & exchange management", "Real-time sales analytics", "Staff performance tracking", "Seasonal campaign tools"],
    metrics: [{ value: "99.8%", label: "Inventory Accuracy" }, { value: "2.8x", label: "Faster POS Checkout" }, { value: "32%", label: "Lower Stock Wastage" }],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    industries: ["Fashion & Apparel", "Electronics Retail", "FMCG / Grocery", "Pharmacy", "Home & Furniture"],
  },
  {
    id: "warehouse",
    icon: RiBuildingLine,
    color: "from-blue-600 to-blue-700",
    title: "Warehouse & Logistics",
    subtitle: "Precision operations from dock to delivery",
    desc: "Run complex warehouse operations with confidence. Multi-zone rack management, directed putaway, wave picking, and real-time shipment tracking — all in one system.",
    features: ["Multi-warehouse management", "Rack & bin-level tracking", "Goods Receiving Notes (GRN)", "Wave picking & batch packing", "Dispatch & shipment creation", "Real-time tracking dashboard", "Warehouse capacity heatmap", "Inter-warehouse transfers"],
    metrics: [{ value: "45%", label: "Faster Pick Times" }, { value: "3x", label: "More Warehouse Throughput" }, { value: "28%", label: "Reduced Labor Costs" }],
    image: "https://images.unsplash.com/photo-1553873297-f8c17cf54edd?w=600&h=400&fit=crop",
    industries: ["3PL Warehousing", "E-commerce Fulfillment", "Cold Chain", "Manufacturing", "Auto Parts Distribution"],
  },
  {
    id: "multi-vendor",
    icon: FiUsers,
    color: "from-purple-600 to-purple-700",
    title: "Multi-Vendor Commerce",
    subtitle: "Orchestrate your entire supplier ecosystem",
    desc: "Manage dozens or hundreds of vendors from a single platform. RFQ workflows, purchase order management, vendor scorecards, and supplier portals all built in.",
    features: ["Supplier self-service portal", "RFQ & PO management", "Multi-level approval workflows", "Vendor performance scoring", "Credit limit management", "Payment tracking", "Supplier onboarding", "Catalog syndication"],
    metrics: [{ value: "3x", label: "Faster PO Processing" }, { value: "48%", label: "Reduction in PO Errors" }, { value: "24hr", label: "Avg. Supplier Response" }],
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&h=400&fit=crop",
    industries: ["Wholesale Distribution", "Import & Export", "Construction Materials", "Pharma Supply Chain", "Food Processing"],
  },
  {
    id: "gst-billing",
    icon: FiDollarSign,
    color: "from-amber-500 to-amber-600",
    title: "GST Billing & Finance",
    subtitle: "100% GST compliant financial management",
    desc: "Generate GST-compliant invoices, file GSTR reports, manage your P&L, and maintain a clean ledger — all without any accounting degree required.",
    features: ["GST tax invoice generation", "CGST, SGST, IGST auto-calc", "GSTR-1 & GSTR-3B reports", "E-invoice (IRP) support", "Accounts receivable/payable", "P&L and balance sheet", "Bank reconciliation", "Expense management"],
    metrics: [{ value: "100%", label: "GST Compliance" }, { value: "90%", label: "Faster Month-End Close" }, { value: "0", label: "Manual Calculation Errors" }],
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop",
    industries: ["Chartered Accountants", "Manufacturing", "Service Companies", "Traders & Wholesalers", "Startups & SMEs"],
  },
  {
    id: "crm-analytics",
    icon: FiBarChart2,
    color: "from-teal-600 to-teal-700",
    title: "CRM & Analytics",
    subtitle: "Know your customers, grow your business",
    desc: "Turn transaction data into customer intelligence. Loyalty programs, segmentation, campaign tools, and AI-powered demand forecasting to fuel growth.",
    features: ["360-degree customer profiles", "Loyalty points engine", "Customer segmentation", "Campaign management", "AI demand forecasting", "Revenue trend analytics", "Supplier performance KPIs", "Custom dashboard builder"],
    metrics: [{ value: "28%", label: "Revenue Growth Avg." }, { value: "2.4x", label: "Customer Retention" }, { value: "90-day", label: "Forecast Horizon" }],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
    industries: ["Consumer Retail", "D2C Brands", "B2B Distributors", "E-commerce", "Franchise Networks"],
  },
];

export default function SolutionsPage() {
  const { isAuthenticated, currentUser } = useAppStore();
  const navigate = useNavigate();
  const dashboardPath = currentUser ? (ROLE_DASHBOARD_MAP[currentUser.role] || "/dashboard/owner") : "/dashboard/owner";

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiStore3Line className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Industry-Specific Solutions</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-6">
              The Right Solution for Every Operation
            </h1>
            <p className="text-white/70 text-xl max-w-2xl mx-auto">
              StoreWoods adapts to your industry, scale, and complexity. From single stores to enterprise supply chains.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white border-b border-gray-100 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
            {SOLUTIONS.map(s => (
              <a key={s.id} href={`#${s.id}`} className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-gray-100 text-slate-600 hover:bg-forest-50 hover:text-brand-primary transition-all">
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Details */}
      {SOLUTIONS.map((solution, i) => (
        <section key={solution.id} id={solution.id} className={`py-24 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={i % 2 === 1 ? "lg:col-start-2" : ""}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${solution.color} rounded-2xl flex items-center justify-center text-white text-2xl mb-6 shadow-card-green`}>
                  <solution.icon />
                </div>
                <span className="badge-green mb-3 inline-block">{solution.title}</span>
                <h2 className="text-3xl font-bold text-slate-800 font-display mb-3">{solution.subtitle}</h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-8">{solution.desc}</p>

                {/* Metrics */}
                <div className="flex gap-6 mb-8">
                  {solution.metrics.map(metric => (
                    <div key={metric.label} className="text-center">
                      <div className="font-display text-2xl font-extrabold text-brand-primary">{metric.value}</div>
                      <div className="text-slate-400 text-xs">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Industries */}
                <div className="mb-8">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Industries Served</div>
                  <div className="flex flex-wrap gap-2">
                    {solution.industries.map(ind => (
                      <span key={ind} className="text-xs px-3 py-1 bg-gray-100 text-slate-600 rounded-full">{ind}</span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  {isAuthenticated ? (
                    <button onClick={() => navigate(dashboardPath)} className="btn-primary text-sm"><RiDashboardLine size={14} /> Dashboard</button>
                  ) : (
                    <Link to="/signup" className="btn-primary text-sm">Start Free Trial <RiArrowRightLine size={14} /></Link>
                  )}
                  <Link to="/contact" className="btn-secondary text-sm">Talk to Sales</Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`${i % 2 === 1 ? "lg:col-start-1" : ""}`}
              >
                <div className="premium-card overflow-hidden">
                  <img src={solution.image} alt={solution.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <div className="text-sm font-semibold text-slate-700 mb-3">Key Features</div>
                    <div className="grid grid-cols-2 gap-2">
                      {solution.features.map(feature => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                          <div className="w-4 h-4 bg-forest-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <RiCheckLine className="text-brand-primary" size={10} />
                          </div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-primary to-brand-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-extrabold text-white mb-4">Not Sure Which Solution Fits You?</h2>
          <p className="text-white/70 text-lg mb-8">Our enterprise consultants will analyze your operations and recommend the right configuration.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <button onClick={() => navigate(dashboardPath)} className="btn-accent py-4 px-10 text-base rounded-xl flex items-center justify-center gap-2"><RiDashboardLine size={16} /> Go to Dashboard</button>
            ) : (
              <Link to="/contact" className="btn-accent py-4 px-10 text-base rounded-xl">Talk to a Consultant</Link>
            )}
            <Link to="/pricing" className="flex items-center justify-center py-4 px-8 bg-white/15 border border-white/25 rounded-xl text-white hover:bg-white/25 transition-all font-semibold">View Pricing</Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
