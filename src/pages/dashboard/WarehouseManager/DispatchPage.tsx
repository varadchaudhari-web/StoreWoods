import { useState } from "react";
import { motion } from "framer-motion";
import { RiTruckLine, RiCheckLine, RiTimeLine, RiAddLine, RiSendPlaneLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import Modal from "@/components/features/Modal";
import DataTable from "@/components/features/DataTable";
import { useAppStore } from "@/stores/appStore";
import { formatDate, getStatusColor } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_DISPATCHES = [
  { id: "d_001", dispatchNo: "DISP2605001", orderRef: "SO2605001", customer: "Global Tech Solutions", destination: "Delhi - Connaught Place", carrier: "BlueDart", trackingNo: "BLDRT1234567", items: 3, weight: "12.5 kg", status: "dispatched", dispatchedAt: "2026-05-22T10:30:00" },
  { id: "d_002", dispatchNo: "DISP2605002", orderRef: "SO2605002", customer: "Fashion Forward Pvt Ltd", destination: "Pune - Baner", carrier: "FedEx", trackingNo: "FEDEX9876543", items: 2, weight: "8.2 kg", status: "in_transit", dispatchedAt: "2026-05-24T14:00:00" },
  { id: "d_003", dispatchNo: "DISP2605003", orderRef: "SO2605003", customer: "Sunshine Enterprises", destination: "Hyderabad - Madhapur", carrier: "DTDC", trackingNo: "DTDC7654321", items: 8, weight: "22.0 kg", status: "packed", dispatchedAt: "2026-05-26T08:00:00" },
];

export default function DispatchPage() {
  const { salesOrders, warehouses } = useAppStore();
  const [dispatches, setDispatches] = useState(MOCK_DISPATCHES);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ orderRef: "", carrier: "", destination: "", weight: "" });

  const pending = dispatches.filter(d => d.status === "packed").length;
  const dispatched = dispatches.filter(d => d.status === "dispatched" || d.status === "in_transit").length;

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const newDispatch = {
      id: `d_${Date.now()}`, dispatchNo: `DISP${Date.now().toString().slice(-8)}`,
      orderRef: form.orderRef, customer: "Customer", destination: form.destination,
      carrier: form.carrier, trackingNo: `TRK${Date.now().toString().slice(-8)}`,
      items: 1, weight: `${form.weight} kg`, status: "packed", dispatchedAt: new Date().toISOString(),
    };
    setDispatches(prev => [...prev, newDispatch]);
    toast.success(`Dispatch ${newDispatch.dispatchNo} created`);
    setModal(false);
    setForm({ orderRef: "", carrier: "", destination: "", weight: "" });
  };

  const markDispatched = (id: string, dispatchNo: string) => {
    setDispatches(prev => prev.map(d => d.id === id ? { ...d, status: "dispatched" } : d));
    toast.success(`${dispatchNo} marked as dispatched`);
  };

  return (
    <DashboardLayout>
      <PageHeader title="Dispatch Management" subtitle="Manage outgoing shipments and track deliveries."
        actions={<button onClick={() => setModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />New Dispatch</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Dispatches" value={dispatches.length} subtitle="All outbound" icon={<RiTruckLine />} color="green" />
        <StatsCard title="Packed / Ready" value={pending} subtitle="Awaiting dispatch" icon={<RiTimeLine />} color="amber" />
        <StatsCard title="Dispatched" value={dispatched} subtitle="In transit / sent" icon={<RiSendPlaneLine />} color="blue" />
        <StatsCard title="Delivered" value={dispatches.filter(d => d.status === "delivered").length} subtitle="Completed" icon={<RiCheckLine />} color="purple" />
      </div>

      {/* Ready to Dispatch */}
      {dispatches.filter(d => d.status === "packed").length > 0 && (
        <div className="premium-card p-6 mb-8 border-l-4 border-amber-400">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <RiTimeLine className="text-amber-500" size={18} />Packed & Ready to Dispatch
          </h3>
          <div className="space-y-3">
            {dispatches.filter(d => d.status === "packed").map(d => (
              <div key={d.id} className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <div>
                  <div className="font-bold text-slate-800">{d.dispatchNo}</div>
                  <div className="text-slate-500 text-sm">{d.customer} — {d.destination}</div>
                  <div className="text-xs text-slate-400 mt-1">{d.items} items • {d.weight}</div>
                </div>
                <button onClick={() => markDispatched(d.id, d.dispatchNo)} className="btn-primary text-sm">
                  <RiTruckLine size={14} />Mark Dispatched
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Dispatches */}
      <div className="premium-card p-6">
        <h3 className="font-bold text-slate-800 mb-5">All Dispatches</h3>
        <DataTable data={dispatches} searchKey="customer" searchPlaceholder="Search dispatches..."
          columns={[
            { key: "dispatchNo", header: "Dispatch #", sortable: true },
            { key: "orderRef", header: "Order Ref" },
            { key: "customer", header: "Customer" },
            { key: "carrier", header: "Carrier" },
            { key: "trackingNo", header: "Tracking", render: r => <span className="font-mono text-sm text-brand-primary">{r.trackingNo}</span> },
            { key: "weight", header: "Weight" },
            { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{(r.status as string).replace("_", " ")}</span> },
            { key: "dispatchedAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.dispatchedAt as string)}</span> },
          ]} />
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="Create Dispatch">
        <form onSubmit={handleDispatch} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Order Reference *</label><input required value={form.orderRef} onChange={e => setForm({...form, orderRef: e.target.value})} className="input-field" placeholder="SO number" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Carrier *</label><input required value={form.carrier} onChange={e => setForm({...form, carrier: e.target.value})} className="input-field" placeholder="BlueDart / FedEx / DTDC" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Destination *</label><input required value={form.destination} onChange={e => setForm({...form, destination: e.target.value})} className="input-field" placeholder="City — Area" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Weight (kg)</label><input type="number" value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} className="input-field" /></div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Create Dispatch</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
