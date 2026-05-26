import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { RiCheckLine } from "react-icons/ri";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", subject: "sales", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      <section className="pt-32 pb-20" style={{ background: "linear-gradient(135deg, #166534 0%, #1e293b 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">Get in Touch</h1>
            <p className="text-white/70 text-xl">Whether you're ready to start a trial or just have questions — our team is here.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-8">Contact Information</h2>
            <div className="space-y-6">
              {[
                { icon: FiMail, title: "Email Us", value: "hello@storewoods.com", sub: "Response within 4 hours" },
                { icon: FiPhone, title: "Call Us", value: "+91 98765 43210", sub: "Mon–Fri, 9am–7pm IST" },
                { icon: FiMapPin, title: "Head Office", value: "Building 7, Andheri East, Mumbai 400069", sub: "Maharashtra, India" },
              ].map((c) => (
                <div key={c.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <c.icon className="text-brand-primary" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">{c.title}</div>
                    <div className="text-slate-700 text-sm">{c.value}</div>
                    <div className="text-slate-400 text-xs">{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-forest-50 rounded-2xl border border-forest-200">
              <div className="text-brand-primary font-bold mb-2">Schedule a Demo</div>
              <p className="text-slate-600 text-sm mb-4">See StoreWoods in action with a personalized 30-minute demo tailored to your business.</p>
              <a href="mailto:demo@storewoods.com" className="btn-primary text-sm">
                Book a Demo
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="premium-card p-12 text-center">
                <div className="w-20 h-20 bg-forest-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <RiCheckLine className="text-brand-primary" size={36} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Message Sent!</h3>
                <p className="text-slate-500 mb-6">Thank you for reaching out. Our team will get back to you within 4 business hours.</p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary">Send Another Message</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="premium-card p-8 space-y-5">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Send a Message</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                    <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" placeholder="Ramesh Agarwal" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" placeholder="ramesh@company.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name</label>
                    <input value={form.company} onChange={e => setForm({...form, company: e.target.value})} className="input-field" placeholder="Agarwal Electronics" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                    <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="input-field" placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                  <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="input-field">
                    <option value="sales">Sales Inquiry</option>
                    <option value="demo">Request a Demo</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Message *</label>
                  <textarea required rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="input-field resize-none" placeholder="Tell us about your business and what you're looking for..." />
                </div>
                <button type="submit" className="btn-primary py-3 px-8">
                  <FiSend size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
