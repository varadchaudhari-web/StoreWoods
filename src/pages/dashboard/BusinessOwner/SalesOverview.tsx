import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { RiShoppingBagLine, RiAddLine, RiCheckLine, RiMoneyDollarCircleLine, RiFileListLine, RiUserLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const MONTHLY_SALES = [
  { month: "Dec", sales: 2840000 },
  { month: "Jan", sales: 3120000 },
  { month: "Feb", sales: 2960000 },
  { month: "Mar", sales: 3840000 },
  { month: "Apr", sales: 4210000 },
  { month: "May", sales: 3880000 },
];

export default function SalesOverview() {
  const navigate = useNavigate();
  const { salesOrders, customers, products, createSalesOrder, updateSalesOrderStatus, updatePaymentStatus, currentUser } = useAppStore();
  const [orderModal, setOrderModal] = useState(false);
  const [detailModal, setDetailModal] = useState<{ open: boolean; orderId: string }>({ open: false, orderId: "" });
  const [form, setForm] = useState({ customerId: "", productId: "", quantity: "", discountPercent: "0", paymentMethod: "bank_transfer" });

  const totalSales = salesOrders.filter(o => o.paymentStatus === "paid").reduce((s, o) => s + o.total, 0);
  const pendingOrders = salesOrders.filter(o => ["confirmed", "processing"].includes(o.status)).length;
  const unpaidRevenue = salesOrders.filter(o => o.paymentStatus === "pending").reduce((s, o) => s + o.total, 0);
  const selectedOrder = salesOrders.find(o => o.id === detailModal.orderId);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customers.find(c => c.id === form.customerId);
    const product = products.find(p => p.id === form.productId);
    if (!customer || !product) { toast.error("Select customer and product"); return; }
    const qty = Number(form.quantity), disc = Number(form.discountPercent);
    const sub = product.sellingPrice * qty;
    const discAmt = (sub * disc) / 100;
    const tax = ((sub - discAmt) * product.gstRate) / 100;
    const total = sub - discAmt + tax;
    createSalesOrder({ companyId: "cmp_001", customerId: customer.id, customerName: customer.name, branchId: "br_001", warehouseId: "wh_001", status: "confirmed",
      items: [{ id: `soi_${Date.now()}`, productId: product.id, productName: product.name, sku: product.sku, quantity: qty, unitPrice: product.sellingPrice, discountPercent: disc, gstRate: product.gstRate, taxAmount: tax, total }],
      subtotal: sub, discountAmount: discAmt * qty, taxAmount: tax, shippingCharges: 0, total, paymentStatus: "pending", paymentMethod: form.paymentMethod, deliveryAddress: `${customer.address}, ${customer.city}`, notes: "", createdBy: currentUser?.id || "" });
    toast.success("Sales order created");
    setOrderModal(false);
  };

  return (
    <DashboardLayout>
      <PageHeader title="Sales Overview" subtitle="Complete sales performance and order management."
        actions={<button onClick={() => setOrderModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />New Order</button>}
        breadcrumb={[{ label: "Dashboard", onClick: () => navigate("/dashboard/owner") }, { label: "Sales" }]} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Revenue" value={formatCurrency(totalSales)} subtitle="Paid orders" icon={<RiMoneyDollarCircleLine />} color="green" trend={{ value: 18, label: "this month" }} />
        <StatsCard title="All Orders" value={salesOrders.length} subtitle="All statuses" icon={<RiShoppingBagLine />} color="blue" />
        <StatsCard title="Pending" value={pendingOrders} subtitle="Need processing" icon={<RiFileListLine />} color="amber" />
        <StatsCard title="Customers" value={customers.filter(c => c.isActive).length} subtitle="Active customers" icon={<RiUserLine />} color="purple" />
      </div>

      {/* Monthly Chart */}
      <div className="premium-card p-6 mb-8">
        <h3 className="font-bold text-slate-800 mb-5">Monthly Sales Revenue</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={MONTHLY_SALES} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
            <Tooltip formatter={(v: number) => [`₹${(v/100000).toFixed(1)}L`, "Revenue"]} />
            <Bar dataKey="sales" fill="#166534" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Orders Table */}
      <div className="premium-card p-6">
        <h3 className="font-bold text-slate-800 mb-5">All Sales Orders</h3>
        <DataTable data={salesOrders} searchKey="customerName" searchPlaceholder="Search by customer..."
          columns={[
            { key: "orderNumber", header: "Order #", sortable: true },
            { key: "customerName", header: "Customer", sortable: true },
            { key: "createdAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
            { key: "total", header: "Total", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
            { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{(r.status as string).replace("_", " ")}</span> },
            { key: "paymentStatus", header: "Payment", render: r => <span className={getStatusColor(r.paymentStatus as string)}>{(r.paymentStatus as string).replace("_", " ")}</span> },
            { key: "id", header: "Actions", render: r => (
              <div className="flex gap-2">
                <button onClick={e => { e.stopPropagation(); setDetailModal({ open: true, orderId: r.id as string }); }} className="text-brand-primary text-xs font-semibold hover:underline">View</button>
                {r.paymentStatus === "pending" && <button onClick={e => { e.stopPropagation(); updatePaymentStatus(r.id as string, "paid", r.total as number); toast.success("Payment recorded"); }} className="text-green-600 text-xs font-semibold hover:underline">Mark Paid</button>}
              </div>
            )},
          ]} />
      </div>

      {/* Modals */}
      <Modal isOpen={orderModal} onClose={() => setOrderModal(false)} title="Create Sales Order" size="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Customer *</label>
              <select required value={form.customerId} onChange={e => setForm({...form, customerId: e.target.value})} className="input-field">
                <option value="">Select customer</option>{customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Product *</label>
              <select required value={form.productId} onChange={e => setForm({...form, productId: e.target.value})} className="input-field">
                <option value="">Select product</option>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Quantity *</label><input required type="number" min="1" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Discount %</label><input type="number" min="0" max="50" value={form.discountPercent} onChange={e => setForm({...form, discountPercent: e.target.value})} className="input-field" /></div>
          </div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Create Order</button>
        </form>
      </Modal>

      {selectedOrder && (
        <Modal isOpen={detailModal.open} onClose={() => setDetailModal({ open: false, orderId: "" })} title={`Order: ${selectedOrder.orderNumber}`} subtitle={selectedOrder.customerName} size="lg">
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Status</div><span className={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</span></div>
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Payment</div><span className={getStatusColor(selectedOrder.paymentStatus)}>{selectedOrder.paymentStatus}</span></div>
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Total</div><div className="font-bold text-brand-primary">{formatCurrency(selectedOrder.total)}</div></div>
            </div>
            <div className="p-4 bg-forest-50 rounded-xl space-y-2 text-sm">
              {selectedOrder.items.map(item => <div key={item.id} className="flex justify-between"><span>{item.productName} × {item.quantity}</span><span className="font-bold">{formatCurrency(item.total)}</span></div>)}
            </div>
            {selectedOrder.paymentStatus === "pending" && (
              <button onClick={() => { updatePaymentStatus(selectedOrder.id, "paid", selectedOrder.total); setDetailModal({ open: false, orderId: "" }); toast.success("Payment recorded"); }} className="btn-primary w-full justify-center py-3">
                <RiCheckLine size={16} />Mark as Paid
              </button>
            )}
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
