import { motion } from "framer-motion";
import { RiDownloadLine, RiStore3Line, RiCheckLine } from "react-icons/ri";
import { FiExternalLink } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { toast } from "sonner";

const BRAND_COLORS = [
  { name: "Forest Green", hex: "#166534", usage: "Primary Brand Color" },
  { name: "Dark Slate", hex: "#1E293B", usage: "Secondary / Backgrounds" },
  { name: "Accent Amber", hex: "#F59E0B", usage: "CTA & Highlights" },
  { name: "Forest Light", hex: "#16A34A", usage: "Interactive Elements" },
  { name: "Off White", hex: "#F8FAFC", usage: "Light Background" },
];

const COMPANY_FACTS = [
  { label: "Founded", value: "2022" },
  { label: "Headquarters", value: "Bangalore, India" },
  { label: "Employees", value: "140+" },
  { label: "Customers", value: "12,400+" },
  { label: "Countries", value: "140+" },
  { label: "Orders Processed", value: "84M+" },
  { label: "Funding", value: "Series B — $18M USD" },
  { label: "Industries Served", value: "Retail, FMCG, Manufacturing" },
];

const PRESS_RELEASES = [
  { title: "StoreWoods Raises $18M Series B to Expand AI-Powered Inventory Platform", date: "January 15, 2026", outlet: "TechCrunch India" },
  { title: "StoreWoods Named Top 10 Enterprise SaaS Startups in India 2025", date: "December 8, 2025", outlet: "Economic Times" },
  { title: "StoreWoods Crosses 10,000 Business Milestone with 84M+ Orders", date: "October 22, 2025", outlet: "YourStory" },
  { title: "StoreWoods Launches AI Demand Forecasting for SME Retailers", date: "August 3, 2025", outlet: "Inc42" },
];

export default function PressKit() {
  const downloadLogo = () => {
    toast.success("Logo package downloaded");
  };

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #052e16 0%, #1e293b 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Press Kit</h1>
            <p className="text-white/70 text-xl mb-8">Everything journalists and partners need to cover StoreWoods.</p>
            <p className="text-white/50 text-sm">Media inquiries: <a href="mailto:press@storewoods.io" className="text-forest-400 hover:underline">press@storewoods.io</a></p>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">About StoreWoods</h2>
              <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
                <p>StoreWoods is India's leading enterprise multi-vendor retail and supply chain management platform. Founded in 2022, we serve over 12,400 businesses ranging from single-store retailers to nationwide distribution networks.</p>
                <p>Our platform unifies inventory management, warehouse operations, procurement, GST billing, CRM, logistics, and financial reporting into a single intelligent system — built specifically for the complexities of Indian retail and wholesale commerce.</p>
                <p>StoreWoods is backed by Sequoia India, Peak XV Partners, and 3one4 Capital. We are headquartered in Bangalore with offices in Mumbai and Delhi.</p>
              </div>
            </div>
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-700 mb-4 text-sm uppercase tracking-widest">Key Facts</h3>
              <div className="grid grid-cols-2 gap-3">
                {COMPANY_FACTS.map(fact => (
                  <div key={fact.label} className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-xs text-slate-400">{fact.label}</div>
                    <div className="font-bold text-slate-800 text-sm">{fact.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Brand Assets</h2>
            <button onClick={downloadLogo} className="btn-primary text-sm"><RiDownloadLine size={16} />Download All Assets</button>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { bg: "bg-white border-2 border-gray-100", label: "Light Logo" },
              { bg: "bg-brand-secondary", label: "Dark Logo" },
              { bg: "bg-brand-primary", label: "Green Logo" },
            ].map(variant => (
              <div key={variant.label} className={`${variant.bg} rounded-2xl h-40 flex items-center justify-center`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center">
                    <RiStore3Line className="text-white text-xl" />
                  </div>
                  <span className={`font-display font-bold text-xl ${variant.bg.includes("bg-white") ? "text-brand-secondary" : "text-white"}`}>
                    Store<span className={variant.bg.includes("bg-brand-primary") ? "text-amber-300" : "text-forest-400"}>Woods</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {["SVG Logo", "PNG (2x)", "Favicon Set"].map(asset => (
              <button key={asset} onClick={downloadLogo} className="btn-secondary text-sm justify-center py-3">
                <RiDownloadLine size={14} />{asset}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Colors */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Brand Colors</h2>
          <div className="flex gap-4 flex-wrap">
            {BRAND_COLORS.map(color => (
              <div key={color.name} className="flex-1 min-w-36">
                <div className="h-20 rounded-xl mb-3 shadow-sm" style={{ background: color.hex }} />
                <div className="font-semibold text-slate-800 text-sm">{color.name}</div>
                <div className="font-mono text-slate-500 text-xs">{color.hex}</div>
                <div className="text-slate-400 text-xs">{color.usage}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Recent Press Coverage</h2>
          <div className="space-y-4">
            {PRESS_RELEASES.map((pr, i) => (
              <div key={i} className="premium-card p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="badge-green text-xs">{pr.outlet}</span>
                    <span className="text-slate-400 text-xs">{pr.date}</span>
                  </div>
                  <h3 className="font-semibold text-slate-800 text-sm">{pr.title}</h3>
                </div>
                <button className="text-brand-primary hover:text-brand-primary-dark flex-shrink-0">
                  <FiExternalLink size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-forest-50 border-t border-forest-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-slate-800 mb-2">Media Inquiries</h2>
          <p className="text-slate-500 mb-4">For interviews, press requests, or additional assets, contact our communications team.</p>
          <a href="mailto:press@storewoods.io" className="btn-primary py-3 px-8">press@storewoods.io</a>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
