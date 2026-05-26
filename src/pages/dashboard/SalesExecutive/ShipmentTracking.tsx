import { useState } from "react";
import { motion } from "framer-motion";
import { RiMapPinLine, RiAddLine, RiCheckLine, RiSendPlane2Line } from "react-icons/ri";
import { FiPackage } from "react-icons/fi";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_SHIPMENTS_DATA = [
  { id: "sh_001", trackingNo: "DELHV2605001", carrier: "BlueDart", origin: "Mumbai Warehouse", destination: "Delhi - Connaught Place", status: "delivered", weight: "12.5 kg", customer: "Global Tech Solutions", estimatedDelivery: "2026-05-22", actualDelivery: "2026-05-22", cost: 1200 },
  { id: "sh_002", trackingNo: "FEDEX2605002", carrier: "FedEx India", origin: "Bangalore Hub", destination: "Pune - Baner", status: "in_transit", weight: "8.2 kg", customer: "Fashion Forward Pvt Ltd", estimatedDelivery: "2026-05-27", actualDelivery: null, cost: 950 },
  { id: "sh_003", trackingNo: "BLDRT2605003", carrier: "BlueDart", origin: "Mumbai Warehouse", destination: "Hyderabad - Madhapur", status: "in_transit", weight: "22.0 kg", customer: "Sunshine Enterprises", estimatedDelivery: "2026-05-28", actualDelivery: null, cost: 1850 },
  { id: "sh_004", trackingNo: "DTDC2605004", carrier: "DTDC", origin: "North Hub", destination: "Jaipur - Malviya Nagar", status: "pending", weight: "5.8 kg", customer: "Metro Supplies Co", estimatedDelivery: "2026-05-30", actualDelivery: null, cost: 680 },
];

const STATUS_MAP = {
  delivered: { icon: RiCheckLine, color: "text-brand-primary bg-forest-100" },
  in_transit: { icon: RiSendPlane2Line, color: "text-blue-600 bg-blue-100" },
  pending: { icon: RiMapPinLine, color: "text-amber-600 bg-amber-100" },
};

export default function ShipmentTrackingPage() {
  const [shipments, setShipments] = useState(MOCK_SHIPMENTS_DATA);
  const [modal, setModal] = useState(false);
  const [trackModal, setTrackModal] = useState<{ open: boolean; shipment?: typeof MOCK_SHIPMENTS_DATA[0] }>({ open: false });
  const [form, setForm] = useState({ carrier: "", destination: "", weight: "", customer: "", notes: "" });

  const inTransit = shipments.filter(s => s.status === "in_transit").length;
  const delivered = shipments.filter(s => s.status === "delivered").length;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newShipment = { id: `sh_${Date.now()}`, trackingNo: `TRK${Date.now().toString().slice(-8)}`, carrier: form.carrier, origin: "Mumbai Warehouse", destination: form.destination, status: "pending", weight: `${form.weight} kg`, customer: form.customer, estimatedDelivery: new Date(Date.now() + 5 * 86400000).toISOString().split("T")[0], actualDelivery: null, cost: Math.floor(Math.random() * 2000 + 500) };
    setShipments(prev => [...prev, newShipment]);
    toast.success(`Shipment ${newShipment.trackingNo} created`);
    setModal(false);
  };

  const TIMELINE_EVENTS = [
    { event: "Order Picked Up", time: "May 26, 10:30 AM", done: true },
    { event: "Arrived at Origin Hub", time: "May 26, 2:15 PM", done: true },
    { event: "Departed Origin Hub", time: "May 26, 6:00 PM", done: true },
    { event: "In Transit — Intermediate Hub", time: "May 27, 8:30 AM", done: false },
    { event: "Out for Delivery", time: "Estimated May 28", done: false },
    { event: "Delivered", time: "Estimated May 28", done: false },
  ];

  return (
    <DashboardLayout>
      <PageHeader title="Shipment Tracking" subtitle="Monitor all outbound shipments and logistics performance."
        actions={<button onClick={() => setModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />New Shipment</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Shipments", value: shipments.length, color: "green" as const },
          { label: "In Transit", value: inTransit, color: "blue" as const },
          { label: "Delivered", value: delivered, color: "green" as const },
          { label: "Pending", value: shipments.filter(s => s.status === "pending").length, color: "amber" as const },
        ].map(s => <StatsCard key={s.label} title={s.label} value={s.value} icon={<FiPackage />} color={s.color} />)}
      </div>

      {/* Shipment Cards */}
      <div className="grid lg:grid-cols-2 gap-4 mb-8">
        {shipments.map((s, i) => {
          const statusStyle = STATUS_MAP[s.status as keyof typeof STATUS_MAP] || STATUS_MAP.pending;
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="premium-card p-5 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setTrackModal({ open: true, shipment: s })}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="font-bold text-slate-800 font-mono text-sm">{s.trackingNo}</div>
                  <div className="text-slate-400 text-xs">{s.carrier}</div>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusStyle.color}`}>{s.status.replace("_", " ")}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                <div className="w-2 h-2 bg-brand-primary rounded-full flex-shrink-0" />
                <span className="truncate">{s.origin}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 mb-3">
                <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0" />
                <span className="truncate">{s.destination}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{s.customer}</span>
                <span>{s.weight}</span>
                <span>ETA: {s.estimatedDelivery}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Track Detail Modal */}
      {trackModal.shipment && (
        <Modal isOpen={trackModal.open} onClose={() => setTrackModal({ open: false })} title={`Shipment ${trackModal.shipment.trackingNo}`} subtitle={trackModal.shipment.carrier} size="lg">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[["Customer", trackModal.shipment.customer], ["Status", trackModal.shipment.status.replace("_", " ")], ["Weight", trackModal.shipment.weight], ["Cost", `₹${trackModal.shipment.cost}`], ["Origin", trackModal.shipment.origin], ["Destination", trackModal.shipment.destination]].map(([k, v]) => (
                <div key={k as string} className="p-3 bg-gray-50 rounded-xl"><div className="text-xs text-slate-400">{k}</div><div className="font-semibold text-slate-800 capitalize">{v}</div></div>
              ))}
            </div>
            <div>
              <h4 className="font-semibold text-slate-700 mb-3">Shipment Timeline</h4>
              <div className="relative space-y-4">
                {TIMELINE_EVENTS.map((ev, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${ev.done ? "bg-brand-primary" : "bg-gray-200"}`}>
                      {ev.done && <RiCheckLine className="text-white" size={10} />}
                    </div>
                    <div>
                      <div className={`font-medium text-sm ${ev.done ? "text-slate-800" : "text-slate-400"}`}>{ev.event}</div>
                      <div className="text-xs text-slate-400">{ev.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Create Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Create New Shipment">
        <form onSubmit={handleCreate} className="space-y-4">
          {[["Carrier *", "carrier", "BlueDart / FedEx / DTDC"], ["Destination *", "destination", "City - Address"], ["Weight (kg) *", "weight", "e.g. 5.5"], ["Customer *", "customer", "Customer name"]].map(([label, key, placeholder]) => (
            <div key={key as string}><label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
              <input required value={form[key as keyof typeof form]} onChange={e => setForm({...form, [key as string]: e.target.value})} className="input-field" placeholder={placeholder as string} /></div>
          ))}
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Create Shipment</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
