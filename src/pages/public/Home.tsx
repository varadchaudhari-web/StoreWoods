import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiBox3Line, RiBuildingLine, RiTruckLine, RiBarChartLine,
  RiShoppingBagLine, RiUserLine, RiShieldLine, RiArrowRightLine,
  RiCheckLine, RiStore3Line, RiMoneyDollarCircleLine,
  RiMapPinLine, RiStarLine,
} from "react-icons/ri";
import { FiArrowRight, FiChevronDown, FiGitBranch, FiPlay } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import AuthModal from "@/components/features/AuthModal";
import { useAppStore } from "@/stores/appStore";

const TRUSTED_BRANDS = [
  "Reliance Retail", "Tata Commerce", "D-Mart Ventures", "BigBasket Pro",
  "Metro Cash & Carry", "Spencer's Supply", "Star Bazaar Group", "V-Mart Retail",
];

const FEATURES = [
  {
    icon: RiBox3Line,
    color: "bg-gradient-to-br from-forest-700 to-forest-600",
    title: "Smart Inventory Control",
    description: "Real-time stock tracking across all warehouses with AI-powered reorder suggestions and dead stock identification.",
    stats: "99.8% accuracy",
  },
  {
    icon: RiBuildingLine,
    color: "bg-gradient-to-br from-blue-600 to-blue-700",
    title: "Multi-Warehouse Management",
    description: "Manage unlimited warehouses with rack-level bin management, picking, packing, and automated dispatch workflows.",
    stats: "500+ warehouses",
  },
  {
    icon: RiTruckLine,
    color: "bg-gradient-to-br from-amber-500 to-amber-600",
    title: "Procurement & Supplier Hub",
    description: "End-to-end purchase order management with RFQ, vendor evaluation, GRN, and approval workflows.",
    stats: "3x faster PO cycle",
  },
  {
    icon: RiBarChartLine,
    color: "bg-gradient-to-br from-purple-600 to-purple-700",
    title: "AI-Powered Analytics",
    description: "Demand forecasting, revenue intelligence, supplier performance scoring, and predictive inventory optimization.",
    stats: "28% revenue growth",
  },
  {
    icon: RiShoppingBagLine,
    color: "bg-gradient-to-br from-rose-500 to-rose-600",
    title: "Sales & GST Billing",
    description: "POS, quotations, sales orders, GST-compliant invoices, credit sales, and automated reconciliation.",
    stats: "100% GST compliant",
  },
  {
    icon: FiGitBranch,
    color: "bg-gradient-to-br from-teal-600 to-teal-700",
    title: "Logistics & Tracking",
    description: "Shipment creation, real-time tracking, route optimization, and last-mile delivery management.",
    stats: "48hr avg. delivery",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Register & Configure",
    description: "Set up your company, add branches, configure warehouses, and invite team members with role-specific access.",
  },
  {
    step: "02",
    title: "Load Your Catalog",
    description: "Import products via bulk CSV, configure variants, set pricing tiers, and assign to warehouse locations.",
  },
  {
    step: "03",
    title: "Start Operations",
    description: "Process purchases, manage inventory, create sales orders, generate GST invoices, and ship orders — all in one platform.",
  },
  {
    step: "04",
    title: "Grow with Intelligence",
    description: "Leverage AI analytics, demand forecasting, and performance dashboards to optimize every aspect of your business.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ramesh Agarwal",
    title: "MD, Agarwal Electronics Hub",
    quote: "StoreWoods transformed our multi-branch operations. Inventory accuracy went from 78% to 99.2% in just 3 months. The warehouse module alone saved us 40 hours per week.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces",
  },
  {
    name: "Sneha Kulkarni",
    title: "Operations Head, FreshMart Retail",
    quote: "The GST billing integration is flawless. Our accountant now generates monthly reports in minutes rather than days. The multi-vendor supplier portal is a game changer.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=faces",
  },
  {
    name: "Ajay Sharma",
    title: "CEO, QuickDistrib Pvt. Ltd.",
    quote: "We manage 8 warehouses and 200+ suppliers. StoreWoods is the only platform that handles our complexity without breaking a sweat. ROI was visible within the first month.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces",
  },
];

const STATS = [
  { value: "12,400+", label: "Businesses Powered" },
  { value: "84M+", label: "Orders Processed" },
  { value: "98.9%", label: "Customer Satisfaction" },
  { value: "140+", label: "Countries Served" },
];

const FAQS = [
  {
    question: "Can StoreWoods handle multi-company and multi-branch operations?",
    answer: "Yes. StoreWoods is built for enterprise scale. You can manage multiple companies, unlimited branches, and hundreds of warehouses from a single unified dashboard.",
  },
  {
    question: "Is StoreWoods compliant with Indian GST regulations?",
    answer: "Absolutely. StoreWoods generates GST-compliant invoices with CGST, SGST, and IGST calculations. It supports all GST return types and provides GSTR reports.",
  },
  {
    question: "How does the role-based access system work?",
    answer: "StoreWoods supports 7 predefined roles: Business Owner, Store Manager, Warehouse Manager, Sales Executive, Supplier, Accountant, and System Admin. Each role has precisely scoped permissions.",
  },
  {
    question: "Can suppliers access the platform to view and confirm orders?",
    answer: "Yes. Suppliers get their own dedicated portal where they can view purchase orders, confirm deliveries, upload invoices, and track payment status.",
  },
  {
    question: "Does StoreWoods support barcode and SKU management?",
    answer: "Yes. You can generate barcodes, manage SKUs, create product variants, and use batch and serial number tracking for full traceability.",
  },
];

export default function Home() {
  const { isAuthenticated, currentUser } = useAppStore();
  const navigate = useNavigate();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const ROLE_DASHBOARD_MAP: Record<string, string> = {
    business_owner: "/dashboard/owner",
    store_manager: "/dashboard/store",
    warehouse_manager: "/dashboard/warehouse",
    sales_executive: "/dashboard/sales",
    supplier: "/dashboard/supplier",
    accountant: "/dashboard/accounts",
    admin: "/dashboard/admin",
  };

  const handleDashboardClick = () => {
    if (isAuthenticated && currentUser) {
      navigate(ROLE_DASHBOARD_MAP[currentUser.role] || "/dashboard/owner");
    } else {
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 45%, #1e293b 100%)" }}
      >
        {/* Background patterns */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 bg-forest-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8">
                <div className="w-2 h-2 bg-forest-400 rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">Enterprise-Grade Platform — Now in India</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                The Operating System for
                <span className="text-forest-400"> Modern Retail</span>
              </h1>
              <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-xl">
                StoreWoods unifies inventory, warehouse, procurement, sales, CRM, logistics, and finance into one intelligent platform — built for India's fastest-growing businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                {isAuthenticated ? (
                  <button onClick={handleDashboardClick} className="btn-accent py-4 px-8 text-base rounded-xl shadow-lg">
                    Go to Dashboard <FiArrowRight />
                  </button>
                ) : (
                  <>
                    <button onClick={handleDashboardClick} className="btn-accent py-4 px-8 text-base rounded-xl shadow-lg">
                      Start Free Trial <FiArrowRight />
                    </button>
                    <Link to="/features" className="flex items-center justify-center gap-3 py-4 px-8 bg-white/10 border border-white/20 rounded-xl text-white font-semibold hover:bg-white/20 transition-all duration-200">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><FiPlay size={14} /></div>
                      Watch Demo
                    </Link>
                  </>
                )}
              </div>
              <div className="flex items-center gap-6">
                {[
                  { icon: RiCheckLine, text: "14-day free trial" },
                  { icon: RiCheckLine, text: "No credit card needed" },
                  { icon: RiCheckLine, text: "GST ready" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <item.icon className="text-forest-400" />
                    {item.text}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Dashboard Preview Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-white font-semibold">Business Overview</div>
                  <div className="badge-green">Live</div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: "Today's Sales", value: "Rs.2,84,500", change: "+14%", color: "forest" },
                    { label: "Stock Units", value: "1,84,200", change: "+3.2%", color: "amber" },
                    { label: "Active Orders", value: "248", change: "+8", color: "blue" },
                    { label: "Low Stock SKUs", value: "12", change: "-4", color: "red" },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/10 rounded-xl p-3">
                      <div className="text-white/60 text-xs mb-1">{item.label}</div>
                      <div className="text-white font-bold text-lg">{item.value}</div>
                      <div className={`text-xs ${item.change.startsWith("+") ? "text-forest-400" : "text-red-400"}`}>{item.change} vs yesterday</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white/10 rounded-xl p-3">
                  <div className="text-white/60 text-xs mb-3">Top Performing Products</div>
                  {[
                    { name: "iPhone 14 128GB", sales: 28, progress: 90 },
                    { name: "HP Pavilion Laptop", sales: 21, progress: 72 },
                    { name: "Samsung 4K TV", sales: 16, progress: 55 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 mb-2">
                      <div className="text-white text-xs flex-1 truncate">{item.name}</div>
                      <div className="w-20 h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-forest-400 rounded-full" style={{ width: `${item.progress}%` }} />
                      </div>
                      <div className="text-white/70 text-xs w-10 text-right">{item.sales} sold</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted Brands */}
      <section className="py-12 bg-gray-50 border-y border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-slate-400 text-sm font-medium mb-8 uppercase tracking-widest">
            Trusted by leading retail groups across India
          </p>
          <div className="flex gap-12 overflow-x-auto scrollbar-thin pb-2">
            {TRUSTED_BRANDS.map((brand) => (
              <div key={brand} className="text-slate-400 font-semibold text-sm whitespace-nowrap hover:text-brand-primary transition-colors">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-forest-50 border border-forest-200 rounded-full px-4 py-2 mb-4">
              <RiStore3Line className="text-brand-primary" size={14} />
              <span className="text-brand-primary text-sm font-semibold">Comprehensive Platform Features</span>
            </div>
            <h2 className="section-heading mb-4">Everything You Need to Run a Modern Business</h2>
            <p className="section-subheading mx-auto">
              From a single store to a nationwide distribution network — StoreWoods scales with your ambition.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="premium-card p-8 group"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center text-white text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon />
                </div>
                <div className="badge-green mb-4">{feature.stats}</div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #166534 0%, #14532d 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl lg:text-5xl font-extrabold text-white mb-2">{stat.value}</div>
                <div className="text-forest-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Get Started in Minutes</h2>
            <p className="section-subheading mx-auto">Four simple steps to transform your operations with StoreWoods.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-brand-primary/30 to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-2xl flex items-center justify-center text-white font-display font-bold text-xl mb-6 shadow-card-green">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inventory Intelligence Highlight */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-forest-900/50 border border-forest-700 rounded-full px-4 py-2 mb-6">
                <RiBox3Line className="text-forest-400" size={14} />
                <span className="text-forest-400 text-sm font-semibold">Inventory Intelligence Engine</span>
              </div>
              <h2 className="font-display text-4xl font-extrabold text-white mb-6">
                Never Run Out of Stock. Never Overstock Again.
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Our AI-powered inventory engine analyzes historical sales patterns, seasonality, and supplier lead times to give you precise reorder recommendations — automatically.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Real-time stock levels across all warehouses",
                  "Automated low-stock and overstock alerts",
                  "Batch tracking, serial numbers, and expiry management",
                  "Dead stock identification with clearance recommendations",
                  "AI demand forecasting up to 90 days ahead",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-forest-800 rounded-full flex items-center justify-center flex-shrink-0">
                      <RiCheckLine className="text-forest-400" size={12} />
                    </div>
                    <span className="text-slate-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <button onClick={handleDashboardClick} className="btn-primary">
                Explore Inventory Module
                <RiArrowRightLine />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                { product: "iPhone 14 128GB", sku: "ELX-PHN-APL-14", stock: 78, status: "Healthy", level: 75, color: "forest" },
                { product: "Samsung 4K TV 55\"", sku: "ELX-TV-55-4K", stock: 53, status: "Healthy", level: 60, color: "forest" },
                { product: "LG Refrigerator 450L", sku: "APPL-RF-DBL", stock: 12, status: "Low Stock", level: 25, color: "amber" },
                { product: "Ergonomic Chair", sku: "FURN-CHR-OFC", stock: 23, status: "Healthy", level: 55, color: "forest" },
                { product: "Cooking Oil 5L", sku: "FOOD-OIL-5L", stock: 850, status: "Overstock", level: 92, color: "blue" },
              ].map((item, i) => (
                <motion.div
                  key={item.sku}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 p-4 bg-white/5 border border-white/8 rounded-xl hover:bg-white/8 transition-colors"
                >
                  <div className="w-10 h-10 bg-white/8 rounded-lg flex items-center justify-center flex-shrink-0">
                    <RiBox3Line className="text-slate-400" size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-medium truncate">{item.product}</div>
                    <div className="text-slate-500 text-xs">{item.sku}</div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.color === "forest" ? "bg-forest-500" : item.color === "amber" ? "bg-amber-500" : "bg-blue-500"
                          }`}
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                      <span className="text-slate-400 text-xs">{item.stock} units</span>
                    </div>
                  </div>
                  <div className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    item.status === "Healthy" ? "text-forest-400 bg-forest-900/50" :
                    item.status === "Low Stock" ? "text-amber-400 bg-amber-900/50" :
                    "text-blue-400 bg-blue-900/50"
                  }`}>
                    {item.status}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Loved by Operations Teams Across India</h2>
            <p className="section-subheading mx-auto">Real results from real businesses transforming with StoreWoods.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="premium-card p-8"
              >
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <RiStarLine key={j} className="text-amber-400" size={16} />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-8 italic">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-slate-800">{t.name}</div>
                    <div className="text-slate-400 text-sm">{t.title}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-brand-primary via-forest-700 to-brand-secondary rounded-3xl p-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "30px 30px",
              }}
            />
            <div className="relative z-10">
              <div className="badge-green mx-auto inline-flex mb-6">Free 14-Day Trial</div>
              <h2 className="font-display text-4xl font-extrabold text-white mb-4">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-white/75 text-lg mb-10 max-w-xl mx-auto">
                Join 12,400+ businesses already using StoreWoods to manage inventory, sales, procurement, and finance in one unified platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {isAuthenticated ? (
                  <button onClick={handleDashboardClick} className="btn-accent py-4 px-10 text-base rounded-xl">
                    Go to Dashboard <FiArrowRight />
                  </button>
                ) : (
                  <>
                    <button onClick={handleDashboardClick} className="btn-accent py-4 px-10 text-base rounded-xl">
                      Start Free Trial <FiArrowRight />
                    </button>
                    <Link to="/pricing" className="flex items-center justify-center gap-2 py-4 px-8 bg-white/15 border border-white/25 rounded-xl text-white font-semibold hover:bg-white/25 transition-all duration-200">
                      View Pricing
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="premium-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-slate-800 pr-4">{faq.question}</span>
                  <FiChevronDown
                    className={`text-slate-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                    size={20}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-slate-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} featureName="StoreWoods Dashboard" />
    </div>
  );
}
