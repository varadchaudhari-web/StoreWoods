import { motion } from "framer-motion";
import { RiTeamLine, RiQuestionLine, RiLightbulbLine, RiChat3Line, RiArrowRightLine, RiCheckLine } from "react-icons/ri";
import { FiUsers, FiMessageSquare, FiStar, FiBookOpen } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link } from "react-router-dom";

const STATS = [
  { value: "18,400+", label: "Community Members" },
  { value: "2,800+", label: "Questions Answered" },
  { value: "94%", label: "Response Rate" },
  { value: "4.2 hrs", label: "Avg. Response Time" },
];

const DISCUSSIONS = [
  { title: "Best practices for seasonal inventory planning in retail?", category: "Inventory", replies: 24, views: "1.2K", author: "Arun Mehta", time: "2 hours ago", solved: true },
  { title: "How to configure multi-branch GST invoicing for intra-state transfers?", category: "GST & Finance", replies: 18, views: "843", author: "Deepa Iyer", time: "5 hours ago", solved: true },
  { title: "AI demand forecast keeps underestimating festival season spikes", category: "Analytics", replies: 12, views: "672", author: "Rajesh Nair", time: "1 day ago", solved: false },
  { title: "Rack assignment optimization — any tips for FMCG warehouses?", category: "Warehouse", replies: 9, views: "451", author: "Sunita Rao", time: "2 days ago", solved: false },
  { title: "Purchase order approval workflow — configuring 3-tier approvals", category: "Procurement", replies: 15, views: "780", author: "Kiran Shah", time: "3 days ago", solved: true },
  { title: "Stock transfer showing discrepancy between branches", category: "Inventory", replies: 7, views: "321", author: "Pradeep Kumar", time: "4 days ago", solved: false },
];

const CHANNELS = [
  { icon: FiMessageSquare, name: "General Discussion", desc: "General conversation about retail ops, best practices, and industry news.", members: "5.2K", color: "bg-forest-50 border-forest-200" },
  { icon: FiBookOpen, name: "Ask the Community", desc: "Stuck on a feature? Post your question and get help from peers.", members: "8.1K", color: "bg-blue-50 border-blue-200" },
  { icon: FiStar, name: "Feature Requests", desc: "Share your product ideas and vote on upcoming improvements.", members: "3.4K", color: "bg-amber-50 border-amber-200" },
  { icon: FiUsers, name: "Industry Groups", desc: "FMCG, Electronics, Apparel — connect with others in your sector.", members: "4.8K", color: "bg-purple-50 border-purple-200" },
];

const EXPERTS = [
  { name: "Kavitha Subramanian", role: "Inventory Specialist", posts: 312, solutions: 189, avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=faces", badge: "Top Contributor" },
  { name: "Suresh Reddy", role: "GST & Finance Expert", posts: 287, solutions: 162, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces", badge: "GST Expert" },
  { name: "Meenakshi Joshi", role: "Warehouse Operations", posts: 241, solutions: 145, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=faces", badge: "Warehouse Pro" },
];

export default function Community() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #052e16 0%, #1e293b 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiTeamLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">StoreWoods Community</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Join Our Community</h1>
            <p className="text-white/70 text-xl mb-10 max-w-2xl mx-auto">
              Connect with 18,400+ retail operators, warehouse managers, and supply chain professionals across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup" className="btn-accent py-4 px-8 text-base rounded-xl">Join Community</Link>
              <a href="#discussions" className="flex items-center justify-center gap-2 py-4 px-8 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all font-semibold">
                Browse Discussions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-forest-50 border-b border-forest-100">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="font-display text-3xl font-extrabold text-brand-primary mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-heading mb-12 text-center">Community Channels</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {CHANNELS.map((channel, i) => (
              <motion.div key={channel.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl border-2 cursor-pointer hover:shadow-md transition-all ${channel.color}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                    <channel.icon className="text-brand-primary" size={22} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-slate-800">{channel.name}</h3>
                      <span className="text-xs text-slate-400">{channel.members} members</span>
                    </div>
                    <p className="text-slate-500 text-sm">{channel.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Discussions */}
      <section id="discussions" className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Recent Discussions</h2>
            <Link to="/community" className="text-brand-primary font-medium text-sm hover:underline flex items-center gap-1">View All <RiArrowRightLine size={14} /></Link>
          </div>
          <div className="space-y-4">
            {DISCUSSIONS.map((disc, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="premium-card p-5 cursor-pointer hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold bg-forest-50 text-brand-primary px-2 py-0.5 rounded-full">{disc.category}</span>
                      {disc.solved && <span className="text-xs font-semibold bg-forest-100 text-forest-700 px-2 py-0.5 rounded-full flex items-center gap-1"><RiCheckLine size={10} />Solved</span>}
                    </div>
                    <h3 className="font-semibold text-slate-800 mb-2 hover:text-brand-primary">{disc.title}</h3>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span>{disc.author}</span>
                      <span>•</span>
                      <span>{disc.time}</span>
                      <span className="flex items-center gap-1"><RiChat3Line size={12} />{disc.replies} replies</span>
                      <span>{disc.views} views</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Contributors */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Top Community Contributors</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {EXPERTS.map((expert, i) => (
              <motion.div key={expert.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="premium-card p-6 text-center">
                <img src={expert.avatar} alt={expert.name} className="w-16 h-16 rounded-full mx-auto mb-3 object-cover" />
                <div className="font-bold text-slate-800 mb-1">{expert.name}</div>
                <div className="text-slate-400 text-sm mb-3">{expert.role}</div>
                <span className="badge-green mb-3 inline-block">{expert.badge}</span>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-gray-50 rounded-lg p-2"><div className="font-bold text-brand-primary">{expert.posts}</div><div className="text-slate-400 text-xs">Posts</div></div>
                  <div className="bg-gray-50 rounded-lg p-2"><div className="font-bold text-brand-primary">{expert.solutions}</div><div className="text-slate-400 text-xs">Solutions</div></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-forest-50 border-t border-forest-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Ready to Join the Conversation?</h2>
          <p className="text-slate-500 mb-6">Create a free account to participate in discussions, ask questions, and help others.</p>
          <Link to="/signup" className="btn-primary py-3 px-10">Join Community Free <RiArrowRightLine /></Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
