import { motion } from "framer-motion";
import { RiShieldLine } from "react-icons/ri";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    content: [
      "Account information: name, email address, phone number, company details, and role.",
      "Business data: products, inventory records, purchase orders, sales transactions, customer and supplier profiles entered into the platform.",
      "Usage data: features accessed, workflows executed, session duration, and error logs — used for platform improvement.",
      "Device and technical data: IP address, browser type, operating system, and access timestamps for security monitoring.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "Providing, maintaining, and improving the StoreWoods platform and its features.",
      "Sending transactional communications (invoices, order confirmations, GRN receipts).",
      "Sending product updates, feature announcements, and security alerts.",
      "Analyzing aggregate usage trends to prioritize product development.",
      "Complying with Indian legal requirements including GST, IT Act, and data retention laws.",
    ],
  },
  {
    title: "3. Data Storage & Security",
    content: [
      "All data is stored on ISO 27001-certified infrastructure in India (AWS Mumbai Region).",
      "Data is encrypted at rest (AES-256) and in transit (TLS 1.3).",
      "We conduct regular security audits, penetration testing, and vulnerability assessments.",
      "Access to customer data is limited to authorized personnel with need-based access controls.",
      "We maintain a 99.9% SLA uptime with automated failover and daily backups.",
    ],
  },
  {
    title: "4. Data Sharing",
    content: [
      "We do not sell, rent, or trade your personal or business data to third parties.",
      "Data may be shared with service providers (cloud hosting, payment processors) under strict data processing agreements.",
      "We may share data if required by Indian law, court order, or regulatory authority.",
      "In the event of a merger or acquisition, customers will be notified before any data transfer.",
    ],
  },
  {
    title: "5. Your Rights",
    content: [
      "Access: Request a copy of all personal data we hold about you.",
      "Correction: Request correction of inaccurate or incomplete data.",
      "Deletion: Request deletion of your data, subject to legal retention requirements.",
      "Portability: Export your business data in CSV or JSON format at any time.",
      "Objection: Opt out of marketing communications at any time via account settings.",
    ],
  },
  {
    title: "6. Cookies",
    content: [
      "We use strictly necessary cookies for authentication and session management.",
      "Analytics cookies (Google Analytics) to understand platform usage — these can be disabled.",
      "Preference cookies to remember your dashboard settings and language preferences.",
      "No third-party advertising cookies are used on the StoreWoods platform.",
    ],
  },
  {
    title: "7. Data Retention",
    content: [
      "Account data is retained for the duration of your subscription plus 90 days post-termination.",
      "Transaction records (invoices, orders, GRNs) are retained for 7 years per Indian tax law requirements.",
      "Audit logs are retained for 3 years.",
      "Support tickets and communications are retained for 2 years.",
    ],
  },
  {
    title: "8. Contact & Complaints",
    content: [
      "Data Protection Officer: dpo@storewoods.io",
      "Privacy queries: privacy@storewoods.io",
      "Response time: We respond to all data requests within 30 days.",
      "If you are unsatisfied with our response, you may lodge a complaint with the Ministry of Electronics & IT (MeitY), India.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiShieldLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Last updated: May 1, 2026</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Privacy Policy</h1>
            <p className="text-white/70 text-lg">StoreWoods Technologies Pvt. Ltd. is committed to protecting your privacy and handling your data with integrity.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="premium-card p-6 mb-8 bg-forest-50 border-forest-200">
            <p className="text-slate-700 text-sm leading-relaxed">
              This Privacy Policy describes how StoreWoods Technologies Pvt. Ltd. ("StoreWoods", "we", "our", "us") collects, uses, stores, and protects information provided by users of our platform. By using StoreWoods, you agree to the terms described in this policy.
            </p>
          </div>
          <div className="space-y-8">
            {SECTIONS.map((section, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <h2 className="text-lg font-bold text-slate-800 mb-4">{section.title}</h2>
                <ul className="space-y-2">
                  {section.content.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-slate-600 text-sm">
                      <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
