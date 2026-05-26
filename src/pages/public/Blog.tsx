import { useState } from "react";
import { motion } from "framer-motion";
import { RiArticleLine, RiTimeLine, RiArrowRightLine } from "react-icons/ri";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link } from "react-router-dom";

const CATEGORIES = ["All", "Operations", "Finance", "Technology", "GST & Compliance", "Case Studies", "Product Updates"];

const POSTS = [
  { id: 1, title: "How India's Top Retailers Are Using AI to Cut Inventory Costs by 32%", excerpt: "A deep dive into how leading retail chains are leveraging AI-powered demand forecasting to optimize stock levels and reduce wastage.", category: "Operations", author: "Priya Nair", date: "May 22, 2026", readTime: "8 min", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop", featured: true },
  { id: 2, title: "GSTR-3B Filing Made Simple: A Step-by-Step Guide for Retailers", excerpt: "Navigate India's GST filing requirements with confidence. We break down GSTR-3B preparation using real-world retail scenarios.", category: "GST & Compliance", author: "Rohit Sharma", date: "May 18, 2026", readTime: "12 min", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop", featured: false },
  { id: 3, title: "Warehouse Slotting Optimization: The 80/20 Rule in Practice", excerpt: "How strategic product placement in your warehouse can reduce pick times by up to 45% without any technology investment.", category: "Operations", author: "Anjali Mehra", date: "May 14, 2026", readTime: "6 min", image: "https://images.unsplash.com/photo-1553873297-f8c17cf54edd?w=600&h=400&fit=crop", featured: false },
  { id: 4, title: "StoreWoods v3.4 Released: AI Forecasting & Demand Intelligence", excerpt: "Our biggest update yet brings a full AI demand forecasting engine, supplier performance scoring, and dead stock identification.", category: "Product Updates", author: "StoreWoods Team", date: "May 20, 2026", readTime: "4 min", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop", featured: false },
  { id: 5, title: "Case Study: How QuickDistrib Achieved 99.2% Inventory Accuracy", excerpt: "We sat down with QuickDistrib's operations team to understand how they transformed from spreadsheet chaos to data-driven precision.", category: "Case Studies", author: "Meena Krishnan", date: "May 10, 2026", readTime: "10 min", image: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=600&h=400&fit=crop", featured: false },
  { id: 6, title: "The True Cost of Poor Inventory Management (And How to Fix It)", excerpt: "Dead stock, stockouts, and overstocking cost Indian retailers an estimated Rs.3.2 lakh crore annually. Here's how to avoid these pitfalls.", category: "Finance", author: "Vikram Bose", date: "May 6, 2026", readTime: "7 min", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", featured: false },
  { id: 7, title: "Multi-Channel Commerce: Syncing Offline and Online Inventory", excerpt: "For omnichannel retailers, maintaining a single source of truth for inventory across physical stores and e-commerce is non-negotiable.", category: "Technology", author: "Priya Nair", date: "April 28, 2026", readTime: "9 min", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop", featured: false },
  { id: 8, title: "Building a Best-in-Class Supplier Evaluation System", excerpt: "How to score, rank, and manage your vendor relationships using objective performance data — and why it matters for your bottom line.", category: "Operations", author: "Arjun Kapoor", date: "April 22, 2026", readTime: "8 min", image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&h=400&fit=crop", featured: false },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = POSTS.find(p => p.featured);
  const filtered = POSTS.filter(p => !p.featured && (activeCategory === "All" || p.category === activeCategory));

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #052e16 0%, #166534 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiArticleLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">StoreWoods Insights</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">The Blog</h1>
            <p className="text-white/70 text-xl">Retail intelligence, GST guides, and product updates from the StoreWoods team.</p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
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

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {/* Featured Post */}
          {featured && activeCategory === "All" && (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
              <div className="grid lg:grid-cols-2 gap-8 premium-card overflow-hidden">
                <img src={featured.image} alt={featured.title} className="w-full h-72 lg:h-full object-cover" />
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="badge-green">Featured</span>
                    <span className="text-slate-400 text-sm">{featured.category}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-800 mb-4 leading-tight">{featured.title}</h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 mb-6 text-sm text-slate-400">
                    <span>{featured.author}</span>
                    <span>•</span>
                    <span>{featured.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><RiTimeLine size={12} />{featured.readTime}</span>
                  </div>
                  <Link to="/blog" className="btn-primary self-start text-sm">
                    Read Article <RiArrowRightLine size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="premium-card overflow-hidden group cursor-pointer"
              >
                <div className="h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold bg-forest-50 text-brand-primary px-2 py-0.5 rounded-full">{post.category}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-base mb-3 leading-tight line-clamp-2">{post.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{post.author}</span>
                    <span className="flex items-center gap-1"><RiTimeLine size={11} /> {post.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-forest-50 border-t border-forest-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Stay Ahead of the Curve</h2>
          <p className="text-slate-500 mb-6">Join 8,400 retail operators who get our weekly insights on inventory, GST, and operations.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" className="input-field flex-1" placeholder="your@email.com" />
            <button className="btn-primary px-6">Subscribe</button>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
