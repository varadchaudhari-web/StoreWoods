import { useState } from "react";
import { motion } from "framer-motion";
import { RiVideoLine, RiTimeLine, RiSearchLine } from "react-icons/ri";
import { FiPlay } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";

const CATEGORIES = ["All", "Getting Started", "Inventory", "Warehouse", "Sales & Billing", "Finance", "CRM", "Administration"];

const TUTORIALS = [
  { id: 1, title: "StoreWoods Quick Start: Complete Setup in 20 Minutes", duration: "20:14", category: "Getting Started", thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=340&fit=crop", views: "24.8K", level: "Beginner" },
  { id: 2, title: "Setting Up Multi-Warehouse Operations", duration: "18:32", category: "Warehouse", thumbnail: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=340&fit=crop", views: "18.2K", level: "Intermediate" },
  { id: 3, title: "GST Invoice Generation & Tax Reports", duration: "22:08", category: "Finance", thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=340&fit=crop", views: "31.5K", level: "Intermediate" },
  { id: 4, title: "Bulk Product Import Using CSV Templates", duration: "10:45", category: "Inventory", thumbnail: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=340&fit=crop", views: "15.9K", level: "Beginner" },
  { id: 5, title: "Using the POS Billing Terminal", duration: "14:20", category: "Sales & Billing", thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=340&fit=crop", views: "28.3K", level: "Beginner" },
  { id: 6, title: "Configuring Role-Based Access Control", duration: "16:55", category: "Administration", thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=340&fit=crop", views: "12.1K", level: "Advanced" },
  { id: 7, title: "Rack & Bin Management Deep Dive", duration: "25:40", category: "Warehouse", thumbnail: "https://images.unsplash.com/photo-1553873297-f8c17cf54edd?w=600&h=340&fit=crop", views: "19.7K", level: "Advanced" },
  { id: 8, title: "Understanding the AI Demand Forecast", duration: "19:30", category: "Inventory", thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=340&fit=crop", views: "22.4K", level: "Intermediate" },
  { id: 9, title: "Creating Purchase Orders & Managing Suppliers", duration: "17:15", category: "Inventory", thumbnail: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&h=340&fit=crop", views: "16.8K", level: "Intermediate" },
  { id: 10, title: "CRM: Customer Segmentation & Campaigns", duration: "13:22", category: "CRM", thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop", views: "11.2K", level: "Intermediate" },
  { id: 11, title: "P&L Report and Balance Sheet Walkthrough", duration: "20:50", category: "Finance", thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=340&fit=crop", views: "25.6K", level: "Advanced" },
  { id: 12, title: "Supplier Portal: Confirming Orders & Invoices", duration: "12:18", category: "Getting Started", thumbnail: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=600&h=340&fit=crop", views: "9.8K", level: "Beginner" },
];

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "bg-forest-100 text-forest-700",
  Intermediate: "bg-blue-100 text-blue-700",
  Advanced: "bg-purple-100 text-purple-700",
};

export default function VideoTutorials() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = TUTORIALS.filter(t => {
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiVideoLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">StoreWoods Learning Center</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Video Tutorials</h1>
            <p className="text-white/70 text-xl mb-8">Step-by-step walkthroughs for every feature of StoreWoods.</p>
            <div className="relative max-w-md mx-auto">
              <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none" placeholder="Search tutorials..." />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="sticky top-16 lg:top-20 z-30 bg-white border-b border-gray-100 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === cat ? "bg-brand-primary text-white" : "bg-gray-100 text-slate-600 hover:bg-gray-200"}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-700">{filtered.length} tutorials {activeCategory !== "All" ? `in ${activeCategory}` : "available"}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((tutorial, i) => (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="premium-card overflow-hidden cursor-pointer group"
              >
                <div className="relative h-40 overflow-hidden bg-slate-800">
                  <img src={tutorial.thumbnail} alt={tutorial.title} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <FiPlay className="text-brand-primary ml-1" size={20} />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-0.5 rounded font-mono">
                    {tutorial.duration}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${LEVEL_COLORS[tutorial.level]}`}>{tutorial.level}</span>
                    <span className="text-slate-400 text-xs">{tutorial.views} views</span>
                  </div>
                  <h3 className="font-semibold text-slate-800 text-sm leading-snug line-clamp-2 mb-2">{tutorial.title}</h3>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <RiTimeLine size={12} /> {tutorial.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
