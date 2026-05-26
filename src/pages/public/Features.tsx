import { motion } from "framer-motion";
import {
  RiBox3Line, RiBuildingLine, RiTruckLine, RiBarChartLine,
  RiShoppingBagLine, RiUserLine, RiMoneyDollarCircleLine,
  RiCheckLine, RiStore3Line,
  RiMapPinLine, RiGroup2Line, RiPriceTag3Line, RiFileListLine,
  RiExchangeLine, RiShieldLine, RiCurrencyLine, RiDashboardLine,
} from "react-icons/ri";
import { FiGitBranch, FiHeadphones, FiList } from "react-icons/fi";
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

const FEATURE_GROUPS = [
  {
    id: "inventory",
    icon: RiBox3Line,
    color: "from-forest-700 to-forest-600",
    title: "Inventory Management",
    subtitle: "Real-time precision across every SKU",
    features: [
      "Multi-warehouse stock tracking with live dashboards",
      "Batch number and serial number management",
      "Product expiry tracking and alerts",
      "Dead stock identification and clearance tools",
      "Stock adjustment workflows with approval",
      "AI-powered reorder point recommendations",
      "Barcode and QR code generation",
      "Bulk import/export via CSV",
    ],
  },
  {
    id: "warehouse",
    icon: RiBuildingLine,
    color: "from-blue-600 to-blue-700",
    title: "Warehouse Management",
    subtitle: "Rack-level control with smart workflows",
    features: [
      "Multi-warehouse configuration with zones",
      "Rack and bin management system",
      "Goods Receiving Note (GRN) workflow",
      "Picking, packing, and dispatch management",
      "Warehouse capacity utilization visualization",
      "Intra-warehouse and inter-warehouse transfers",
      "Physical audit and cycle count tools",
      "Warehouse map with visual slot management",
    ],
  },
  {
    id: "procurement",
    icon: RiTruckLine,
    color: "from-amber-500 to-amber-600",
    title: "Procurement & Suppliers",
    subtitle: "End-to-end purchase order management",
    features: [
      "Purchase order creation and management",
      "Request for Quotation (RFQ) workflow",
      "Multi-level approval workflows",
      "Supplier onboarding and evaluation",
      "Vendor performance scoring",
      "GRN with quality inspection",
      "Supplier invoice reconciliation",
      "Credit limit and payment tracking",
    ],
  },
  {
    id: "sales",
    icon: RiShoppingBagLine,
    color: "from-rose-500 to-rose-600",
    title: "Sales & Billing",
    subtitle: "GST-compliant billing from POS to enterprise",
    features: [
      "Point-of-Sale (POS) interface",
      "Quotation and sales order management",
      "GST-compliant invoice generation",
      "CGST, SGST, IGST auto-calculation",
      "Credit sales and payment tracking",
      "Sales returns and refund processing",
      "Customer loyalty points integration",
      "Multi-payment method support",
    ],
  },
  {
    id: "crm",
    icon: FiHeadphones,
    color: "from-purple-500 to-purple-600",
    title: "CRM & Customer Intelligence",
    subtitle: "Build lasting customer relationships",
    features: [
      "360-degree customer profiles",
      "Complete purchase history and analytics",
      "Loyalty program with points engine",
      "Customer segmentation and tagging",
      "Campaign management tools",
      "Credit limit and outstanding tracking",
      "Customer feedback and ratings",
      "Automated reorder reminders",
    ],
  },
  {
    id: "logistics",
    icon: FiGitBranch,
    color: "from-teal-600 to-teal-700",
    title: "Logistics & Shipments",
    subtitle: "End-to-end delivery visibility",
    features: [
      "Shipment creation and carrier assignment",
      "Real-time shipment tracking",
      "Delivery scheduling and route planning",
      "Last-mile tracking with event logs",
      "Return shipment management",
      "Carrier performance analytics",
      "Proof of delivery capture",
      "Logistics cost management",
    ],
  },
  {
    id: "finance",
    icon: RiMoneyDollarCircleLine,
    color: "from-emerald-500 to-emerald-600",
    title: "Finance & Accounting",
    subtitle: "Complete financial control and GST compliance",
    features: [
      "Income and expense tracking",
      "GST return reports (GSTR-1, GSTR-3B)",
      "Accounts receivable and payable",
      "General ledger management",
      "Profit & Loss statement",
      "Balance sheet generation",
      "Bank reconciliation tools",
      "PDF invoice generation with letterhead",
    ],
  },
  {
    id: "analytics",
    icon: RiBarChartLine,
    color: "from-indigo-500 to-indigo-600",
    title: "AI Analytics & Intelligence",
    subtitle: "Data-driven decisions at every level",
    features: [
      "Real-time business performance dashboards",
      "AI demand forecasting (90-day horizon)",
      "Sales trend analysis and predictions",
      "Supplier performance benchmarking",
      "Inventory optimization recommendations",
      "Customer lifetime value analytics",
      "Revenue breakdown by category/branch",
      "Exportable reports and custom charts",
    ],
  },
];

export default function Features() {
  const { isAuthenticated, currentUser } = useAppStore();
  const navigate = useNavigate();
  const dashboardPath = currentUser ? (ROLE_DASHBOARD_MAP[currentUser.role] || "/dashboard/owner") : "/dashboard/owner";

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiStore3Line className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">140+ Features Built for Enterprise Operations</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-6">
              Every Feature You Need.<br />Nothing You Don't.
            </h1>
            <p className="text-white/70 text-xl leading-relaxed max-w-2xl mx-auto">
              StoreWoods packs enterprise-grade capabilities into an intuitive interface. Explore every module designed for your industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Groups */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {FEATURE_GROUPS.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className={`w-16 h-16 bg-gradient-to-br ${group.color} rounded-2xl flex items-center justify-center text-white text-2xl mb-6 shadow-card-green`}>
                  <group.icon />
                </div>
                <div className="badge-green mb-4">{group.title}</div>
                <h2 className="text-3xl font-bold text-slate-800 font-display mb-3">{group.title}</h2>
                <p className="text-slate-500 text-lg mb-8">{group.subtitle}</p>
                {isAuthenticated ? (
                  <button onClick={() => navigate(dashboardPath)} className="btn-primary">
                    <RiDashboardLine size={16} /> Go to Dashboard
                  </button>
                ) : (
                  <Link to="/signup" className="btn-primary">Start Free Trial</Link>
                )}
              </div>

              <div className={`premium-card p-8 ${i % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <div className="grid sm:grid-cols-2 gap-3">
                  {group.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-forest-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <RiCheckLine className="text-brand-primary" size={11} />
                      </div>
                      <span className="text-slate-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional modules */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-4">Even More Capabilities</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: RiGroup2Line, title: "Employee Management", desc: "Roles, permissions, attendance" },
              { icon: RiMapPinLine, title: "Multi-Branch Ops", desc: "All branches in one view" },
              { icon: RiPriceTag3Line, title: "Product Catalog", desc: "Variants, bundles, HSN codes" },
              { icon: RiExchangeLine, title: "Stock Transfers", desc: "Inter-warehouse movement" },
              { icon: RiShieldLine, title: "Audit Logs", desc: "Complete activity tracking" },
              { icon: RiCurrencyLine, title: "Multi-Currency", desc: "International transactions" },
              { icon: FiList, title: "Approval Workflows", desc: "Custom approval chains" },
              { icon: RiFileListLine, title: "Document Management", desc: "PO, GRN, invoice store" },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -3 }}
                className="premium-card p-6 text-center cursor-pointer"
              >
                <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-brand-primary text-xl" />
                </div>
                <div className="font-semibold text-slate-800 text-sm mb-1">{item.title}</div>
                <div className="text-slate-500 text-xs">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading mb-4">Ready to Experience Every Feature?</h2>
          <p className="section-subheading mx-auto mb-8">Start your free 14-day trial and see StoreWoods in action with your own data.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <button onClick={() => navigate(dashboardPath)} className="btn-primary py-4 px-10 text-base rounded-xl">
                <RiDashboardLine size={16} /> Go to Dashboard
              </button>
            ) : (
              <Link to="/signup" className="btn-primary py-4 px-10 text-base rounded-xl">Start Free Trial</Link>
            )}
            <Link to="/pricing" className="btn-secondary py-4 px-10 text-base rounded-xl">View Pricing</Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
