import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RiStore3Line, RiArrowRightLine } from "react-icons/ri";
import { FiLinkedin, FiTwitter, FiGithub, FiYoutube } from "react-icons/fi";
import { useAppStore } from "@/stores/appStore";
import { toast } from "sonner";

const FOOTER_SECTIONS = [
  {
    title: "Platform",
    links: [
      { label: "Features", href: "/features" },
      { label: "Solutions", href: "/solutions" },
      { label: "Pricing", href: "/pricing" },
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Retail Management", href: "/solutions#retail" },
      { label: "Warehouse & Logistics", href: "/solutions#warehouse" },
      { label: "Multi-Vendor Commerce", href: "/solutions#multi-vendor" },
      { label: "GST Billing & Finance", href: "/solutions#gst-billing" },
      { label: "CRM & Analytics", href: "/solutions#crm-analytics" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/api-reference" },
      { label: "Video Tutorials", href: "/video-tutorials" },
      { label: "Blog", href: "/blog" },
      { label: "Community", href: "/community" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press Kit", href: "/press-kit" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export default function PublicFooter() {
  const { isAuthenticated } = useAppStore();
  const [subEmail, setSubEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail) { toast.error("Please enter your email address."); return; }
    toast.success("This is a demo site. Subscription request submitted successfully.", { duration: 4000 });
    setSubEmail("");
  };

  return (
    <footer className="bg-brand-secondary text-white">
      {/* Newsletter CTA */}
      <div className="border-b border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl text-white mb-1">Stay up to date with StoreWoods</h3>
              <p className="text-slate-400 text-sm">Product updates, industry insights, and GST guides — weekly.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full lg:w-auto max-w-md">
              <input type="email" value={subEmail} onChange={e => setSubEmail(e.target.value)} className="flex-1 bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400" placeholder="your@email.com" />
              <button type="submit" className="btn-primary flex-shrink-0 text-sm">Subscribe <RiArrowRightLine size={14} /></button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center">
                <RiStore3Line className="text-white text-xl" />
              </div>
              <span className="font-display font-bold text-xl">
                Store<span className="text-forest-400">Woods</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              The enterprise-grade platform for modern multi-vendor retail, warehouse, and supply chain operations across India.
            </p>
            <div className="flex items-center gap-3 mb-6">
              {[FiLinkedin, FiTwitter, FiGithub, FiYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/8 hover:bg-brand-primary rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-500">Made with care in India</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-forest-500 rounded-full animate-pulse" />
                <span className="text-xs text-slate-400">99.9% uptime SLA</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold text-xs mb-4 uppercase tracking-widest">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-slate-400 hover:text-forest-400 text-sm transition-colors duration-200 block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} StoreWoods Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {!isAuthenticated && (
              <>
                <Link to="/login" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Sign In</Link>
                <Link to="/signup" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Create Account</Link>
              </>
            )}
            <Link to="/terms-of-service" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Terms</Link>
            <Link to="/privacy-policy" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Privacy</Link>
            <Link to="/cookie-policy" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
