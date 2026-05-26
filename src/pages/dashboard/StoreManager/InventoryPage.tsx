import { motion } from "framer-motion";
import { RiAlertLine, RiBox3Line, RiExchangeLine, RiAddLine, RiSearchLine } from "react-icons/ri";
import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function StoreInventoryPage() {
  const navigate = useNavigate();
  const { inventory, products, adjustStock } = useAppStore();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [adjustModal, setAdjustModal] = useState<{ open: boolean; itemId: string; name: string }>({ open: false, itemId: "", name: "" });
  const [adjustForm, setAdjustForm] = useState({ amount: "", reason: "Physical count correction" });

  const lowStock = inventory.filter(i => i.quantity <= 15);
  const outOfStock = inventory.filter(i => i.quantity === 0);
  const healthy = inventory.filter(i => i.quantity > 30);

  const filtered = inventory.filter(item => {
    const matchSearch = item.productName.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || (filterStatus === "low" && item.quantity <= 15 && item.quantity > 0) || (filterStatus === "out" && item.quantity === 0) || (filterStatus === "healthy" && item.quantity > 30);
    return matchSearch && matchStatus;
  });

  const handleAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    adjustStock(adjustModal.itemId, Number(adjustForm.amount), adjustForm.reason);
    toast.success("Stock adjusted");
    setAdjustModal({ open: false, itemId: "", name: "" });
    setAdjustForm({ amount: "", reason: "Physical count correction" });
  };

  return (
    <DashboardLayout>
      <PageHeader title="Stock Management" subtitle="Real-time inventory levels, alerts, and adjustments."
        actions={<button onClick={() => navigate("/dashboard/store/transfers")} className="btn-primary text-sm"><RiExchangeLine size={16} />Create Transfer</button>}
        breadcrumb={[{ label: "Store", onClick: () => navigate("/dashboard/store") }, { label: "Stock Management" }]} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total SKUs" value={inventory.length} subtitle="Tracked items" icon={<RiBox3Line />} color="green" />
        <StatsCard title="Low Stock" value={lowStock.length} subtitle="Below 15 units" icon={<RiAlertLine />} color="amber" />
        <StatsCard title="Out of Stock" value={outOfStock.length} subtitle="Zero inventory" icon={<RiAlertLine />} color="red" />
        <StatsCard title="Healthy Stock" value={healthy.length} subtitle="30+ units" icon={<RiBox3Line />} color="blue" />
      </div>

      {/* Low Stock Alerts Banner */}
      {lowStock.length > 0 && (
        <div className="premium-card p-4 mb-6 bg-amber-50 border-2 border-amber-200">
          <div className="flex items-center gap-2 mb-3">
            <RiAlertLine className="text-amber-500" size={18} />
            <h3 className="font-bold text-amber-800">{lowStock.length} items need restocking</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowStock.slice(0, 8).map(item => (
              <div key={item.id} className="flex items-center gap-2 bg-amber-100 border border-amber-200 rounded-lg px-3 py-1.5 text-sm">
                <span className="text-amber-800 font-medium">{item.productName}</span>
                <span className="font-bold text-amber-600">{item.quantity} units</span>
                <button onClick={() => setAdjustModal({ open: true, itemId: item.id, name: item.productName })} className="text-brand-primary text-xs font-bold hover:underline ml-1">Adjust</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" placeholder="Search by product name or SKU..." />
        </div>
        <div className="flex gap-2">
          {[["all", "All"], ["healthy", "Healthy"], ["low", "Low Stock"], ["out", "Out of Stock"]].map(([val, label]) => (
            <button key={val} onClick={() => setFilterStatus(val)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${filterStatus === val ? "bg-brand-primary text-white" : "bg-white border border-gray-200 text-slate-600 hover:border-brand-primary"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Product", "SKU", "Warehouse", "Qty", "Available", "Reserved", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => {
                const status = item.quantity === 0 ? "out" : item.quantity <= 15 ? "low" : "healthy";
                return (
                  <motion.tr key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-800">{item.productName}</td>
                    <td className="py-3 px-4 font-mono text-slate-500 text-xs">{item.sku}</td>
                    <td className="py-3 px-4 text-slate-500">{item.warehouseName}</td>
                    <td className="py-3 px-4"><span className={`font-bold text-base ${status === "out" ? "text-red-600" : status === "low" ? "text-amber-600" : "text-brand-primary"}`}>{item.quantity}</span></td>
                    <td className="py-3 px-4 text-slate-600">{item.availableQuantity}</td>
                    <td className="py-3 px-4 text-slate-600">{item.reservedQuantity}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${status === "out" ? "bg-red-100 text-red-700" : status === "low" ? "bg-amber-100 text-amber-700" : "bg-forest-100 text-forest-700"}`}>
                        {status === "out" ? "Out of Stock" : status === "low" ? "Low Stock" : "Healthy"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button onClick={() => setAdjustModal({ open: true, itemId: item.id, name: item.productName })} className="text-brand-primary text-xs font-semibold hover:underline">Adjust</button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-12 text-slate-400">No items found</div>}
        </div>
      </div>

      <Modal isOpen={adjustModal.open} onClose={() => setAdjustModal({ open: false, itemId: "", name: "" })} title="Stock Adjustment" subtitle={adjustModal.name}>
        <form onSubmit={handleAdjust} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Adjustment Amount (+/-)</label>
            <input required type="number" value={adjustForm.amount} onChange={e => setAdjustForm({...adjustForm, amount: e.target.value})} className="input-field" placeholder="e.g. +10 or -5" />
            <p className="text-slate-400 text-xs mt-1">Negative value to reduce stock</p></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Reason</label>
            <select value={adjustForm.reason} onChange={e => setAdjustForm({...adjustForm, reason: e.target.value})} className="input-field">
              {["Physical count correction", "Damaged goods", "Theft/Loss", "Return to supplier", "Received goods"].map(r => <option key={r}>{r}</option>)}</select></div>
          <button type="submit" className="btn-primary w-full justify-center py-3">Apply Adjustment</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
