import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiTruckLine, RiCheckLine, RiTimeLine, RiFileListLine,
  RiMoneyDollarCircleLine, RiDownloadLine, RiBarChartLine,
} from "react-icons/ri";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import jsPDF from "jspdf";

const SUPPLY_TREND = [
  { month: "Dec", orders: 12, value: 1840000 },
  { month: "Jan", orders: 8, value: 1200000 },
  { month: "Feb", orders: 14, value: 2100000 },
  { month: "Mar", orders: 18, value: 2800000 },
  { month: "Apr", orders: 11, value: 1650000 },
  { month: "May", orders: 9, value: 1350000 },
];

export default function SupplierDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { purchaseOrders, updatePOStatus, invoices, products } = useAppStore();
  const [confirmModal, setConfirmModal] = useState<{ open: boolean; poId: string; poNumber: string }>({ open: false, poId: "", poNumber: "" });
  const [deliveryNotes, setDeliveryNotes] = useState("");

  const path = location.pathname;
  const activeTab = path.includes("/orders") ? "orders"
    : path.includes("/deliveries") ? "deliveries"
    : path.includes("/invoices") ? "invoices"
    : path.includes("/payments") ? "payments"
    : path.includes("/history") ? "history"
    : path.includes("/products") ? "products"
    : "dashboard";

  const myPOs = purchaseOrders;
  const pendingPOs = myPOs.filter(po => po.status === "approved" || po.status === "sent");
  const deliveredPOs = myPOs.filter(po => po.status === "received");
  const totalValue = myPOs.reduce((s, po) => s + po.total, 0);
  const purchaseInvoices = invoices.filter(inv => inv.type === "purchase");
  const paidInvoices = purchaseInvoices.filter(inv => inv.status === "paid");
  const totalPaid = paidInvoices.reduce((s, inv) => s + inv.paidAmount, 0);

  const handleConfirmDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    updatePOStatus(confirmModal.poId, "received");
    toast.success(`Delivery confirmed for ${confirmModal.poNumber} — Warehouse inventory updated`);
    setConfirmModal({ open: false, poId: "", poNumber: "" });
    setDeliveryNotes("");
  };

  const downloadSupplierReport = () => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods — Supplier Report", 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")}`, 15, 32);
    doc.setTextColor(30, 41, 59);
    let y = 55;
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text(`Summary: ${myPOs.length} POs | Pending: ${pendingPOs.length} | Delivered: ${deliveredPOs.length} | Value: Rs.${(totalValue/100000).toFixed(1)}L`, 15, y); y += 12;
    doc.text("Purchase Orders", 15, y); y += 8;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["PO Number", "Warehouse", "Value", "Status", "Expected"].forEach((h, i) => doc.text(h, [18, 60, 100, 140, 165][i], y + 6));
    y += 12; doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    myPOs.forEach(po => {
      doc.text(po.poNumber, 18, y); doc.text(po.warehouseName.substring(0, 22), 60, y);
      doc.text(`Rs.${(po.total/1000).toFixed(0)}K`, 100, y); doc.text(po.status, 140, y); doc.text(po.expectedDelivery || "—", 165, y);
      y += 7;
    });
    doc.save(`Supplier_Report_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("Supplier report downloaded");
  };

  const renderTab = () => {
    if (activeTab === "orders" || activeTab === "deliveries") {
      return (
        <div className="space-y-6">
          <PageHeader title={activeTab === "orders" ? "Purchase Orders" : "Delivery Management"}
            subtitle={activeTab === "orders" ? "All purchase orders assigned to you." : "Manage and confirm deliveries."}
            actions={<button onClick={downloadSupplierReport} className="btn-primary text-sm"><RiDownloadLine size={16} />PDF</button>} />
          {pendingPOs.length > 0 && (
            <div className="premium-card p-5 bg-amber-50 border-2 border-amber-200">
              <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2"><RiTimeLine size={16} />{pendingPOs.length} deliveries pending</h3>
              <div className="space-y-3">{pendingPOs.map(po => (
                <div key={po.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                  <div><div className="font-bold text-slate-800">{po.poNumber}</div><div className="text-slate-500 text-sm">{po.warehouseName}</div>
                    <div className="text-slate-400 text-xs mt-1">Expected: {po.expectedDelivery}</div>
                    <div className="mt-1 space-y-0.5">{po.items.map(i => <div key={i.id} className="text-xs text-slate-600">{i.productName} — {i.orderedQty} units</div>)}</div></div>
                  <div className="text-right ml-4">
                    <div className="font-bold text-brand-primary mb-2">{formatCurrency(po.total)}</div>
                    <button onClick={() => setConfirmModal({ open: true, poId: po.id, poNumber: po.poNumber })} className="btn-primary text-sm"><RiTruckLine size={14} />Confirm Delivery</button>
                  </div>
                </div>
              ))}</div>
            </div>
          )}
          <div className="premium-card p-6">
            <DataTable data={myPOs} searchKey="poNumber" searchPlaceholder="Search POs..."
              columns={[
                { key: "poNumber", header: "PO Number", sortable: true },
                { key: "warehouseName", header: "Deliver To" },
                { key: "expectedDelivery", header: "Expected" },
                { key: "total", header: "Value", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{(r.status as string).replace("_", " ")}</span> },
                { key: "id", header: "Action", render: r => (r.status === "approved" || r.status === "sent") ? <button onClick={e => { e.stopPropagation(); setConfirmModal({ open: true, poId: r.id as string, poNumber: r.poNumber as string }); }} className="text-brand-primary text-xs font-semibold hover:underline">Confirm</button> : <span className="text-slate-300 text-xs">—</span> },
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "invoices") {
      return (
        <div className="space-y-6">
          <PageHeader title="Invoice Tracking" subtitle="All purchase invoices and billing records." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Total Invoices" value={purchaseInvoices.length} subtitle="All" icon={<RiFileListLine />} color="green" />
            <StatsCard title="Paid" value={paidInvoices.length} subtitle="Completed" icon={<RiCheckLine />} color="blue" />
            <StatsCard title="Amount Paid" value={formatCurrency(totalPaid)} subtitle="Total received" icon={<RiMoneyDollarCircleLine />} color="amber" />
            <StatsCard title="Outstanding" value={formatCurrency(purchaseInvoices.reduce((s, inv) => s + Math.max(0, inv.total - inv.paidAmount), 0))} subtitle="Pending" icon={<RiBarChartLine />} color="red" />
          </div>
          <div className="premium-card p-6">
            <DataTable data={purchaseInvoices} searchKey="partyName" searchPlaceholder="Search..."
              columns={[
                { key: "invoiceNumber", header: "Invoice #" },
                { key: "partyName", header: "Buyer" },
                { key: "total", header: "Amount", render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
                { key: "paidAmount", header: "Paid", render: r => <span className="text-brand-primary font-semibold">{formatCurrency(r.paidAmount as number)}</span> },
                { key: "dueDate", header: "Due Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.dueDate as string)}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              ]} emptyMessage="No purchase invoices found." />
          </div>
        </div>
      );
    }
    if (activeTab === "payments") {
      return (
        <div className="space-y-6">
          <PageHeader title="Payment Status" subtitle="Track received and expected payments." />
          <div className="space-y-4">
            {purchaseInvoices.map(inv => (
              <div key={inv.id} className="premium-card p-5">
                <div className="flex items-start justify-between">
                  <div><div className="font-bold text-slate-800">{inv.invoiceNumber}</div><div className="text-slate-500 text-sm">{inv.partyName}</div><div className="text-slate-400 text-xs mt-1">Due: {formatDate(inv.dueDate)}</div></div>
                  <div className="text-right">
                    <div className="font-extrabold text-brand-primary text-lg">{formatCurrency(inv.total)}</div>
                    <div className="text-green-600 text-sm font-semibold">Paid: {formatCurrency(inv.paidAmount)}</div>
                    {inv.total - inv.paidAmount > 0 && <div className="text-red-600 text-sm font-semibold">Balance: {formatCurrency(inv.total - inv.paidAmount)}</div>}
                    <span className={getStatusColor(inv.status)}>{inv.status}</span>
                  </div>
                </div>
              </div>
            ))}
            {purchaseInvoices.length === 0 && <div className="text-center py-12 text-slate-400">No payment records found</div>}
          </div>
        </div>
      );
    }
    if (activeTab === "history") {
      return (
        <div className="space-y-6">
          <PageHeader title="Supply History" subtitle="Historical supply performance and trends."
            actions={<button onClick={downloadSupplierReport} className="btn-primary text-sm"><RiDownloadLine size={16} />Download PDF</button>} />
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">Monthly Supply Volume</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={SUPPLY_TREND} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
                <Tooltip formatter={(v: number) => [`Rs.${(v/100000).toFixed(1)}L`, ""]} />
                <Bar dataKey="value" fill="#166534" radius={[4, 4, 0, 0]} name="Supply Value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {SUPPLY_TREND.map(m => (
              <div key={m.month} className="premium-card p-4 text-center">
                <div className="font-bold text-slate-700">{m.month} 2026</div>
                <div className="text-2xl font-extrabold text-brand-primary mt-1">{formatCurrency(m.value)}</div>
                <div className="text-slate-400 text-sm">{m.orders} orders</div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (activeTab === "products") {
      return (
        <div className="space-y-6">
          <PageHeader title="My Products" subtitle="Products in your supply catalog." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.slice(0, 6).map(product => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-5">
                <div className="font-bold text-slate-800 mb-1">{product.name}</div>
                <div className="text-slate-400 text-sm mb-2">{product.brand} | {product.category}</div>
                <div className="font-extrabold text-brand-primary">{formatCurrency(product.costPrice)}</div>
                <div className="text-slate-400 text-xs mt-1">MRP: {formatCurrency(product.mrp)} | HSN: {product.hsnCode}</div>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    // Default dashboard
    return (
      <div className="space-y-8">
        <PageHeader title="Supplier Portal" subtitle="View purchase orders, confirm deliveries, track invoices."
          actions={<button onClick={downloadSupplierReport} className="btn-primary text-sm"><RiDownloadLine size={16} />PDF Report</button>} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total POs" value={myPOs.length} subtitle="Purchase orders" icon={<RiFileListLine />} color="green" onClick={() => navigate("/dashboard/supplier/orders")} />
          <StatsCard title="Pending" value={pendingPOs.length} subtitle="Need delivery" icon={<RiTimeLine />} color="amber" onClick={() => navigate("/dashboard/supplier/deliveries")} />
          <StatsCard title="Delivered" value={deliveredPOs.length} subtitle="Completed" icon={<RiCheckLine />} color="blue" />
          <StatsCard title="Total Value" value={formatCurrency(totalValue)} subtitle="All POs" icon={<RiMoneyDollarCircleLine />} color="purple" />
        </div>
        {pendingPOs.length > 0 && (
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5 flex items-center gap-2"><RiTimeLine className="text-amber-500" size={18} />Pending Deliveries</h3>
            <div className="space-y-4">{pendingPOs.map(po => (
              <div key={po.id} className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <div><div className="font-bold text-slate-800">{po.poNumber}</div><div className="text-slate-500 text-sm">{po.warehouseName}</div>
                  <div className="mt-1">{po.items.map(i => <div key={i.id} className="text-xs text-slate-600">{i.productName} — {i.orderedQty} units</div>)}</div></div>
                <div className="text-right ml-4"><div className="font-bold text-brand-primary mb-2">{formatCurrency(po.total)}</div>
                  <button onClick={() => setConfirmModal({ open: true, poId: po.id, poNumber: po.poNumber })} className="btn-primary text-sm"><RiTruckLine size={14} />Confirm</button></div>
              </div>
            ))}</div>
          </div>
        )}
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-4">All Purchase Orders</h3>
          <DataTable data={myPOs} searchKey="poNumber" searchPlaceholder="Search POs..."
            columns={[
              { key: "poNumber", header: "PO Number" },
              { key: "warehouseName", header: "Deliver To" },
              { key: "total", header: "Value", render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
              { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{(r.status as string).replace("_", " ")}</span> },
              { key: "id", header: "Action", render: r => (r.status === "approved" || r.status === "sent") ? <button onClick={e => { e.stopPropagation(); setConfirmModal({ open: true, poId: r.id as string, poNumber: r.poNumber as string }); }} className="text-brand-primary text-xs font-semibold hover:underline">Confirm Delivery</button> : <span className="text-slate-300 text-xs">—</span> },
            ]} />
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-4">Invoice Tracking</h3>
          <DataTable data={purchaseInvoices} searchKey="partyName" searchPlaceholder="Search invoices..."
            columns={[
              { key: "invoiceNumber", header: "Invoice #" },
              { key: "partyName", header: "Buyer" },
              { key: "total", header: "Amount", render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
              { key: "paidAmount", header: "Paid", render: r => <span className="text-green-600 font-semibold">{formatCurrency(r.paidAmount as number)}</span> },
              { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
            ]} emptyMessage="No purchase invoices." />
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout>
      {renderTab()}
      <Modal isOpen={confirmModal.open} onClose={() => setConfirmModal({ open: false, poId: "", poNumber: "" })} title="Confirm Delivery" subtitle={confirmModal.poNumber}>
        <form onSubmit={handleConfirmDelivery} className="space-y-4">
          <div className="p-4 bg-forest-50 rounded-xl border border-forest-200 text-sm text-slate-600">Confirming will update the warehouse inventory and mark this PO as received. The accountant will see the invoice update.</div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Delivery Notes (optional)</label>
            <textarea rows={3} value={deliveryNotes} onChange={e => setDeliveryNotes(e.target.value)} className="input-field resize-none" placeholder="Notes about delivery condition..." /></div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Confirm Goods Delivered</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
