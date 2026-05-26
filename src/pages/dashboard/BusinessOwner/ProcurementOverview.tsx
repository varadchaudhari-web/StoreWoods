import { useState } from "react";
import { motion } from "framer-motion";
import { RiTruckLine, RiAddLine, RiCheckLine, RiFileListLine, RiTimeLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function ProcurementOverview() {
  const navigate = useNavigate();
  const { purchaseOrders, suppliers, products, warehouses, createPurchaseOrder, updatePOStatus, currentUser } = useAppStore();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ supplierId: "", productId: "", qty: "", unitPrice: "", warehouseId: "wh_001", notes: "" });

  const pendingPOs = purchaseOrders.filter(po => po.status === "pending_approval");
  const totalPOValue = purchaseOrders.reduce((s, po) => s + po.total, 0);
  const approvedPOs = purchaseOrders.filter(po => po.status === "approved").length;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const supplier = suppliers.find(s => s.id === form.supplierId);
    const product = products.find(p => p.id === form.productId);
    if (!supplier || !product) { toast.error("Select supplier and product"); return; }
    const qty = Number(form.qty), price = Number(form.unitPrice);
    const subtotal = qty * price;
    const gstAmt = (subtotal * product.gstRate) / 100;
    const total = subtotal + gstAmt;
    createPurchaseOrder({ companyId: "cmp_001", supplierId: supplier.id, supplierName: supplier.name, warehouseId: form.warehouseId,
      warehouseName: warehouses.find(w => w.id === form.warehouseId)?.name || "",
      status: "pending_approval",
      items: [{ id: `poi_${Date.now()}`, productId: product.id, productName: product.name, sku: product.sku, orderedQty: qty, receivedQty: 0, unitPrice: price, gstRate: product.gstRate, taxAmount: gstAmt, total }],
      subtotal, taxAmount: gstAmt, total, expectedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], deliveryAddress: warehouses.find(w => w.id === form.warehouseId)?.address || "",
      notes: form.notes, createdBy: currentUser?.id || "" });
    toast.success("Purchase order created — awaiting approval");
    setModal(false);
  };

  const handleApprove = (id: string, poNumber: string) => {
    updatePOStatus(id, "approved");
    toast.success(`${poNumber} approved`);
  };

  return (
    <DashboardLayout>
      <PageHeader title="Procurement Overview" subtitle="Purchase orders, supplier management, and approval workflows."
        actions={<button onClick={() => setModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Create PO</button>}
        breadcrumb={[{ label: "Dashboard", onClick: () => navigate("/dashboard/owner") }, { label: "Procurement" }]} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total POs" value={purchaseOrders.length} subtitle="All purchase orders" icon={<RiFileListLine />} color="green" />
        <StatsCard title="Pending Approval" value={pendingPOs.length} subtitle="Awaiting your approval" icon={<RiTimeLine />} color="amber" />
        <StatsCard title="Approved POs" value={approvedPOs} subtitle="Processing / Sent" icon={<RiCheckLine />} color="blue" />
        <StatsCard title="Total PO Value" value={formatCurrency(totalPOValue)} subtitle="All orders combined" icon={<RiTruckLine />} color="purple" />
      </div>

      {/* Pending Approvals */}
      {pendingPOs.length > 0 && (
        <div className="premium-card p-6 mb-8 border-l-4 border-amber-400">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <RiTimeLine className="text-amber-500" size={18} />
            Purchase Orders Awaiting Your Approval ({pendingPOs.length})
          </h3>
          <div className="space-y-3">
            {pendingPOs.map(po => (
              <div key={po.id} className="flex items-center justify-between p-4 bg-amber-50 border border-amber-100 rounded-xl">
                <div>
                  <div className="font-semibold text-slate-800">{po.poNumber}</div>
                  <div className="text-slate-500 text-sm">{po.supplierName} — {po.items.length} items</div>
                  <div className="text-brand-primary font-bold text-sm">{formatCurrency(po.total)}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleApprove(po.id, po.poNumber)} className="btn-primary text-sm"><RiCheckLine size={14} />Approve</button>
                  <button onClick={() => { updatePOStatus(po.id, "cancelled"); toast.success("PO rejected"); }} className="btn-secondary text-sm text-red-600">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PO Table */}
      <div className="premium-card p-6">
        <h3 className="font-bold text-slate-800 mb-5">All Purchase Orders</h3>
        <DataTable data={purchaseOrders} searchKey="supplierName" searchPlaceholder="Search by supplier..."
          columns={[
            { key: "poNumber", header: "PO Number", sortable: true },
            { key: "supplierName", header: "Supplier", sortable: true },
            { key: "createdAt", header: "Created", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
            { key: "expectedDelivery", header: "Expected", render: r => <span className="text-slate-500 text-sm">{r.expectedDelivery as string}</span> },
            { key: "total", header: "Value", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
            { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{(r.status as string).replace("_", " ")}</span> },
          ]} />
      </div>

      {/* Create PO Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Create Purchase Order" size="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Supplier *</label>
              <select required value={form.supplierId} onChange={e => setForm({...form, supplierId: e.target.value})} className="input-field">
                <option value="">Select supplier</option>{suppliers.filter(s => s.isActive).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Product *</label>
              <select required value={form.productId} onChange={e => setForm({...form, productId: e.target.value})} className="input-field">
                <option value="">Select product</option>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Quantity *</label><input required type="number" min="1" value={form.qty} onChange={e => setForm({...form, qty: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Unit Price (₹) *</label><input required type="number" min="1" value={form.unitPrice} onChange={e => setForm({...form, unitPrice: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Warehouse</label>
              <select value={form.warehouseId} onChange={e => setForm({...form, warehouseId: e.target.value})} className="input-field">
                {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Notes</label><input value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className="input-field" placeholder="Optional notes" /></div>
          </div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Create Purchase Order</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
