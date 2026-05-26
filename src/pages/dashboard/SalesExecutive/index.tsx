import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  RiShoppingBagLine, RiFileListLine, RiPriceTag3Line, RiUserLine,
  RiAddLine, RiCheckLine, RiMoneyDollarCircleLine, RiDownloadLine,
  RiTruckLine, RiBarChartLine, RiArrowUpLine,
} from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/features/StatsCard";
import PageHeader from "@/components/features/PageHeader";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import jsPDF from "jspdf";

const WEEKLY_SALES = [
  { day: "Mon", sales: 42000, orders: 8 },
  { day: "Tue", sales: 78000, orders: 15 },
  { day: "Wed", sales: 55000, orders: 11 },
  { day: "Thu", sales: 92000, orders: 18 },
  { day: "Fri", sales: 118000, orders: 24 },
  { day: "Sat", sales: 145000, orders: 29 },
  { day: "Sun", sales: 88000, orders: 17 },
];

const MOCK_LEADS = [
  { id: "lead_001", name: "Sunrise Retail Chain", contact: "Arun Mehta", phone: "9876543220", segment: "Retail", stage: "Proposal", value: 450000, lastContact: "2026-05-24" },
  { id: "lead_002", name: "Metro Electronics", contact: "Deepa Iyer", phone: "9876543221", segment: "Electronics", stage: "Negotiation", value: 920000, lastContact: "2026-05-25" },
  { id: "lead_003", name: "FreshMart FMCG", contact: "Rahul V.", phone: "9876543222", segment: "FMCG", stage: "Qualified", value: 280000, lastContact: "2026-05-22" },
];

export default function SalesExecutiveDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { salesOrders, customers, products, inventory, createSalesOrder, updateSalesOrderStatus, updatePaymentStatus, shipments, currentUser } = useAppStore();
  const [orderModal, setOrderModal] = useState(false);
  const [detailModal, setDetailModal] = useState<{ open: boolean; orderId: string }>({ open: false, orderId: "" });
  const [form, setForm] = useState({ customerId: "", productId: "", quantity: "", discountPercent: "0", paymentMethod: "bank_transfer", notes: "" });

  const path = location.pathname;
  const activeTab = path.includes("/quotations") ? "quotations"
    : path.includes("/orders") ? "orders"
    : path.includes("/pos") ? "pos"
    : path.includes("/returns") ? "returns"
    : path.includes("/customers") ? "customers"
    : path.includes("/leads") ? "leads"
    : path.includes("/logistics") ? "logistics"
    : path.includes("/reports") ? "reports"
    : "dashboard";

  const myOrders = salesOrders;
  const totalSales = myOrders.filter(o => o.paymentStatus === "paid").reduce((s, o) => s + o.total, 0);
  const pendingOrders = myOrders.filter(o => ["confirmed", "processing"].includes(o.status));
  const selectedOrder = salesOrders.find(o => o.id === detailModal.orderId);

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customers.find(c => c.id === form.customerId);
    const product = products.find(p => p.id === form.productId);
    if (!customer || !product) { toast.error("Select customer and product"); return; }
    const qty = Number(form.quantity);
    const disc = Number(form.discountPercent);
    const unitPrice = product.sellingPrice;
    const discAmt = (unitPrice * disc) / 100;
    const taxableAmt = (unitPrice - discAmt) * qty;
    const gstAmt = (taxableAmt * product.gstRate) / 100;
    const total = taxableAmt + gstAmt;
    createSalesOrder({
      companyId: "cmp_001", customerId: customer.id, customerName: customer.name,
      branchId: "br_001", warehouseId: "wh_001", status: "confirmed",
      items: [{ id: `soi_${Date.now()}`, productId: product.id, productName: product.name, sku: product.sku, quantity: qty, unitPrice, discountPercent: disc, gstRate: product.gstRate, taxAmount: gstAmt, total: taxableAmt + gstAmt }],
      subtotal: unitPrice * qty, discountAmount: discAmt * qty, taxAmount: gstAmt, shippingCharges: 0, total,
      paymentStatus: "pending", paymentMethod: form.paymentMethod, deliveryAddress: `${customer.address}, ${customer.city}`,
      notes: form.notes, createdBy: currentUser?.id || "",
    });
    toast.success("Sales order created — inventory reserved, accountant notified");
    setOrderModal(false);
    setForm({ customerId: "", productId: "", quantity: "", discountPercent: "0", paymentMethod: "bank_transfer", notes: "" });
  };

  const downloadSalesReport = () => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods — Sales Report", 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")}`, 15, 32);
    doc.setTextColor(30, 41, 59);
    let y = 55;
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text(`Total Sales: Rs.${(totalSales/100000).toFixed(1)}L | Orders: ${myOrders.length} | Pending: ${pendingOrders.length}`, 15, y); y += 12;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["Order #", "Customer", "Amount", "Status", "Payment"].forEach((h, i) => doc.text(h, [18, 50, 100, 145, 170][i], y + 6));
    y += 12; doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    myOrders.forEach(o => {
      doc.text(o.orderNumber, 18, y); doc.text(o.customerName.substring(0, 20), 50, y);
      doc.text(`Rs.${(o.total/1000).toFixed(0)}K`, 100, y); doc.text(o.status, 145, y); doc.text(o.paymentStatus, 170, y);
      y += 7; if (y > 265) { doc.addPage(); y = 20; }
    });
    doc.save(`Sales_Report_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("Sales report downloaded");
  };

  const renderTab = () => {
    if (activeTab === "orders") {
      return (
        <div className="space-y-6">
          <PageHeader title="Sales Orders" subtitle="All orders with status and payment tracking."
            actions={<div className="flex gap-2"><button onClick={downloadSalesReport} className="btn-secondary text-sm"><RiDownloadLine size={14} />PDF</button><button onClick={() => setOrderModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />New Order</button></div>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Total Orders" value={myOrders.length} subtitle="All statuses" icon={<RiShoppingBagLine />} color="green" />
            <StatsCard title="Confirmed" value={myOrders.filter(o => o.status === "confirmed").length} subtitle="Processing" icon={<RiCheckLine />} color="blue" />
            <StatsCard title="Delivered" value={myOrders.filter(o => o.status === "delivered").length} subtitle="Completed" icon={<RiTruckLine />} color="amber" />
            <StatsCard title="Revenue" value={formatCurrency(totalSales)} subtitle="Paid orders" icon={<RiMoneyDollarCircleLine />} color="purple" />
          </div>
          <div className="premium-card p-6">
            <DataTable data={salesOrders} searchKey="customerName" searchPlaceholder="Search..."
              columns={[
                { key: "orderNumber", header: "Order #", sortable: true },
                { key: "customerName", header: "Customer" },
                { key: "total", header: "Total", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
                { key: "paymentStatus", header: "Payment", render: r => <span className={getStatusColor(r.paymentStatus as string)}>{r.paymentStatus}</span> },
                { key: "createdAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
                { key: "id", header: "Actions", render: r => (
                  <div className="flex gap-2">
                    <button onClick={e => { e.stopPropagation(); setDetailModal({ open: true, orderId: r.id as string }); }} className="text-brand-primary text-xs font-semibold hover:underline">View</button>
                    {r.status === "confirmed" && <button onClick={e => { e.stopPropagation(); updateSalesOrderStatus(r.id as string, "processing"); toast.success("Order processing"); }} className="text-blue-600 text-xs font-semibold hover:underline">Process</button>}
                    {r.paymentStatus === "pending" && <button onClick={e => { e.stopPropagation(); updatePaymentStatus(r.id as string, "paid", r.total as number); toast.success("Payment marked — accountant notified"); }} className="text-green-600 text-xs font-semibold hover:underline">Mark Paid</button>}
                  </div>
                )},
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "pos") {
      return (
        <div className="space-y-6">
          <PageHeader title="POS Billing" subtitle="Quick point-of-sale transactions."
            actions={<button onClick={() => setOrderModal(true)} className="btn-primary text-sm"><RiPriceTag3Line size={16} />New Sale</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Today's Sales" value={formatCurrency(salesOrders.slice(-3).reduce((s, o) => s + o.total, 0))} subtitle="Transactions" icon={<RiPriceTag3Line />} color="green" />
            <StatsCard title="Products" value={products.length} subtitle="For sale" icon={<RiShoppingBagLine />} color="blue" />
            <StatsCard title="Customers" value={customers.length} subtitle="Active" icon={<RiUserLine />} color="amber" />
            <StatsCard title="Avg Value" value={formatCurrency(totalSales / Math.max(myOrders.length, 1))} subtitle="Per order" icon={<RiBarChartLine />} color="purple" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.slice(0, 6).map(product => {
              const inv = inventory.find(i => i.productId === product.id);
              return (
                <motion.div key={product.id} whileHover={{ scale: 1.01 }} className="premium-card p-4 cursor-pointer" onClick={() => { setForm({ ...form, productId: product.id }); setOrderModal(true); }}>
                  <div className="font-semibold text-slate-800 mb-1">{product.name}</div>
                  <div className="text-brand-primary font-extrabold text-lg">{formatCurrency(product.sellingPrice)}</div>
                  <div className="text-slate-400 text-xs mt-1">Stock: {inv?.quantity ?? 0} units | GST: {product.gstRate}%</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      );
    }
    if (activeTab === "customers") {
      return (
        <div className="space-y-6">
          <PageHeader title="Customer Management" subtitle="Full CRM — purchase history, loyalty, and segments." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Total Customers" value={customers.length} subtitle="In CRM" icon={<RiUserLine />} color="green" />
            <StatsCard title="Enterprise" value={customers.filter(c => c.customerType === "enterprise").length} subtitle="Key accounts" icon={<RiUserLine />} color="blue" />
            <StatsCard title="Total Spend" value={formatCurrency(customers.reduce((s, c) => s + c.totalSpend, 0))} subtitle="All time" icon={<RiMoneyDollarCircleLine />} color="amber" />
            <StatsCard title="Outstanding" value={formatCurrency(customers.reduce((s, c) => s + c.outstandingBalance, 0))} subtitle="Unpaid" icon={<RiArrowUpLine />} color="red" />
          </div>
          <div className="premium-card p-6">
            <DataTable data={customers} searchKey="name" searchPlaceholder="Search customers..."
              columns={[
                { key: "name", header: "Customer", sortable: true },
                { key: "customerType", header: "Type", render: r => <span className="badge-blue capitalize">{r.customerType}</span> },
                { key: "city", header: "City" },
                { key: "totalOrders", header: "Orders", sortable: true },
                { key: "totalSpend", header: "Total Spend", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.totalSpend as number)}</span> },
                { key: "outstandingBalance", header: "Outstanding", render: r => <span className={`font-semibold ${(r.outstandingBalance as number) > 0 ? "text-red-600" : "text-slate-500"}`}>{formatCurrency(r.outstandingBalance as number)}</span> },
                { key: "loyaltyPoints", header: "Points", render: r => <span className="badge-amber">{(r.loyaltyPoints as number).toLocaleString()} pts</span> },
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "leads") {
      return (
        <div className="space-y-6">
          <PageHeader title="Leads & Prospects" subtitle="Track and nurture potential customers."
            actions={<button onClick={() => toast.success("Lead added to pipeline")} className="btn-primary text-sm"><RiAddLine size={16} />Add Lead</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <StatsCard title="Total Leads" value={MOCK_LEADS.length} subtitle="Active pipeline" icon={<RiUserLine />} color="green" />
            <StatsCard title="Pipeline Value" value={formatCurrency(MOCK_LEADS.reduce((s, l) => s + l.value, 0))} subtitle="Potential revenue" icon={<RiMoneyDollarCircleLine />} color="blue" />
            <StatsCard title="In Negotiation" value={MOCK_LEADS.filter(l => l.stage === "Negotiation").length} subtitle="Close to converting" icon={<RiCheckLine />} color="amber" />
          </div>
          <div className="space-y-4">
            {MOCK_LEADS.map(lead => (
              <div key={lead.id} className="premium-card p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-bold text-slate-800">{lead.name}</div>
                    <div className="text-slate-500 text-sm">{lead.contact} | {lead.phone}</div>
                    <div className="text-slate-400 text-xs mt-1">Segment: {lead.segment} | Last contact: {lead.lastContact}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-extrabold text-brand-primary">{formatCurrency(lead.value)}</div>
                    <span className="badge-blue text-xs">{lead.stage}</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => toast.success(`Follow-up scheduled for ${lead.name}`)} className="btn-secondary text-xs py-1.5 px-3">Schedule Follow-up</button>
                  <button onClick={() => toast.success(`${lead.name} converted to customer`)} className="btn-primary text-xs py-1.5 px-3">Convert to Customer</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (activeTab === "logistics") {
      return (
        <div className="space-y-6">
          <PageHeader title="Shipment Tracking" subtitle="Monitor all outbound deliveries in real time." />
          <div className="space-y-4">
            {shipments.map(shp => (
              <div key={shp.id} className="premium-card p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="font-bold text-slate-800">{shp.shipmentNumber}</div>
                    <div className="text-slate-500 text-sm">{shp.origin} → {shp.destination}</div>
                    <div className="text-slate-400 text-xs mt-1">Carrier: {shp.carrier} | Tracking: {shp.trackingNumber}</div>
                  </div>
                  <span className={getStatusColor(shp.status)}>{shp.status.replace("_", " ")}</span>
                </div>
                <div className="relative">
                  <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-gray-200" />
                  <div className="space-y-3 pl-8">
                    {shp.events.map((ev, i) => (
                      <div key={i} className="relative">
                        <div className={`absolute -left-5 top-1 w-3 h-3 rounded-full border-2 ${i === shp.events.length - 1 ? "border-brand-primary bg-brand-primary" : "border-gray-300 bg-white"}`} />
                        <div className="text-xs text-slate-400">{ev.timestamp.replace("T", " ").substring(0, 16)} • {ev.location}</div>
                        <div className="text-sm text-slate-700 font-medium">{ev.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (activeTab === "reports") {
      return (
        <div className="space-y-6">
          <PageHeader title="Sales Reports" subtitle="Performance analytics and trend analysis."
            actions={<button onClick={downloadSalesReport} className="btn-primary text-sm"><RiDownloadLine size={16} />Download PDF</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Week Revenue" value={formatCurrency(WEEKLY_SALES.reduce((s, d) => s + d.sales, 0))} subtitle="7-day" icon={<RiBarChartLine />} color="green" />
            <StatsCard title="Week Orders" value={WEEKLY_SALES.reduce((s, d) => s + d.orders, 0)} subtitle="7-day" icon={<RiShoppingBagLine />} color="blue" />
            <StatsCard title="Best Day" value="Saturday" subtitle="Rs.1.45L" icon={<RiArrowUpLine />} color="amber" />
            <StatsCard title="Avg Order" value={formatCurrency(totalSales / Math.max(myOrders.length, 1))} subtitle="Per order" icon={<RiMoneyDollarCircleLine />} color="purple" />
          </div>
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">Daily Sales This Week</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={WEEKLY_SALES} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
                <Tooltip formatter={(v: number) => [`Rs.${(v/1000).toFixed(0)}K`, ""]} />
                <Bar dataKey="sales" fill="#166534" radius={[4, 4, 0, 0]} name="Sales" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-4">Customer Leaderboard</h3>
            <div className="space-y-3">
              {customers.sort((a, b) => b.totalSpend - a.totalSpend).slice(0, 5).map((c, i) => (
                <div key={c.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                  <span className="w-7 h-7 rounded-full bg-brand-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  <div className="flex-1"><div className="font-semibold text-slate-800 text-sm">{c.name}</div><div className="text-slate-400 text-xs">{c.totalOrders} orders</div></div>
                  <span className="font-extrabold text-brand-primary">{formatCurrency(c.totalSpend)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    if (activeTab === "returns") {
      return (
        <div className="space-y-6">
          <PageHeader title="Returns Management" subtitle="Customer return requests and refund processing." />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <StatsCard title="Pending Returns" value={1} subtitle="Awaiting action" icon={<RiFileListLine />} color="amber" />
            <StatsCard title="Processed" value={2} subtitle="This month" icon={<RiCheckLine />} color="green" />
            <StatsCard title="Refund Value" value={formatCurrency(32000)} subtitle="Total refunded" icon={<RiMoneyDollarCircleLine />} color="red" />
          </div>
          <div className="premium-card p-6">
            <div className="space-y-4">
              {[{ order: "SO2605001", customer: "Global Tech Solutions", reason: "Product defect", amount: 32000, status: "approved" }].map(r => (
                <div key={r.order} className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <div><div className="font-bold text-slate-800">{r.order}</div><div className="text-slate-500 text-sm">{r.customer}</div><div className="text-slate-400 text-xs">Reason: {r.reason}</div></div>
                  <div className="text-right"><div className="font-bold text-red-600">{formatCurrency(r.amount)}</div><span className="badge-green">Approved</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Default dashboard
    return (
      <div className="space-y-8">
        <PageHeader title="Sales Executive Dashboard" subtitle="Manage orders, customers, and billing."
          actions={
            <div className="flex gap-2">
              <button onClick={downloadSalesReport} className="btn-secondary text-sm"><RiDownloadLine size={16} />PDF Report</button>
              <button onClick={() => setOrderModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />New Order</button>
            </div>
          } />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Sales" value={formatCurrency(totalSales)} subtitle="Paid orders" icon={<RiMoneyDollarCircleLine />} color="green" trend={{ value: 18, label: "this month" }} onClick={() => navigate("/dashboard/sales/orders")} />
          <StatsCard title="Total Orders" value={myOrders.length} subtitle="All statuses" icon={<RiShoppingBagLine />} color="blue" />
          <StatsCard title="Pending" value={pendingOrders.length} subtitle="Awaiting processing" icon={<RiFileListLine />} color="amber" />
          <StatsCard title="Customers" value={customers.filter(c => c.isActive).length} subtitle="Active" icon={<RiUserLine />} color="purple" onClick={() => navigate("/dashboard/sales/customers")} />
        </div>
        <div className="premium-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-slate-800">Recent Sales Orders</h2>
            <button onClick={() => navigate("/dashboard/sales/orders")} className="text-brand-primary text-sm font-medium hover:underline">View All</button>
          </div>
          <DataTable data={salesOrders} searchKey="customerName" searchPlaceholder="Search..."
            columns={[
              { key: "orderNumber", header: "Order #", sortable: true },
              { key: "customerName", header: "Customer" },
              { key: "createdAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
              { key: "total", header: "Total", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
              { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              { key: "paymentStatus", header: "Payment", render: r => <span className={getStatusColor(r.paymentStatus as string)}>{r.paymentStatus}</span> },
              { key: "id", header: "Actions", render: r => (
                <div className="flex gap-2">
                  <button onClick={e => { e.stopPropagation(); setDetailModal({ open: true, orderId: r.id as string }); }} className="text-brand-primary text-xs font-semibold hover:underline">View</button>
                  {r.paymentStatus === "pending" && <button onClick={e => { e.stopPropagation(); updatePaymentStatus(r.id as string, "paid", r.total as number); toast.success("Payment recorded"); }} className="text-green-600 text-xs font-semibold hover:underline">Mark Paid</button>}
                </div>
              )},
            ]} />
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5">Customer Overview</h3>
          <DataTable data={customers} searchKey="name" searchPlaceholder="Search customers..." pageSize={5}
            columns={[
              { key: "name", header: "Customer" },
              { key: "customerType", header: "Type", render: r => <span className="badge-blue capitalize">{r.customerType}</span> },
              { key: "totalOrders", header: "Orders" },
              { key: "totalSpend", header: "Total Spend", render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.totalSpend as number)}</span> },
              { key: "outstandingBalance", header: "Outstanding", render: r => <span className={`font-semibold ${(r.outstandingBalance as number) > 0 ? "text-red-600" : "text-slate-500"}`}>{formatCurrency(r.outstandingBalance as number)}</span> },
              { key: "loyaltyPoints", header: "Points", render: r => <span className="badge-amber">{(r.loyaltyPoints as number).toLocaleString()} pts</span> },
            ]} />
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout>
      {renderTab()}
      <Modal isOpen={orderModal} onClose={() => setOrderModal(false)} title="Create Sales Order" size="lg">
        <form onSubmit={handleCreateOrder} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">Customer *</label>
              <select required value={form.customerId} onChange={e => setForm({...form, customerId: e.target.value})} className="input-field">
                <option value="">Select customer</option>{customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">Product *</label>
              <select required value={form.productId} onChange={e => setForm({...form, productId: e.target.value})} className="input-field">
                <option value="">Select product</option>{products.map(p => <option key={p.id} value={p.id}>{p.name} — {formatCurrency(p.sellingPrice)}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">Quantity *</label>
              <input required type="number" min="1" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">Discount %</label>
              <input type="number" min="0" max="50" value={form.discountPercent} onChange={e => setForm({...form, discountPercent: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">Payment Method</label>
              <select value={form.paymentMethod} onChange={e => setForm({...form, paymentMethod: e.target.value})} className="input-field">
                <option value="bank_transfer">Bank Transfer</option><option value="cash">Cash</option><option value="upi">UPI</option><option value="cheque">Cheque</option></select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">Notes</label>
              <input value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className="input-field" placeholder="Optional" /></div>
          </div>
          {form.productId && form.quantity && (() => {
            const p = products.find(pr => pr.id === form.productId);
            if (!p) return null;
            const qty = Number(form.quantity); const disc = Number(form.discountPercent);
            const sub = p.sellingPrice * qty; const discAmt = (sub * disc) / 100;
            const tax = ((sub - discAmt) * p.gstRate) / 100; const total = sub - discAmt + tax;
            return (
              <div className="p-4 bg-forest-50 rounded-xl border border-forest-200 text-sm space-y-1">
                <div className="flex justify-between"><span className="text-slate-600">Subtotal</span><span>{formatCurrency(sub)}</span></div>
                <div className="flex justify-between"><span className="text-slate-600">Discount</span><span className="text-red-600">-{formatCurrency(discAmt)}</span></div>
                <div className="flex justify-between"><span className="text-slate-600">GST ({p.gstRate}%)</span><span>{formatCurrency(tax)}</span></div>
                <div className="flex justify-between pt-2 border-t border-forest-200 font-bold text-brand-primary"><span>Total</span><span>{formatCurrency(total)}</span></div>
              </div>
            );
          })()}
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Create Sales Order</button>
        </form>
      </Modal>
      {selectedOrder && (
        <Modal isOpen={detailModal.open} onClose={() => setDetailModal({ open: false, orderId: "" })} title={`Order: ${selectedOrder.orderNumber}`} subtitle={selectedOrder.customerName} size="xl">
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Status</div><span className={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</span></div>
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Payment</div><span className={getStatusColor(selectedOrder.paymentStatus)}>{selectedOrder.paymentStatus}</span></div>
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Date</div><div className="font-semibold text-sm">{formatDate(selectedOrder.createdAt)}</div></div>
            </div>
            {selectedOrder.items.map(item => (
              <div key={item.id} className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <div><div className="font-medium text-slate-800">{item.productName}</div><div className="text-slate-400 text-xs">{item.sku} × {item.quantity}</div></div>
                <div className="text-right"><div className="font-bold text-brand-primary">{formatCurrency(item.total)}</div><div className="text-slate-400 text-xs">GST: {formatCurrency(item.taxAmount)}</div></div>
              </div>
            ))}
            <div className="p-4 bg-forest-50 rounded-xl space-y-1 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(selectedOrder.subtotal)}</span></div>
              <div className="flex justify-between"><span>Discount</span><span className="text-red-600">-{formatCurrency(selectedOrder.discountAmount)}</span></div>
              <div className="flex justify-between"><span>GST</span><span>{formatCurrency(selectedOrder.taxAmount)}</span></div>
              <div className="flex justify-between pt-2 border-t border-forest-200 font-bold text-brand-primary text-base"><span>Total</span><span>{formatCurrency(selectedOrder.total)}</span></div>
            </div>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
