import { motion } from "framer-motion";
import { RiFileTextLine } from "react-icons/ri";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    content: "By accessing or using the StoreWoods platform, you agree to be bound by these Terms of Service. If you are entering into these Terms on behalf of a company or other legal entity, you represent that you have the authority to bind that entity. If you do not accept these Terms, you must not use the platform.",
  },
  {
    title: "2. Description of Service",
    content: "StoreWoods provides a cloud-based enterprise management platform for inventory, warehouse operations, procurement, GST billing, CRM, logistics, and financial reporting. The platform is available via subscription plans. Feature availability may vary by plan.",
  },
  {
    title: "3. Account Registration & Security",
    content: "You must provide accurate and complete information during registration. You are responsible for maintaining the confidentiality of your login credentials and for all activities under your account. You must immediately notify StoreWoods of any unauthorized access or security breach at security@storewoods.io.",
  },
  {
    title: "4. Subscription & Billing",
    content: "Subscriptions are billed monthly or annually as selected at signup. All prices are in Indian Rupees (INR) and exclusive of applicable GST. Subscription fees are non-refundable except as required by law. StoreWoods reserves the right to change pricing with 30 days written notice.",
  },
  {
    title: "5. Acceptable Use",
    content: "You may not use the platform to: (a) violate any law or regulation; (b) transmit malicious code or attempt to breach security; (c) scrape or extract data without written consent; (d) resell or sublicense platform access; (e) impersonate any person or entity; (f) store illegal content.",
  },
  {
    title: "6. Intellectual Property",
    content: "StoreWoods and its licensors retain all intellectual property rights in the platform, including software, algorithms, UI/UX, documentation, and brand assets. You retain ownership of all business data you enter into the platform. You grant StoreWoods a limited license to process your data to provide the service.",
  },
  {
    title: "7. Data Ownership & Export",
    content: "You own all business data entered into StoreWoods. You may export your data at any time via the platform's export tools. Upon subscription termination, data is available for export for 90 days, after which it is permanently deleted per our Data Retention Policy.",
  },
  {
    title: "8. Service Availability & SLA",
    content: "StoreWoods targets 99.9% monthly uptime availability for paid subscriptions. Scheduled maintenance windows are communicated 48 hours in advance. Downtime exceeding SLA thresholds may qualify for service credits as outlined in your subscription agreement.",
  },
  {
    title: "9. Limitation of Liability",
    content: "To the maximum extent permitted by applicable law, StoreWoods shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of the platform. StoreWoods' total liability for any claim shall not exceed the subscription fees paid in the 12 months preceding the claim.",
  },
  {
    title: "10. Termination",
    content: "Either party may terminate this agreement with 30 days written notice. StoreWoods may terminate immediately for material breach, non-payment, or violation of acceptable use policies. Upon termination, your access is revoked and data deletion procedures begin after the 90-day data export window.",
  },
  {
    title: "11. Governing Law & Disputes",
    content: "These Terms are governed by the laws of India. Any dispute arising from these Terms shall be resolved through binding arbitration under the Arbitration and Conciliation Act, 1996 in Bangalore, Karnataka. You waive the right to a jury trial or class action.",
  },
  {
    title: "12. Changes to Terms",
    content: "StoreWoods reserves the right to modify these Terms at any time. Continued use of the platform after the effective date of revised Terms constitutes acceptance. Material changes will be notified via email 14 days in advance.",
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiFileTextLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">Last updated: May 1, 2026</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Terms of Service</h1>
            <p className="text-white/70 text-lg">Please read these terms carefully before using the StoreWoods platform.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="premium-card p-6 mb-8 bg-amber-50 border-amber-200">
            <p className="text-slate-700 text-sm leading-relaxed">
              <strong>Important:</strong> These Terms of Service constitute a legally binding agreement between you ("User") and StoreWoods Technologies Pvt. Ltd. ("Company", "StoreWoods"), incorporated under the Companies Act 2013, CIN: U72900KA2022PTC161234, with registered office at Building 7, Whitefield, Bangalore 560066.
            </p>
          </div>
          <div className="space-y-8">
            {SECTIONS.map((section, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                <h2 className="text-lg font-bold text-slate-800 mb-3">{section.title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 premium-card p-6 bg-gray-50">
            <h3 className="font-semibold text-slate-700 mb-2">Questions about these Terms?</h3>
            <p className="text-slate-500 text-sm">Contact our legal team at <a href="mailto:legal@storewoods.io" className="text-brand-primary hover:underline">legal@storewoods.io</a></p>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
