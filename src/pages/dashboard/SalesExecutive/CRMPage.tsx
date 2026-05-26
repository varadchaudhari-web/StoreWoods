import { useState } from "react";
import { motion } from "framer-motion";
import { RiUserLine, RiAddLine, RiCheckLine, RiPhoneLine, RiMailLine, RiMapPinLine, RiStarLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import Modal from "@/components/features/Modal";
import DataTable from "@/components/features/DataTable";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { toast } from "sonner";

const LOYALTY_TIERS = [
  { name: "Bronze", min: 0, max: 999, color: "bg-orange-100 text-orange-700" },
  { name: "Silver", min: 1000, max: 4999, color: "bg-slate-100 text-slate-700" },
  { name: "Gold", min: 5000, max: 9999, color: "bg-amber-100 text-amber-700" },
  { name: "Platinum", min: 10000, max: Infinity, color: "bg-purple-100 text-purple-700" },
];

function getLoyaltyTier(points: number) {
  return LOYALTY_TIERS.find(t => points >= t.min && points <= t.max) || LOYALTY_TIERS[0];
}

export default function CRMPage() {
  const { customers, addCustomer, updateCustomer, salesOrders } = useAppStore();
  const [modal, setModal] = useState(false);
  const [viewModal, setViewModal] = useState<{ open: boolean; customerId?: string }>({ open: false });
  const [form, setForm] = useState({ name: "", email: "", mobile: "", city: "", state: "", address: "", customerType: "retail" as const, gstin: "", creditLimit: "50000" });

  const activeCustomers = customers.filter(c => c.isActive).length;
  const totalLoyaltyPts = customers.reduce((s, c) => s + c.loyaltyPoints, 0);
  const totalOutstanding = customers.reduce((s, c) => s + c.outstandingBalance, 0);
  const selectedCustomer = customers.find(c => c.id === viewModal.customerId);
  const customerOrders = selectedCustomer ? salesOrders.filter(o => o.customerId === selectedCustomer.id) : [];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addCustomer({ name: form.name, email: form.email, mobile: form.mobile, city: form.city, state: form.state, address: form.address, customerType: form.customerType as any, gstin: form.gstin, creditLimit: Number(form.creditLimit), totalOrders: 0, totalSpend: 0, outstandingBalance: 0, loyaltyPoints: 0, isActive: true });
    toast.success(`${form.name} added to CRM`);
    setModal(false);
  };

  return (
    <DashboardLayout>
      <PageHeader title="CRM — Customer Database" subtitle="360-degree customer profiles, loyalty tracking, and purchase history."
        actions={<button onClick={() => setModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Add Customer</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Customers" value={customers.length} subtitle="In CRM database" icon={<RiUserLine />} color="green" />
        <StatsCard title="Active" value={activeCustomers} subtitle="Buying in last 90 days" icon={<RiCheckLine />} color="blue" />
        <StatsCard title="Loyalty Points" value={totalLoyaltyPts.toLocaleString()} subtitle="Total points issued" icon={<RiStarLine />} color="amber" />
        <StatsCard title="Outstanding" value={formatCurrency(totalOutstanding)} subtitle="Unpaid balances" icon={<RiMailLine />} color="red" />
      </div>

      {/* Loyalty Tier Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {LOYALTY_TIERS.map(tier => {
          const count = customers.filter(c => c.loyaltyPoints >= tier.min && c.loyaltyPoints <= tier.max).length;
          return (
            <div key={tier.name} className={`p-4 rounded-xl border ${tier.color.replace("text", "border").split(" ")[0]} ${tier.color.split(" ")[0]}`}>
              <div className="flex items-center gap-2 mb-2">
                <RiStarLine className={tier.color.split(" ")[1]} size={16} />
                <span className={`font-bold text-sm ${tier.color.split(" ")[1]}`}>{tier.name}</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-800">{count}</div>
              <div className="text-xs text-slate-400">{tier.min.toLocaleString()}+ points</div>
            </div>
          );
        })}
      </div>

      {/* Customer Table */}
      <div className="premium-card p-6">
        <h3 className="font-bold text-slate-800 mb-5">Customer Database</h3>
        <DataTable data={customers} searchKey="name" searchPlaceholder="Search customers..."
          onRowClick={row => setViewModal({ open: true, customerId: row.id as string })}
          columns={[
            { key: "name", header: "Customer", sortable: true, render: r => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{(r.name as string).charAt(0)}</div>
                <span className="font-semibold text-slate-800">{r.name}</span>
              </div>
            )},
            { key: "customerType", header: "Type", render: r => <span className="badge-blue capitalize">{r.customerType}</span> },
            { key: "city", header: "City" },
            { key: "totalOrders", header: "Orders", sortable: true },
            { key: "totalSpend", header: "Total Spend", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.totalSpend as number)}</span> },
            { key: "outstandingBalance", header: "Outstanding", render: r => <span className={`font-semibold ${(r.outstandingBalance as number) > 0 ? "text-red-600" : "text-slate-500"}`}>{formatCurrency(r.outstandingBalance as number)}</span> },
            { key: "loyaltyPoints", header: "Loyalty", render: r => {
              const tier = getLoyaltyTier(r.loyaltyPoints as number);
              return <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${tier.color}`}>{(r.loyaltyPoints as number).toLocaleString()} pts</span>;
            }},
            { key: "isActive", header: "Status", render: r => <span className={r.isActive ? "badge-green" : "badge-red"}>{r.isActive ? "Active" : "Inactive"}</span> },
          ]} />
      </div>

      {/* View Customer Modal */}
      {selectedCustomer && (
        <Modal isOpen={viewModal.open} onClose={() => setViewModal({ open: false })} title={selectedCustomer.name} subtitle={`${selectedCustomer.city}, ${selectedCustomer.state}`} size="xl">
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {[["Type", selectedCustomer.customerType], ["Email", selectedCustomer.email], ["Mobile", selectedCustomer.mobile], ["GSTIN", selectedCustomer.gstin || "—"], ["Credit Limit", formatCurrency(selectedCustomer.creditLimit)], ["Outstanding", formatCurrency(selectedCustomer.outstandingBalance)], ["Total Orders", selectedCustomer.totalOrders], ["Total Spend", formatCurrency(selectedCustomer.totalSpend)]].map(([k, v]) => (
                <div key={k as string} className="p-3 bg-gray-50 rounded-xl"><div className="text-xs text-slate-400">{k}</div><div className="font-semibold text-slate-800 capitalize">{v}</div></div>
              ))}
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-600 font-semibold">Loyalty Points</div>
                <div className="text-2xl font-extrabold text-amber-700">{selectedCustomer.loyaltyPoints.toLocaleString()}</div>
              </div>
              <span className={`text-sm font-bold px-3 py-1.5 rounded-full ${getLoyaltyTier(selectedCustomer.loyaltyPoints).color}`}>{getLoyaltyTier(selectedCustomer.loyaltyPoints).name} Member</span>
            </div>
            {customerOrders.length > 0 && (
              <div>
                <h4 className="font-semibold text-slate-700 mb-3">Purchase History ({customerOrders.length} orders)</h4>
                <div className="space-y-2">
                  {customerOrders.slice(-5).reverse().map(order => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-sm">
                      <div><div className="font-semibold text-slate-800">{order.orderNumber}</div><div className="text-slate-400 text-xs">{formatDate(order.createdAt)}</div></div>
                      <div className="text-right"><div className="font-bold text-brand-primary">{formatCurrency(order.total)}</div><div className={`text-xs ${order.paymentStatus === "paid" ? "text-brand-primary" : "text-amber-600"}`}>{order.paymentStatus}</div></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Add Customer Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Add New Customer" size="lg">
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Customer Name *</label><input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Type</label>
              <select value={form.customerType} onChange={e => setForm({...form, customerType: e.target.value as any})} className="input-field">
                <option value="retail">Retail</option><option value="wholesale">Wholesale</option><option value="distributor">Distributor</option></select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Email *</label><input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile *</label><input required value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">City</label><input value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">GSTIN</label><input value={form.gstin} onChange={e => setForm({...form, gstin: e.target.value})} className="input-field" placeholder="15-digit GSTIN" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Credit Limit (₹)</label><input type="number" value={form.creditLimit} onChange={e => setForm({...form, creditLimit: e.target.value})} className="input-field" /></div>
          </div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Add Customer</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
