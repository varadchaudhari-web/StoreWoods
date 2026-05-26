import { motion } from "framer-motion";
import { RiRoadMapLine, RiCheckLine, RiTimeLine, RiArrowRightLine } from "react-icons/ri";
import { FiZap, FiTarget, FiLayers } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link } from "react-router-dom";

const QUARTERS = [
  {
    period: "Q3 2026",
    status: "in-progress",
    label: "In Development",
    items: [
      { title: "Native Mobile App (iOS & Android)", desc: "Full-featured mobile companion for field sales and warehouse staff.", priority: "high" },
      { title: "ONDC Seller Integration", desc: "Onboard your catalog to India's Open Network for Digital Commerce.", priority: "high" },
      { title: "WhatsApp Order Notifications", desc: "Automated order status updates via WhatsApp Business API.", priority: "medium" },
      { title: "Tally ERP Sync", desc: "Bi-directional sync with Tally Prime for seamless accounting.", priority: "high" },
    ],
  },
  {
    period: "Q4 2026",
    status: "planned",
    label: "Planned",
    items: [
      { title: "AI ChatBot for Operations", desc: "Natural language query engine — ask your data questions in plain English.", priority: "high" },
      { title: "Advanced Lot & Batch Tracking", desc: "Full genealogy tracking from raw material to end-customer delivery.", priority: "medium" },
      { title: "Automated Reorder Triggers", desc: "System-generated POs when stock drops below AI-predicted threshold.", priority: "high" },
      { title: "Customer Self-Service Portal", desc: "Allow B2B customers to place orders, track deliveries, and raise tickets.", priority: "medium" },
    ],
  },
  {
    period: "Q1 2027",
    status: "planned",
    label: "Planned",
    items: [
      { title: "Route Optimization Engine", desc: "AI-powered last-mile delivery route planning for logistics teams.", priority: "medium" },
      { title: "Marketplace Connector Hub", desc: "Direct integration with Amazon, Flipkart, Meesho, and Shopify.", priority: "high" },
      { title: "Custom Workflow Builder", desc: "Drag-and-drop automation builder for approvals, triggers, and notifications.", priority: "medium" },
      { title: "Predictive Financial Modeling", desc: "AI-generated cash flow forecasts and financial risk scoring.", priority: "low" },
    ],
  },
  {
    period: "Q2 2027",
    status: "future",
    label: "Future Vision",
    items: [
      { title: "IoT Sensor Integration", desc: "Connect warehouse sensors for real-time temperature, humidity, and movement data.", priority: "medium" },
      { title: "Blockchain Supply Chain", desc: "Immutable supply chain traceability using distributed ledger technology.", priority: "low" },
      { title: "AR Warehouse Navigation", desc: "Augmented reality guided picking paths for warehouse staff.", priority: "low" },
      { title: "Global Tax Compliance Engine", desc: "Automated VAT/GST/Sales Tax for 40+ countries.", priority: "medium" },
    ],
  },
];

const COMPLETED = [
  "AI Demand Forecasting Engine (v3.4.0)",
  "Rack & Bin-Level Warehouse Management (v3.3.0)",
  "GSTR-1 & GSTR-3B Report Generation (v3.2.0)",
  "CRM Loyalty Points Engine (v3.1.0)",
  "Multi-Vendor Supplier Portal (v3.0.0)",
  "Role-Based Access Control — 7 Roles (v3.0.0)",
  "GST-Compliant Tax Invoice Generation (v2.9.0)",
  "Multi-Warehouse Stock Transfers (v2.8.0)",
];

const PRIORITY_COLORS: Record<string, string> = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-blue-100 text-blue-700",
};

const STATUS_STYLES: Record<string, string> = {
  "in-progress": "bg-forest-100 text-forest-700 border border-forest-200",
  planned: "bg-blue-100 text-blue-700 border border-blue-200",
  future: "bg-gray-100 text-gray-600 border border-gray-200",
};

export default function Roadmap() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #1e293b 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiRoadMapLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Product Roadmap 2026–2027</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">What's Coming Next</h1>
            <p className="text-white/70 text-xl max-w-2xl mx-auto">
              Our public roadmap — transparency about what we're building, what's planned, and what we envision for the future of enterprise commerce.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Completed */}
      <section className="py-16 bg-forest-50 border-b border-forest-100">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
              <RiCheckLine className="text-white" size={16} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Recently Shipped</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {COMPLETED.map((item) => (
              <div key={item} className="flex items-center gap-2 p-3 bg-white rounded-xl border border-forest-200 text-sm">
                <RiCheckLine className="text-brand-primary flex-shrink-0" size={14} />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Quarters */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-16">
          {QUARTERS.map((quarter, i) => (
            <motion.div
              key={quarter.period}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  {i === 0 ? <FiZap size={20} /> : i === 1 ? <FiTarget size={20} /> : <FiLayers size={20} />}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">{quarter.period}</h2>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${STATUS_STYLES[quarter.status]}`}>{quarter.label}</span>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {quarter.items.map((item) => (
                  <div key={item.title} className="premium-card p-6">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="font-bold text-slate-800 text-base">{item.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${PRIORITY_COLORS[item.priority]}`}>
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading mb-4">Have a Feature Request?</h2>
          <p className="section-subheading mb-8">We build based on customer feedback. Share your ideas and help shape StoreWoods.</p>
          <div className="flex gap-4 justify-center">
            <Link to="/contact" className="btn-primary py-3 px-8">Submit a Request <RiArrowRightLine /></Link>
            <Link to="/community" className="btn-secondary py-3 px-8">Join Community</Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
