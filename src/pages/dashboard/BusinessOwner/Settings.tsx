import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiSettingsLine, RiBuilding2Line, RiFileTextLine, RiTimeLine,
  RiSaveLine, RiCheckLine, RiPaletteLine, RiShieldLine,
} from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import { toast } from "sonner";

const TABS = [
  { id: "company", label: "Company Info", icon: RiBuilding2Line },
  { id: "gst", label: "GST & Tax", icon: RiFileTextLine },
  { id: "invoice", label: "Invoice Prefs", icon: RiFileTextLine },
  { id: "hours", label: "Business Hours", icon: RiTimeLine },
  { id: "branding", label: "Branding", icon: RiPaletteLine },
  { id: "security", label: "Security", icon: RiShieldLine },
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function BusinessSettings() {
  const [activeTab, setActiveTab] = useState("company");
  const [saved, setSaved] = useState(false);

  const [company, setCompany] = useState({
    name: "StoreWoods Retail Pvt. Ltd.",
    legalName: "StoreWoods Technologies Pvt. Ltd.",
    gstin: "27AABCS1429B1ZB",
    pan: "AABCS1429B",
    cin: "U74999MH2023PTC001234",
    address: "Building 7, Andheri East",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400069",
    phone: "+91 98765 43210",
    email: "info@storewoods.com",
    website: "www.storewoods.com",
    industry: "Retail & Distribution",
  });

  const [gst, setGst] = useState({
    gstin: "27AABCS1429B1ZB",
    gstScheme: "Regular",
    defaultGstRate: "18",
    hsnCode: "99849999",
    compositionScheme: false,
    reverseCharge: false,
    lutNumber: "AD270324012345F",
    filingFrequency: "Monthly",
    autoGstCalculation: true,
  });

  const [invoice, setInvoice] = useState({
    prefix: "INV",
    startNumber: "1001",
    dueDays: "30",
    paymentTerms: "Net 30",
    showBankDetails: true,
    showSignature: true,
    showQrCode: false,
    currency: "INR",
    currencySymbol: "Rs.",
    termsConditions: "Goods once sold will not be taken back. All disputes subject to Mumbai jurisdiction.",
    footer: "Thank you for your business!",
    logo: "",
  });

  const [hours, setHours] = useState(
    DAYS.map(d => ({ day: d, open: d !== "Sunday", from: "09:00", to: "18:00" }))
  );

  const [branding, setBranding] = useState({
    primaryColor: "#166534",
    secondaryColor: "#1E293B",
    accentColor: "#F59E0B",
    fontFamily: "Inter",
    tagline: "Your Intelligent Retail Partner",
    emailBanner: "",
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: "60",
    ipWhitelist: "",
    loginNotifications: true,
    failedLoginLock: "5",
    passwordExpiry: "90",
  });

  const handleSave = () => {
    setSaved(true);
    toast.success("Settings saved successfully");
    setTimeout(() => setSaved(false), 3000);
  };

  const renderTab = () => {
    if (activeTab === "company") {
      return (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { label: "Display Name", key: "name", placeholder: "StoreWoods Retail" },
              { label: "Legal Name", key: "legalName", placeholder: "StoreWoods Technologies Pvt. Ltd." },
              { label: "Industry", key: "industry", placeholder: "Retail & Distribution" },
              { label: "Website", key: "website", placeholder: "www.example.com" },
              { label: "Phone", key: "phone", placeholder: "+91 98765 43210" },
              { label: "Email", key: "email", placeholder: "info@company.com" },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">{field.label}</label>
                <input
                  value={company[field.key as keyof typeof company] as string}
                  onChange={e => setCompany({ ...company, [field.key]: e.target.value })}
                  className="input-field"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-5">
            <h4 className="font-semibold text-slate-700 mb-4">Registered Address</h4>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                { label: "Street Address", key: "address" },
                { label: "City", key: "city" },
                { label: "State", key: "state" },
                { label: "PIN Code", key: "pincode" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">{f.label}</label>
                  <input
                    value={company[f.key as keyof typeof company] as string}
                    onChange={e => setCompany({ ...company, [f.key]: e.target.value })}
                    className="input-field"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100 pt-5">
            <h4 className="font-semibold text-slate-700 mb-4">Registration Details</h4>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { label: "GSTIN", key: "gstin" },
                { label: "PAN Number", key: "pan" },
                { label: "CIN Number", key: "cin" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">{f.label}</label>
                  <input
                    value={company[f.key as keyof typeof company] as string}
                    onChange={e => setCompany({ ...company, [f.key]: e.target.value })}
                    className="input-field font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "gst") {
      return (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">GSTIN</label>
              <input value={gst.gstin} onChange={e => setGst({ ...gst, gstin: e.target.value })} className="input-field font-mono" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">GST Scheme</label>
              <select value={gst.gstScheme} onChange={e => setGst({ ...gst, gstScheme: e.target.value })} className="input-field">
                <option>Regular</option><option>Composition</option><option>Export</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Default GST Rate (%)</label>
              <select value={gst.defaultGstRate} onChange={e => setGst({ ...gst, defaultGstRate: e.target.value })} className="input-field">
                {["0", "5", "12", "18", "28"].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Default HSN Code</label>
              <input value={gst.hsnCode} onChange={e => setGst({ ...gst, hsnCode: e.target.value })} className="input-field font-mono" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">LUT/Bond Number</label>
              <input value={gst.lutNumber} onChange={e => setGst({ ...gst, lutNumber: e.target.value })} className="input-field font-mono" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Filing Frequency</label>
              <select value={gst.filingFrequency} onChange={e => setGst({ ...gst, filingFrequency: e.target.value })} className="input-field">
                <option>Monthly</option><option>Quarterly</option>
              </select>
            </div>
          </div>
          <div className="space-y-3 pt-3 border-t border-gray-100">
            {[
              { label: "Composition Scheme", key: "compositionScheme" },
              { label: "Reverse Charge Applicable", key: "reverseCharge" },
              { label: "Auto GST Calculation on Invoices", key: "autoGstCalculation" },
            ].map(f => (
              <div key={f.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-semibold text-slate-700 text-sm">{f.label}</div>
                </div>
                <button
                  onClick={() => setGst({ ...gst, [f.key]: !gst[f.key as keyof typeof gst] })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${gst[f.key as keyof typeof gst] ? "bg-brand-primary" : "bg-gray-300"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${gst[f.key as keyof typeof gst] ? "translate-x-7" : "translate-x-1"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === "invoice") {
      return (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Invoice Prefix</label>
              <input value={invoice.prefix} onChange={e => setInvoice({ ...invoice, prefix: e.target.value })} className="input-field" placeholder="INV" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Starting Number</label>
              <input value={invoice.startNumber} onChange={e => setInvoice({ ...invoice, startNumber: e.target.value })} className="input-field" placeholder="1001" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Payment Due (Days)</label>
              <input type="number" value={invoice.dueDays} onChange={e => setInvoice({ ...invoice, dueDays: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Payment Terms</label>
              <select value={invoice.paymentTerms} onChange={e => setInvoice({ ...invoice, paymentTerms: e.target.value })} className="input-field">
                {["Net 15", "Net 30", "Net 45", "Net 60", "Due on receipt"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Currency</label>
              <select value={invoice.currency} onChange={e => setInvoice({ ...invoice, currency: e.target.value })} className="input-field">
                <option value="INR">INR — Indian Rupee</option>
                <option value="USD">USD — US Dollar</option>
                <option value="EUR">EUR — Euro</option>
              </select>
            </div>
          </div>
          <div className="space-y-3 pt-3 border-t border-gray-100">
            {[
              { label: "Show Bank Details on Invoice", key: "showBankDetails" },
              { label: "Show Signature Field", key: "showSignature" },
              { label: "Show QR Code for Payment", key: "showQrCode" },
            ].map(f => (
              <div key={f.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="font-semibold text-slate-700 text-sm">{f.label}</span>
                <button
                  onClick={() => setInvoice({ ...invoice, [f.key]: !invoice[f.key as keyof typeof invoice] })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${invoice[f.key as keyof typeof invoice] ? "bg-brand-primary" : "bg-gray-300"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${invoice[f.key as keyof typeof invoice] ? "translate-x-7" : "translate-x-1"}`} />
                </button>
              </div>
            ))}
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Terms & Conditions</label>
            <textarea rows={3} value={invoice.termsConditions} onChange={e => setInvoice({ ...invoice, termsConditions: e.target.value })} className="input-field resize-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Invoice Footer Note</label>
            <input value={invoice.footer} onChange={e => setInvoice({ ...invoice, footer: e.target.value })} className="input-field" />
          </div>
        </div>
      );
    }

    if (activeTab === "hours") {
      return (
        <div className="space-y-4">
          {hours.map((h, i) => (
            <div key={h.day} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-28 font-semibold text-slate-700 text-sm flex-shrink-0">{h.day}</div>
              <button
                onClick={() => { const u = [...hours]; u[i] = { ...u[i], open: !u[i].open }; setHours(u); }}
                className={`relative w-12 h-6 rounded-full flex-shrink-0 transition-colors ${h.open ? "bg-brand-primary" : "bg-gray-300"}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${h.open ? "translate-x-7" : "translate-x-1"}`} />
              </button>
              <span className={`text-xs font-medium flex-shrink-0 w-14 ${h.open ? "text-brand-primary" : "text-slate-400"}`}>{h.open ? "Open" : "Closed"}</span>
              {h.open && (
                <div className="flex items-center gap-3 flex-1">
                  <input type="time" value={h.from} onChange={e => { const u = [...hours]; u[i] = { ...u[i], from: e.target.value }; setHours(u); }} className="input-field text-sm py-2 flex-1" />
                  <span className="text-slate-400 text-sm">to</span>
                  <input type="time" value={h.to} onChange={e => { const u = [...hours]; u[i] = { ...u[i], to: e.target.value }; setHours(u); }} className="input-field text-sm py-2 flex-1" />
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === "branding") {
      return (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Brand Tagline</label>
              <input value={branding.tagline} onChange={e => setBranding({ ...branding, tagline: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Font Family</label>
              <select value={branding.fontFamily} onChange={e => setBranding({ ...branding, fontFamily: e.target.value })} className="input-field">
                {["Inter", "Roboto", "Poppins", "Lato", "Montserrat"].map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { label: "Primary Color", key: "primaryColor" },
              { label: "Secondary Color", key: "secondaryColor" },
              { label: "Accent Color", key: "accentColor" },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">{f.label}</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={branding[f.key as keyof typeof branding] as string} onChange={e => setBranding({ ...branding, [f.key]: e.target.value })} className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
                  <input value={branding[f.key as keyof typeof branding] as string} onChange={e => setBranding({ ...branding, [f.key]: e.target.value })} className="input-field flex-1 font-mono uppercase text-sm" />
                </div>
              </div>
            ))}
          </div>
          <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
            <div className="text-sm font-semibold text-slate-700 mb-3">Brand Preview</div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: branding.primaryColor }}>
                <span className="text-white font-bold text-sm">SW</span>
              </div>
              <div>
                <div className="font-bold text-slate-800" style={{ fontFamily: branding.fontFamily }}>StoreWoods</div>
                <div className="text-slate-400 text-xs" style={{ color: branding.accentColor }}>{branding.tagline}</div>
              </div>
              <button className="ml-auto px-4 py-2 rounded-lg text-white text-sm font-semibold" style={{ background: branding.primaryColor }}>Action</button>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "security") {
      return (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Session Timeout (minutes)</label>
              <select value={security.sessionTimeout} onChange={e => setSecurity({ ...security, sessionTimeout: e.target.value })} className="input-field">
                {["15", "30", "60", "120", "240"].map(v => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Failed Login Lock (attempts)</label>
              <select value={security.failedLoginLock} onChange={e => setSecurity({ ...security, failedLoginLock: e.target.value })} className="input-field">
                {["3", "5", "10"].map(v => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password Expiry (days)</label>
              <select value={security.passwordExpiry} onChange={e => setSecurity({ ...security, passwordExpiry: e.target.value })} className="input-field">
                {["30", "60", "90", "180", "Never"].map(v => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">IP Whitelist (comma separated)</label>
              <input value={security.ipWhitelist} onChange={e => setSecurity({ ...security, ipWhitelist: e.target.value })} className="input-field" placeholder="192.168.1.0/24, 10.0.0.1" />
            </div>
          </div>
          <div className="space-y-3 pt-3 border-t border-gray-100">
            {[
              { label: "Two-Factor Authentication (2FA)", key: "twoFactor" },
              { label: "Login Notifications via Email", key: "loginNotifications" },
            ].map(f => (
              <div key={f.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-semibold text-slate-700 text-sm">{f.label}</div>
                </div>
                <button
                  onClick={() => setSecurity({ ...security, [f.key]: !security[f.key as keyof typeof security] })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${security[f.key as keyof typeof security] ? "bg-brand-primary" : "bg-gray-300"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${security[f.key as keyof typeof security] ? "translate-x-7" : "translate-x-1"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Business Settings"
        subtitle="Configure company details, GST, invoice preferences, and platform security."
        actions={
          <button onClick={handleSave} className={`btn-primary text-sm flex items-center gap-2 ${saved ? "bg-green-600 hover:bg-green-700" : ""}`}>
            {saved ? <><RiCheckLine size={16} />Saved!</> : <><RiSaveLine size={16} />Save Changes</>}
          </button>
        }
      />

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Tab Sidebar */}
        <div className="lg:w-56 flex-shrink-0">
          <div className="premium-card p-2">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                  activeTab === tab.id
                    ? "bg-brand-primary text-white"
                    : "text-slate-600 hover:bg-forest-50 hover:text-brand-primary"
                }`}
              >
                <tab.icon size={16} className="flex-shrink-0" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 premium-card p-6 min-w-0"
        >
          <h3 className="font-bold text-slate-800 mb-6 text-lg flex items-center gap-2">
            {TABS.find(t => t.id === activeTab) && (() => {
              const Tab = TABS.find(t => t.id === activeTab)!;
              return <><Tab.icon className="text-brand-primary" size={20} />{Tab.label}</>;
            })()}
          </h3>
          {renderTab()}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
