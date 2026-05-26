import { motion } from "framer-motion";
import { RiCheckLine, RiArrowRightLine, RiStore3Line, RiTimeLine } from "react-icons/ri";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link } from "react-router-dom";

const CHANGELOG = [
  {
    version: "v3.4.0",
    date: "May 20, 2026",
    type: "major",
    title: "AI Demand Forecasting Engine",
    changes: [
      { type: "new", text: "90-day AI demand forecasting with seasonal trend analysis" },
      { type: "new", text: "Supplier performance AI scoring with predictive risk alerts" },
      { type: "new", text: "Dead stock identification with auto-clearance recommendations" },
      { type: "improved", text: "Reorder point calculation now uses ML-based predictions" },
      { type: "improved", text: "Dashboard analytics refresh rate reduced to near real-time" },
      { type: "fixed", text: "GST computation edge case for composite supply resolved" },
    ],
  },
  {
    version: "v3.3.0",
    date: "April 28, 2026",
    type: "major",
    title: "Multi-Warehouse Rack & Bin Management",
    changes: [
      { type: "new", text: "Visual warehouse map with rack and bin-level stock visibility" },
      { type: "new", text: "Directed putaway logic for incoming goods" },
      { type: "new", text: "Wave picking and batch dispatch workflows" },
      { type: "improved", text: "GRN creation now includes quality inspection checklist" },
      { type: "improved", text: "Warehouse capacity utilization heatmap added" },
      { type: "fixed", text: "Stock transfer discrepancy on concurrent warehouse operations fixed" },
    ],
  },
  {
    version: "v3.2.0",
    date: "March 15, 2026",
    type: "minor",
    title: "Enhanced GST Billing & Reports",
    changes: [
      { type: "new", text: "GSTR-1, GSTR-3B auto-generated reports with CSV export" },
      { type: "new", text: "E-invoice (IRP) integration simulation for B2B transactions" },
      { type: "new", text: "Credit note and debit note management added" },
      { type: "improved", text: "Invoice PDF generation with full HSN breakdown" },
      { type: "fixed", text: "Reverse charge mechanism GST calculation corrected" },
    ],
  },
  {
    version: "v3.1.0",
    date: "February 2, 2026",
    type: "minor",
    title: "CRM Loyalty & Segmentation Engine",
    changes: [
      { type: "new", text: "Customer loyalty points engine with tiered rewards" },
      { type: "new", text: "Customer segmentation by spend, frequency, and geography" },
      { type: "new", text: "Campaign management with targeted SMS/email triggers" },
      { type: "improved", text: "360-degree customer view with full purchase timeline" },
      { type: "fixed", text: "Loyalty point deduction on return orders now accurate" },
    ],
  },
  {
    version: "v3.0.0",
    date: "January 6, 2026",
    type: "major",
    title: "Platform v3 — Multi-Vendor & Multi-Currency",
    changes: [
      { type: "new", text: "Full multi-vendor supplier portal with independent dashboards" },
      { type: "new", text: "Multi-currency transactions with live exchange rates" },
      { type: "new", text: "Role-based access control with 7 predefined enterprise roles" },
      { type: "new", text: "Audit log with immutable activity trail for all user actions" },
      { type: "improved", text: "Complete UI redesign with premium glass morphism design system" },
      { type: "improved", text: "Mobile-responsive dashboards with touch-optimized workflows" },
    ],
  },
];

const TYPE_COLORS: Record<string, string> = {
  new: "bg-forest-100 text-forest-700",
  improved: "bg-blue-100 text-blue-700",
  fixed: "bg-amber-100 text-amber-700",
};

const VERSION_COLORS: Record<string, string> = {
  major: "bg-brand-primary text-white",
  minor: "bg-brand-secondary text-white",
  patch: "bg-gray-500 text-white",
};

export default function Changelog() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiTimeLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Platform Release History</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Changelog</h1>
            <p className="text-white/70 text-xl">Every update, every fix, every improvement — documented.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <div className="space-y-10">
            {CHANGELOG.map((release, i) => (
              <motion.div
                key={release.version}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="premium-card p-8"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${VERSION_COLORS[release.type]}`}>
                        {release.version}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full uppercase ${release.type === "major" ? "bg-forest-50 text-brand-primary border border-forest-200" : "bg-gray-100 text-slate-500"}`}>
                        {release.type}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">{release.title}</h2>
                  </div>
                  <span className="text-slate-400 text-sm whitespace-nowrap">{release.date}</span>
                </div>
                <div className="space-y-2">
                  {release.changes.map((change, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded mt-0.5 flex-shrink-0 ${TYPE_COLORS[change.type]}`}>
                        {change.type}
                      </span>
                      <span className="text-slate-600 text-sm">{change.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading mb-4">See What's Coming Next</h2>
          <p className="section-subheading mb-8">Explore our product roadmap to stay ahead of what's being built.</p>
          <div className="flex gap-4 justify-center">
            <Link to="/roadmap" className="btn-primary py-3 px-8">View Roadmap <RiArrowRightLine /></Link>
            <Link to="/features" className="btn-secondary py-3 px-8">All Features</Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
