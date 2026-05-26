import { motion } from "framer-motion";
import { RiShieldCheckLine } from "react-icons/ri";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";

const COOKIE_TYPES = [
  {
    type: "Strictly Necessary",
    canDisable: false,
    color: "bg-forest-50 border-forest-200",
    badgeColor: "bg-forest-100 text-forest-700",
    examples: [
      { name: "sw_session", purpose: "Maintains your authenticated session", duration: "Session" },
      { name: "sw_csrf", purpose: "Prevents cross-site request forgery attacks", duration: "Session" },
      { name: "sw_auth_token", purpose: "Stores your encrypted login state", duration: "30 days" },
    ],
    desc: "These cookies are essential for the platform to function. They cannot be disabled without breaking core features like authentication and security.",
  },
  {
    type: "Preference Cookies",
    canDisable: true,
    color: "bg-blue-50 border-blue-200",
    badgeColor: "bg-blue-100 text-blue-700",
    examples: [
      { name: "sw_sidebar_state", purpose: "Remembers sidebar collapsed/expanded state", duration: "1 year" },
      { name: "sw_theme", purpose: "Stores your preferred color theme", duration: "1 year" },
      { name: "sw_locale", purpose: "Remembers your language preference", duration: "1 year" },
    ],
    desc: "These cookies remember your preferences to personalize your experience. Disabling them will reset your dashboard preferences on each visit.",
  },
  {
    type: "Analytics Cookies",
    canDisable: true,
    color: "bg-amber-50 border-amber-200",
    badgeColor: "bg-amber-100 text-amber-700",
    examples: [
      { name: "_ga", purpose: "Google Analytics — distinguishes unique visitors", duration: "2 years" },
      { name: "_gid", purpose: "Google Analytics — stores session information", duration: "24 hours" },
      { name: "sw_feature_usage", purpose: "Tracks which features you use most (anonymized)", duration: "90 days" },
    ],
    desc: "These cookies help us understand how users interact with StoreWoods so we can improve the platform. All data is aggregated and anonymized.",
  },
];

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiShieldCheckLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Last updated: May 1, 2026</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Cookie Policy</h1>
            <p className="text-white/70 text-lg">How and why StoreWoods uses cookies on our platform.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="premium-card p-6 mb-8 bg-blue-50 border-blue-200">
            <p className="text-slate-700 text-sm leading-relaxed">
              StoreWoods uses cookies and similar tracking technologies to operate our platform securely, remember your preferences, and analyze platform usage. This policy explains exactly which cookies we use and why.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-800 mb-3">What Are Cookies?</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Cookies are small text files placed on your device by a website. They allow the site to recognize your device and remember information about your visit — such as your login state, preferences, and usage patterns. Cookies are widely used to make websites work efficiently and provide useful information to site operators.
            </p>
          </div>

          <div className="space-y-8">
            {COOKIE_TYPES.map((type, i) => (
              <motion.div key={type.type} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl border-2 ${type.color}`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-800">{type.type}</h3>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${type.badgeColor}`}>
                    {type.canDisable ? "Optional" : "Required"}
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">{type.desc}</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/50">
                        <th className="text-left pb-2 text-xs font-semibold text-slate-500 uppercase">Cookie Name</th>
                        <th className="text-left pb-2 text-xs font-semibold text-slate-500 uppercase">Purpose</th>
                        <th className="text-left pb-2 text-xs font-semibold text-slate-500 uppercase">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {type.examples.map(cookie => (
                        <tr key={cookie.name} className="border-b border-white/30">
                          <td className="py-2 font-mono text-xs text-brand-primary">{cookie.name}</td>
                          <td className="py-2 text-slate-600 pr-4">{cookie.purpose}</td>
                          <td className="py-2 text-slate-500 text-xs whitespace-nowrap">{cookie.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3">Managing Cookies</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                You can manage cookie preferences via your browser settings or through the Cookie Settings panel in your StoreWoods account (Settings → Privacy). Please note that disabling strictly necessary cookies will prevent you from logging in or using core features.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3">Third-Party Cookies</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                We use Google Analytics for usage analytics. Google's privacy practices are governed by their privacy policy at privacy.google.com. We do not use advertising cookies or allow third-party advertising networks on the StoreWoods platform.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3">Contact</h2>
              <p className="text-slate-600 text-sm">For cookie-related queries: <a href="mailto:privacy@storewoods.io" className="text-brand-primary hover:underline">privacy@storewoods.io</a></p>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
