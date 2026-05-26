import { useState } from "react";
import { motion } from "framer-motion";
import { RiBriefcaseLine, RiMapPinLine, RiArrowRightLine, RiCheckLine, RiTimeLine } from "react-icons/ri";
import { FiUsers, FiTrendingUp, FiHeart, FiZap } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link } from "react-router-dom";

const DEPTS = ["All", "Engineering", "Product", "Sales", "Operations", "Finance", "Design"];

const JOBS = [
  { id: 1, title: "Senior Backend Engineer — Node.js / PostgreSQL", dept: "Engineering", location: "Bangalore / Remote", type: "Full-time", experience: "4-7 years", posted: "3 days ago" },
  { id: 2, title: "Frontend Engineer — React / TypeScript", dept: "Engineering", location: "Bangalore / Hybrid", type: "Full-time", experience: "2-5 years", posted: "1 week ago" },
  { id: 3, title: "Product Manager — Warehouse & Logistics", dept: "Product", location: "Mumbai", type: "Full-time", experience: "5-8 years", posted: "2 days ago" },
  { id: 4, title: "Enterprise Sales Executive", dept: "Sales", location: "Delhi / Mumbai / Bangalore", type: "Full-time", experience: "3-6 years", posted: "5 days ago" },
  { id: 5, title: "UX Designer — Enterprise SaaS", dept: "Design", location: "Bangalore / Remote", type: "Full-time", experience: "3-5 years", posted: "1 week ago" },
  { id: 6, title: "Data Scientist — Supply Chain Forecasting", dept: "Engineering", location: "Bangalore", type: "Full-time", experience: "3-6 years", posted: "4 days ago" },
  { id: 7, title: "Customer Success Manager", dept: "Operations", location: "Bangalore / Mumbai", type: "Full-time", experience: "2-4 years", posted: "1 day ago" },
  { id: 8, title: "Chartered Accountant — GST & Compliance", dept: "Finance", location: "Mumbai", type: "Full-time", experience: "2-5 years", posted: "6 days ago" },
];

const VALUES = [
  { icon: FiUsers, title: "Customer Obsession", desc: "We build for real customers, solve real problems. Customer feedback drives every decision." },
  { icon: FiTrendingUp, title: "Ownership & Growth", desc: "Everyone here owns outcomes. We grow fast because we trust each other to lead." },
  { icon: FiHeart, title: "Diverse & Inclusive", desc: "Our best ideas come from diverse perspectives. Every voice matters here." },
  { icon: FiZap, title: "Bias for Action", desc: "We move fast, iterate quickly, and celebrate learning from mistakes." },
];

const PERKS = [
  "Competitive compensation + ESOP", "Remote-first culture with flexible hours",
  "Rs.60,000 annual L&D budget", "Premium health insurance (family)",
  "Annual company retreat", "Top-tier equipment — your choice",
  "Parental leave (24 weeks primary)", "Mental health & wellness support",
];

export default function Careers() {
  const [activeDept, setActiveDept] = useState("All");
  const [selectedJob, setSelectedJob] = useState<typeof JOBS[0] | null>(null);

  const filtered = JOBS.filter(j => activeDept === "All" || j.dept === activeDept);

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiBriefcaseLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Join the StoreWoods Team</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Build the Future of Indian Retail</h1>
            <p className="text-white/70 text-xl mb-6 max-w-2xl mx-auto">
              We're a mission-driven team building enterprise technology that powers millions of retail transactions daily across India.
            </p>
            <div className="flex items-center justify-center gap-8 text-white/60 text-sm">
              <span className="flex items-center gap-2"><RiMapPinLine size={14} /> Bangalore, Mumbai, Delhi</span>
              <span>•</span>
              <span>{JOBS.length} open positions</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-heading text-center mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, i) => (
              <motion.div key={value.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="premium-card p-6 text-center">
                <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-brand-primary" size={22} />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{value.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">What We Offer</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PERKS.map((perk, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 text-sm text-slate-700">
                <RiCheckLine className="text-brand-primary flex-shrink-0" size={16} />
                {perk}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Open Positions</h2>
            <span className="badge-green">{JOBS.length} roles available</span>
          </div>
          <div className="flex gap-2 flex-wrap mb-8">
            {DEPTS.map(dept => (
              <button key={dept} onClick={() => setActiveDept(dept)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeDept === dept ? "bg-brand-primary text-white" : "bg-gray-100 text-slate-600 hover:bg-gray-200"}`}>
                {dept}
              </button>
            ))}
          </div>
          <div className="space-y-4">
            {filtered.map((job, i) => (
              <motion.div key={job.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="premium-card p-6 cursor-pointer hover:shadow-md transition-shadow group" onClick={() => setSelectedJob(job)}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-800 group-hover:text-brand-primary transition-colors mb-2">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                      <span className="badge-blue">{job.dept}</span>
                      <span className="flex items-center gap-1"><RiMapPinLine size={13} />{job.location}</span>
                      <span>{job.type}</span>
                      <span className="flex items-center gap-1"><RiTimeLine size={13} />Posted {job.posted}</span>
                    </div>
                  </div>
                  <RiArrowRightLine className="text-slate-300 group-hover:text-brand-primary transition-colors flex-shrink-0 mt-1" size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="py-16 bg-forest-50 border-t border-forest-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Don't See a Perfect Fit?</h2>
          <p className="text-slate-500 mb-6">We're always looking for exceptional people. Send us your resume and we'll be in touch.</p>
          <Link to="/contact" className="btn-primary py-3 px-10">Send Open Application <RiArrowRightLine /></Link>
        </div>
      </section>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedJob(null)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white rounded-2xl shadow-premium max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
            <button onClick={() => setSelectedJob(null)} className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-gray-200">✕</button>
            <span className="badge-blue mb-3 inline-block">{selectedJob.dept}</span>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">{selectedJob.title}</h2>
            <div className="flex flex-wrap gap-3 mb-6 text-sm text-slate-500">
              <span className="flex items-center gap-1"><RiMapPinLine size={14} />{selectedJob.location}</span>
              <span>• {selectedJob.type}</span>
              <span>• {selectedJob.experience} experience</span>
            </div>
            <div className="space-y-4 mb-6">
              <div><h3 className="font-semibold text-slate-700 mb-2">About the Role</h3><p className="text-slate-500 text-sm leading-relaxed">We're looking for a talented {selectedJob.title} to join our growing team. You'll work closely with cross-functional teams to build, scale, and optimize our enterprise platform used by 12,000+ businesses across India.</p></div>
              <div><h3 className="font-semibold text-slate-700 mb-2">What You'll Do</h3>
                <ul className="space-y-1.5">{["Design and ship high-quality product/code", "Collaborate with cross-functional teams", "Drive best practices and set standards", "Mentor junior team members", "Contribute to architecture and roadmap decisions"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-500"><RiCheckLine className="text-brand-primary flex-shrink-0" size={14} />{item}</li>
                ))}</ul>
              </div>
            </div>
            <Link to="/contact" className="btn-primary w-full justify-center py-3" onClick={() => setSelectedJob(null)}>
              Apply for this Position <RiArrowRightLine />
            </Link>
          </motion.div>
        </div>
      )}

      <PublicFooter />
    </div>
  );
}
