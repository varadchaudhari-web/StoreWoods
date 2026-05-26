import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { RiCheckLine, RiStore3Line, RiGroup2Line, RiBuildingLine, RiDashboardLine } from "react-icons/ri";
import { FiAward } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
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

const TEAM = [
  { name: "Arjun Mehta", title: "Founder & CEO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces" },
  { name: "Priya Sharma", title: "Chief Product Officer", img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=faces" },
  { name: "Rahul Verma", title: "CTO", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces" },
  { name: "Kavya Nair", title: "Head of Finance", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=faces" },
];

const VALUES = [
  { icon: RiCheckLine, title: "Customer First", description: "Every feature we build starts with a real customer problem. We listen deeply before we build." },
  { icon: RiGroup2Line, title: "Radical Transparency", description: "We share our roadmap, our metrics, and our learnings openly with customers and partners." },
  { icon: FiAward, title: "Enterprise Excellence", description: "We hold ourselves to the highest standards of reliability, security, and performance." },
  { icon: RiStore3Line, title: "Built for India", description: "GST compliance, INR-first billing, and deep understanding of Indian retail operations." },
];

export default function About() {
  const { isAuthenticated, currentUser } = useAppStore();
  const navigate = useNavigate();
  const dashboardPath = currentUser ? (ROLE_DASHBOARD_MAP[currentUser.role] || "/dashboard/owner") : "/dashboard/owner";

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #1e293b 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiBuildingLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Our Story</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-6">We're Building the Future of Indian Retail Operations</h1>
            <p className="text-white/70 text-xl leading-relaxed max-w-2xl mx-auto">
              Founded in 2022, StoreWoods was born from a simple observation: India's fastest-growing businesses deserved enterprise-grade tools without enterprise complexity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="badge-green mb-4">Our Mission</div>
              <h2 className="section-heading mb-6">Democratizing Enterprise Operations Technology</h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-6">
                We believe every retail business — from a 2-branch store to a 200-warehouse distribution network — deserves the same intelligent operations platform. StoreWoods bridges that gap.
              </p>
              <p className="text-slate-500 leading-relaxed mb-8">
                Our team of 120+ engineers, product designers, and supply chain experts work tirelessly to ensure StoreWoods stays at the forefront of retail technology.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: "2022", label: "Founded" },
                  { value: "120+", label: "Team Members" },
                  { value: "5", label: "Offices in India" },
                ].map((s) => (
                  <div key={s.label} className="text-center p-4 bg-forest-50 rounded-xl">
                    <div className="text-2xl font-extrabold font-display text-brand-primary">{s.value}</div>
                    <div className="text-slate-500 text-sm mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop"
                alt="StoreWoods team"
                className="w-full rounded-2xl shadow-premium object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-4">Our Core Values</h2>
            <p className="section-subheading mx-auto">The principles that guide every product decision we make.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="premium-card p-6">
                <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center mb-4">
                  <v.icon className="text-brand-primary" size={22} />
                </div>
                <h3 className="font-bold text-slate-800 mb-3">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-4">Meet the Leadership</h2>
            <p className="section-subheading mx-auto">Experienced operators and builders who've walked in your shoes.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <img src={t.img} alt={t.name} className="w-28 h-28 rounded-2xl object-cover mx-auto mb-4 shadow-card-green" />
                <div className="font-bold text-slate-800">{t.name}</div>
                <div className="text-slate-500 text-sm">{t.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 font-display mb-10">Recognition & Awards</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Best B2B SaaS 2024", "Top 50 Startups India", "NASSCOM Emerge 50", "Deloitte Tech Fast 50"].map((award) => (
              <div key={award} className="premium-card p-6 text-center">
                <FiAward className="text-brand-accent mx-auto mb-3" size={32} />
                <div className="text-slate-700 font-semibold text-sm">{award}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading mb-4">Join 12,400+ Businesses</h2>
          <p className="section-subheading mx-auto mb-8">Start your free trial and see why India's best businesses run on StoreWoods.</p>
          {isAuthenticated ? (
            <button onClick={() => navigate(dashboardPath)} className="btn-primary py-4 px-10 text-base rounded-xl mx-auto flex items-center gap-2">
              <RiDashboardLine size={16} /> Go to Dashboard
            </button>
          ) : (
            <Link to="/signup" className="btn-primary py-4 px-10 text-base rounded-xl mx-auto">Start Free Trial</Link>
          )}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
