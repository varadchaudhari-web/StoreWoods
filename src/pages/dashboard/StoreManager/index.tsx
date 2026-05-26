import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import {
  RiBox3Line, RiTruckLine, RiShoppingBagLine, RiAlertLine,
  RiAddLine, RiCheckLine, RiPriceTag3Line, RiDownloadLine,
  RiExchangeLine, RiBarChartLine, RiFileListLine,
} from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/features/StatsCard";
import PageHeader from "@/components/features/PageHeader";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, formatNumber, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import jsPDF from "jspdf";

const STORE_PERFORMANCE = [
  { day: "Mon", sales: 42000, orders: 8 },
  { day: "Tue", sales: 58000, orders: 12 },
  { day: "Wed", sales: 35000, orders: 7 },
  { day: "Thu", sales: 71000, orders: 15 },
  { day: "Fri", sales: 89000, orders: 18 },
  { day: "Sat", sales: 124000, orders: 26 },
  { day: "Sun", sales: 96000, orders: 20 },
];

const CATEGORY_BREAKDOWN = [
  { name: "Electronics", value: 45, color: "#166534" },
  { name: "Appliances", value: 28, color: "#F59E0B" },
  { name: "Furniture", value: 15, color: "#1E293B" },
  { name: "Stationery", value: 12, color: "#64748b" },
];

export default function StoreManagerDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { inventory, salesOrders, products, stockTransfers, adjustStock, createStockTransfer, warehouses, currentUser, customers, createSalesOrder, updateSalesOrderStatus, updatePaymentStatus } = useAppStore();
  const [transferModal, setTransferModal] = useState(false);
  const [orderModal, setOrderModal] = useState(false);
  const [adjustModal, setAdjustModal] = useState<{ open: boolean; itemId: string; itemName: string }>({ open: false, itemId: "", itemName: "" });
  const [transferForm, setTransferForm] = useState({ productId: "", fromWh: "wh_001", toWh: "wh_002", qty: "" });
  const [adjustForm, setAdjustForm] = useState({ amount: "", reason: "Damaged goods" });
  const [orderForm, setOrderForm] = useState({ customerId: "", productId: "", quantity: "", paymentMethod: "cash" });

  const lowStock = inventory.filter(i => i.quantity <= 15);
  const pendingTransfers = stockTransfers.filter(t => t.status === "pending" || t.status === "in_transit");
  const todaySales = salesOrders.filter(o => o.createdAt.startsWith("2026-05-2") && o.status !== "cancelled");
  const totalRevToday = todaySales.reduce((s, o) => s + o.total, 0);

  const path = location.pathname;
  const activeTab = path.includes("/stock") ? "stock"
    : path.includes("/transfers") ? "transfers"
    : path.includes("/products") ? "products"
    : path.includes("/orders") ? "orders"
    : path.includes("/pos") ? "pos"
    : path.includes("/returns") ? "returns"
    : path.includes("/alerts") ? "alerts"
    : path.includes("/reports") ? "reports"
    : "dashboard";

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const product = products.find(p => p.id === transferForm.productId);
    if (!product) { toast.error("Select a product"); return; }
    createStockTransfer({
      fromWarehouseId: transferForm.fromWh,
      fromWarehouseName: warehouses.find(w => w.id === transferForm.fromWh)?.name || "",
      toWarehouseId: transferForm.toWh,
      toWarehouseName: warehouses.find(w => w.id === transferForm.toWh)?.name || "",
      status: "in_transit",
      items: [{ productId: product.id, productName: product.name, sku: product.sku, requestedQty: Number(transferForm.qty), shippedQty: Number(transferForm.qty), receivedQty: 0 }],
      requestedBy: currentUser?.id || "",
      approvedBy: "",
    });
    toast.success("Stock transfer initiated — inventory updated");
    setTransferModal(false);
  };

  const handleAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    adjustStock(adjustModal.itemId, Number(adjustForm.amount), adjustForm.reason);
    toast.success("Stock adjusted successfully");
    setAdjustModal({ open: false, itemId: "", itemName: "" });
  };

  const generateReceiptPDF = (order: typeof salesOrders[0]) => {
    const receiptNum = `RCT-${order.orderNumber}`;
    const doc = new jsPDF({ format: [80, 220] });
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 80, 24, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(11); doc.setFont("helvetica", "bold");
    doc.text("STOREWOODS", 40, 9, { align: "center" });
    doc.setFontSize(7); doc.setFont("helvetica", "normal");
    doc.text("Building 7, Andheri East, Mumbai", 40, 14, { align: "center" });
    doc.text("GSTIN: 27AABCS1429B1ZB | Ph: +91 98765 43210", 40, 19, { align: "center" });
    doc.setTextColor(30, 41, 59); doc.setFontSize(9); doc.setFont("helvetica", "bold");
    doc.text("*** SALE RECEIPT ***", 40, 30, { align: "center" });
    doc.setFont("helvetica", "normal"); doc.setFontSize(7);
    doc.text(`Receipt: ${receiptNum}`, 5, 37);
    doc.text(`Date: ${new Date().toLocaleString("en-IN")}`, 5, 43);
    doc.text(`Customer: ${order.customerName}`, 5, 49);
    doc.text(`Payment: ${(order.paymentMethod || "cash").replace("_", " ").toUpperCase()}`, 5, 55);
    doc.setDrawColor(200, 200, 200); doc.line(5, 59, 75, 59);
    doc.setFont("helvetica", "bold"); doc.setFontSize(7);
    doc.text("Item", 5, 65); doc.text("Qty", 42, 65); doc.text("Rate", 52, 65); doc.text("Amt", 68, 65);
    doc.line(5, 68, 75, 68);
    let y = 74; doc.setFont("helvetica", "normal");
    order.items.forEach(item => {
      doc.text(item.productName.substring(0, 20), 5, y);
      doc.text(String(item.quantity), 42, y);
      doc.text(`${(item.unitPrice/1000).toFixed(1)}K`, 52, y);
      doc.text(`${(item.total/1000).toFixed(1)}K`, 68, y);
      y += 7;
    });
    doc.line(5, y, 75, y); y += 6;
    doc.text(`Subtotal:`, 35, y); doc.text(`Rs.${order.subtotal.toLocaleString()}`, 73, y, { align: "right" }); y += 6;
    if (order.discountAmount > 0) { doc.setTextColor(200,0,0); doc.text(`Discount: -Rs.${order.discountAmount.toLocaleString()}`, 5, y); doc.setTextColor(30,41,59); y += 6; }
    doc.text(`GST: Rs.${order.taxAmount.toLocaleString()}`, 5, y); y += 6;
    doc.line(5, y, 75, y); y += 6;
    doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.setTextColor(22,101,52);
    doc.text(`TOTAL: Rs.${order.total.toLocaleString()}`, 40, y, { align: "center" }); y += 10;
    doc.setTextColor(100,116,139); doc.setFontSize(7); doc.setFont("helvetica", "normal");
    doc.text("Thank you for shopping with StoreWoods!", 40, y, { align: "center" }); y += 6;
    doc.text("For support: support@storewoods.com", 40, y, { align: "center" });
    doc.save(`Receipt_${receiptNum}.pdf`);
    toast.success("POS receipt downloaded");
  };

  const handlePOSSale = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customers.find(c => c.id === orderForm.customerId);
    const product = products.find(p => p.id === orderForm.productId);
    if (!customer || !product) { toast.error("Select customer and product"); return; }
    const qty = Number(orderForm.quantity);
    const tax = (product.sellingPrice * qty * product.gstRate) / 100;
    const total = product.sellingPrice * qty + tax;
    createSalesOrder({
      companyId: "cmp_001", customerId: customer.id, customerName: customer.name,
      branchId: "br_001", warehouseId: "wh_001", status: "confirmed",
      items: [{ id: `soi_${Date.now()}`, productId: product.id, productName: product.name, sku: product.sku, quantity: qty, unitPrice: product.sellingPrice, discountPercent: 0, gstRate: product.gstRate, taxAmount: tax, total }],
      subtotal: product.sellingPrice * qty, discountAmount: 0, taxAmount: tax, shippingCharges: 0, total,
      paymentStatus: "paid", paymentMethod: orderForm.paymentMethod, deliveryAddress: customer.address, createdBy: currentUser?.id || "",
    });
    toast.success(`POS sale recorded — Rs.${total.toFixed(0)}`);
    setOrderModal(false);
    setOrderForm({ customerId: "", productId: "", quantity: "", paymentMethod: "cash" });
  };

  const downloadStoreReport = () => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods — Store Manager Report", 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")}`, 15, 32);
    doc.setTextColor(30, 41, 59);
    let y = 55;
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("Weekly Performance Summary", 15, y); y += 10;
    doc.setFont("helvetica", "normal"); doc.setFontSize(10);
    const weekTotal = STORE_PERFORMANCE.reduce((s, d) => s + d.sales, 0);
    doc.text(`Total Week Sales: Rs.${(weekTotal/1000).toFixed(0)}K`, 18, y); y += 7;
    doc.text(`Total Orders: ${STORE_PERFORMANCE.reduce((s, d) => s + d.orders, 0)}`, 18, y); y += 7;
    doc.text(`Low Stock Items: ${lowStock.length}`, 18, y); y += 7;
    doc.text(`Pending Transfers: ${pendingTransfers.length}`, 18, y); y += 12;
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("Inventory Status", 15, y); y += 8;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["Product", "SKU", "Warehouse", "Qty", "Status"].forEach((h, i) => doc.text(h, [18, 65, 100, 140, 165][i], y + 6));
    y += 12;
    doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    inventory.slice(0, 10).forEach(item => {
      const st = item.quantity === 0 ? "Out" : item.quantity <= 15 ? "Low" : "OK";
      doc.text(item.productName.substring(0, 25), 18, y);
      doc.text(item.sku, 65, y); doc.text(item.warehouseName.substring(0, 22), 100, y);
      doc.text(item.quantity.toString(), 140, y); doc.text(st, 165, y);
      y += 8;
    });
    doc.save(`StoreManager_Report_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("Store report downloaded");
  };

  const renderTab = () => {
    if (activeTab === "stock") {
      return (
        <div className="space-y-6">
          <PageHeader title="Stock Management" subtitle="Real-time inventory levels and adjustments."
            actions={<div className="flex gap-2">
              <button onClick={() => setTransferModal(true)} className="btn-secondary text-sm"><RiExchangeLine size={14} />Transfer</button>
              <button onClick={downloadStoreReport} className="btn-primary text-sm"><RiDownloadLine size={14} />PDF Report</button>
            </div>} />
          {lowStock.length > 0 && (
            <div className="premium-card p-4 bg-amber-50 border-2 border-amber-200">
              <div className="flex items-center gap-2 mb-2"><RiAlertLine className="text-amber-500" size={18} /><h3 className="font-bold text-amber-800">{lowStock.length} items need restocking</h3></div>
              <div className="flex flex-wrap gap-2">{lowStock.map(i => <span key={i.id} className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-1 rounded-lg">{i.productName}: {i.quantity} units</span>)}</div>
            </div>
          )}
          <div className="premium-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 border-b border-gray-100">{["Product", "SKU", "Warehouse", "Qty", "Available", "Reserved", "Status", "Action"].map(h => <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase">{h}</th>)}</tr></thead>
                <tbody>{inventory.map((item, i) => {
                  const st = item.quantity === 0 ? "out" : item.quantity <= 15 ? "low" : "ok";
                  return (
                    <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4 font-semibold text-slate-800">{item.productName}</td>
                      <td className="py-3 px-4 font-mono text-slate-500 text-xs">{item.sku}</td>
                      <td className="py-3 px-4 text-slate-500">{item.warehouseName}</td>
                      <td className="py-3 px-4"><span className={`font-bold ${st === "out" ? "text-red-600" : st === "low" ? "text-amber-600" : "text-brand-primary"}`}>{item.quantity}</span></td>
                      <td className="py-3 px-4">{item.availableQuantity}</td>
                      <td className="py-3 px-4">{item.reservedQuantity}</td>
                      <td className="py-3 px-4"><span className={`text-xs font-bold px-2 py-1 rounded-full ${st === "out" ? "bg-red-100 text-red-700" : st === "low" ? "bg-amber-100 text-amber-700" : "bg-forest-100 text-forest-700"}`}>{st === "out" ? "Out of Stock" : st === "low" ? "Low Stock" : "Healthy"}</span></td>
                      <td className="py-3 px-4"><button onClick={() => setAdjustModal({ open: true, itemId: item.id, itemName: item.productName })} className="text-brand-primary text-xs font-semibold hover:underline">Adjust</button></td>
                    </tr>
                  );
                })}</tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }
    if (activeTab === "transfers") {
      return (
        <div className="space-y-6">
          <PageHeader title="Stock Transfers" subtitle="Move inventory between warehouses."
            actions={<button onClick={() => setTransferModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />New Transfer</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Total Transfers" value={stockTransfers.length} subtitle="All time" icon={<RiExchangeLine />} color="green" />
            <StatsCard title="In Transit" value={stockTransfers.filter(t => t.status === "in_transit").length} subtitle="Moving now" icon={<RiTruckLine />} color="amber" />
            <StatsCard title="Completed" value={stockTransfers.filter(t => t.status === "received").length} subtitle="Received" icon={<RiCheckLine />} color="blue" />
            <StatsCard title="Pending" value={stockTransfers.filter(t => t.status === "pending").length} subtitle="Awaiting dispatch" icon={<RiAlertLine />} color="purple" />
          </div>
          <div className="premium-card p-6">
            <DataTable data={stockTransfers} searchKey="transferNumber" searchPlaceholder="Search transfers..."
              columns={[
                { key: "transferNumber", header: "Transfer #" },
                { key: "fromWarehouseName", header: "From" },
                { key: "toWarehouseName", header: "To" },
                { key: "createdAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{(r.status as string).replace("_", " ")}</span> },
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "pos") {
      return (
        <div className="space-y-6">
          <PageHeader title="POS Billing" subtitle="Point-of-sale quick checkout."
            actions={<button onClick={() => setOrderModal(true)} className="btn-primary text-sm"><RiPriceTag3Line size={16} />New Sale</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Today's Sales" value={formatCurrency(totalRevToday)} subtitle="All POS transactions" icon={<RiPriceTag3Line />} color="green" />
            <StatsCard title="Today's Orders" value={todaySales.length} subtitle="Transactions" icon={<RiShoppingBagLine />} color="blue" />
            <StatsCard title="Avg Order Value" value={todaySales.length ? formatCurrency(totalRevToday / todaySales.length) : "Rs.0"} subtitle="Per transaction" icon={<RiBarChartLine />} color="amber" />
            <StatsCard title="Products" value={products.length} subtitle="Available for sale" icon={<RiBox3Line />} color="purple" />
          </div>
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-4">Today's Transactions</h3>
            <DataTable data={salesOrders.slice(-10).reverse()} searchKey="customerName" searchPlaceholder="Search..."
              columns={[
                { key: "orderNumber", header: "Order #" },
                { key: "customerName", header: "Customer" },
                { key: "total", header: "Amount", render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
                { key: "paymentMethod", header: "Payment", render: r => <span className="badge-blue capitalize">{(r.paymentMethod as string || "cash").replace("_", " ")}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
                { key: "id", header: "Receipt", render: r => {
                  const order = salesOrders.find(o => o.id === (r.id as string));
                  return order ? <button onClick={e => { e.stopPropagation(); generateReceiptPDF(order); }} className="text-brand-primary text-xs font-semibold hover:underline flex items-center gap-1"><RiDownloadLine size={12} />PDF</button> : null;
                }},
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "orders") {
      return (
        <div className="space-y-6">
          <PageHeader title="Sales Orders" subtitle="All store orders and fulfillment status." />
          <div className="premium-card p-6">
            <DataTable data={salesOrders} searchKey="customerName" searchPlaceholder="Search orders..."
              columns={[
                { key: "orderNumber", header: "Order #", sortable: true },
                { key: "customerName", header: "Customer" },
                { key: "total", header: "Total", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
                { key: "paymentStatus", header: "Payment", render: r => <span className={getStatusColor(r.paymentStatus as string)}>{r.paymentStatus}</span> },
                { key: "createdAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
                { key: "id", header: "Actions", render: r => (
                  <div className="flex gap-2">
                    {r.status === "confirmed" && <button onClick={e => { e.stopPropagation(); updateSalesOrderStatus(r.id as string, "processing"); toast.success("Order processing"); }} className="text-blue-600 text-xs font-semibold hover:underline">Process</button>}
                    {r.paymentStatus === "pending" && <button onClick={e => { e.stopPropagation(); updatePaymentStatus(r.id as string, "paid", r.total as number); toast.success("Payment recorded"); }} className="text-brand-primary text-xs font-semibold hover:underline">Mark Paid</button>}
                  </div>
                )},
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "returns") {
      const mockReturns = salesOrders.filter(o => o.status === "delivered").slice(0, 3).map(o => ({ ...o, returnReason: "Customer not satisfied", returnDate: "2026-05-24", refundAmount: o.total * 0.9 }));
      return (
        <div className="space-y-6">
          <PageHeader title="Returns & Refunds" subtitle="Manage customer returns and refund processing." />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <StatsCard title="Total Returns" value={mockReturns.length} subtitle="All time" icon={<RiExchangeLine />} color="amber" />
            <StatsCard title="Refunded" value={mockReturns.length} subtitle="Processed" icon={<RiCheckLine />} color="green" />
            <StatsCard title="Refund Value" value={formatCurrency(mockReturns.reduce((s, r) => s + r.refundAmount, 0))} subtitle="Total refunded" icon={<RiBarChartLine />} color="red" />
          </div>
          <div className="premium-card p-6">
            {mockReturns.length === 0 ? (
              <div className="text-center py-12 text-slate-400">No returns recorded</div>
            ) : (
              <div className="space-y-4">{mockReturns.map(r => (
                <div key={r.id} className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <div><div className="font-bold text-slate-800">{r.orderNumber}</div><div className="text-slate-500 text-sm">{r.customerName}</div><div className="text-slate-400 text-xs">Reason: {r.returnReason}</div></div>
                  <div className="text-right"><div className="font-bold text-red-600">{formatCurrency(r.refundAmount)}</div><span className="badge-green text-xs">Refunded</span></div>
                </div>
              ))}</div>
            )}
          </div>
        </div>
      );
    }
    if (activeTab === "alerts") {
      return (
        <div className="space-y-6">
          <PageHeader title="Low Stock Alerts" subtitle="Items needing immediate restocking." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Low Stock" value={lowStock.length} subtitle="Below 15 units" icon={<RiAlertLine />} color="amber" />
            <StatsCard title="Out of Stock" value={inventory.filter(i => i.quantity === 0).length} subtitle="Zero inventory" icon={<RiAlertLine />} color="red" />
            <StatsCard title="Critical" value={inventory.filter(i => i.quantity <= 5 && i.quantity > 0).length} subtitle="Under 5 units" icon={<RiAlertLine />} color="red" />
            <StatsCard title="Healthy" value={inventory.filter(i => i.quantity > 30).length} subtitle="Well stocked" icon={<RiBox3Line />} color="green" />
          </div>
          <div className="space-y-3">
            {[...inventory].sort((a, b) => a.quantity - b.quantity).map(item => (
              <div key={item.id} className={`premium-card p-4 flex items-center justify-between border-2 ${item.quantity === 0 ? "border-red-200 bg-red-50" : item.quantity <= 15 ? "border-amber-200 bg-amber-50" : "border-transparent"}`}>
                <div><div className="font-bold text-slate-800">{item.productName}</div><div className="text-slate-400 text-sm">{item.warehouseName} — SKU: {item.sku}</div></div>
                <div className="text-right">
                  <div className={`text-2xl font-extrabold ${item.quantity === 0 ? "text-red-600" : item.quantity <= 15 ? "text-amber-600" : "text-brand-primary"}`}>{item.quantity}</div>
                  <div className="text-slate-400 text-xs">units</div>
                  <button onClick={() => setAdjustModal({ open: true, itemId: item.id, itemName: item.productName })} className="text-brand-primary text-xs font-semibold hover:underline mt-1">Adjust Stock</button>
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
          <PageHeader title="Store Reports" subtitle="Sales performance, inventory analysis, and trends."
            actions={<button onClick={downloadStoreReport} className="btn-primary text-sm"><RiDownloadLine size={16} />Download PDF</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Week Sales" value={formatCurrency(STORE_PERFORMANCE.reduce((s, d) => s + d.sales, 0))} subtitle="7-day total" icon={<RiBarChartLine />} color="green" />
            <StatsCard title="Week Orders" value={STORE_PERFORMANCE.reduce((s, d) => s + d.orders, 0)} subtitle="All orders" icon={<RiShoppingBagLine />} color="blue" />
            <StatsCard title="Best Day" value="Saturday" subtitle="Rs.1.24L" icon={<RiBarChartLine />} color="amber" />
            <StatsCard title="Avg Daily" value={formatCurrency(STORE_PERFORMANCE.reduce((s, d) => s + d.sales, 0) / 7)} subtitle="Per day" icon={<RiBarChartLine />} color="purple" />
          </div>
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">Daily Sales This Week</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={STORE_PERFORMANCE} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
                <Tooltip formatter={(v: number) => [`Rs.${(v/1000).toFixed(0)}K`, ""]} />
                <Bar dataKey="sales" fill="#166534" radius={[4, 4, 0, 0]} name="Sales" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 mb-4">Category Breakdown</h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart><Pie data={CATEGORY_BREAKDOWN} cx="50%" cy="50%" outerRadius={70} dataKey="value">{CATEGORY_BREAKDOWN.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip /></PieChart>
              </ResponsiveContainer>
            </div>
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 mb-4">Top Products This Week</h3>
              <div className="space-y-3">
                {products.slice(0, 5).map((p, i) => (
                  <div key={p.id} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-forest-100 text-brand-primary text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    <span className="flex-1 text-slate-700 text-sm truncate">{p.name}</span>
                    <span className="font-bold text-brand-primary text-sm">{formatCurrency(p.sellingPrice * (6 - i))}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default dashboard
    return (
      <div className="space-y-8">
        <PageHeader title="Store Manager Dashboard" subtitle="Monitor stock, manage transfers, and track sales."
          actions={
            <div className="flex gap-2">
              <button onClick={() => setTransferModal(true)} className="btn-secondary text-sm"><RiExchangeLine size={16} />Stock Transfer</button>
              <button onClick={downloadStoreReport} className="btn-secondary text-sm"><RiDownloadLine size={16} />PDF</button>
              <button onClick={() => setOrderModal(true)} className="btn-primary text-sm"><RiPriceTag3Line size={16} />Open POS</button>
            </div>
          } />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Products" value={products.length} subtitle="Active SKUs" icon={<RiBox3Line />} color="green" onClick={() => navigate("/dashboard/store/products")} />
          <StatsCard title="Low Stock" value={lowStock.length} subtitle="Need restocking" icon={<RiAlertLine />} color="amber" onClick={() => navigate("/dashboard/store/alerts")} />
          <StatsCard title="Pending Transfers" value={pendingTransfers.length} subtitle="In transit" icon={<RiExchangeLine />} color="blue" onClick={() => navigate("/dashboard/store/transfers")} />
          <StatsCard title="Today's Orders" value={todaySales.length} subtitle="All statuses" icon={<RiShoppingBagLine />} color="purple" onClick={() => navigate("/dashboard/store/orders")} />
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5">Inventory Status</h3>
          <DataTable data={inventory} searchKey="productName" searchPlaceholder="Search products..." pageSize={8}
            columns={[
              { key: "productName", header: "Product", sortable: true },
              { key: "sku", header: "SKU" },
              { key: "warehouseName", header: "Warehouse" },
              { key: "quantity", header: "Stock", sortable: true, render: row => <span className={`font-bold ${(row.quantity as number) <= 15 ? "text-red-600" : (row.quantity as number) <= 30 ? "text-amber-600" : "text-brand-primary"}`}>{row.quantity}</span> },
              { key: "availableQuantity", header: "Available" },
              { key: "reservedQuantity", header: "Reserved" },
              { key: "id", header: "Actions", render: row => <button onClick={e => { e.stopPropagation(); setAdjustModal({ open: true, itemId: row.id as string, itemName: row.productName as string }); }} className="text-brand-primary text-xs font-semibold hover:underline">Adjust</button> },
            ]} />
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5">Recent Transfers</h3>
          <div className="space-y-3">
            {stockTransfers.slice(-5).reverse().map(t => (
              <div key={t.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div><div className="font-semibold text-slate-800 text-sm">{t.transferNumber}</div><div className="text-slate-400 text-xs">{t.fromWarehouseName} → {t.toWarehouseName}</div></div>
                <span className={getStatusColor(t.status)}>{t.status.replace("_", " ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout>
      {renderTab()}
      <Modal isOpen={transferModal} onClose={() => setTransferModal(false)} title="Create Stock Transfer">
        <form onSubmit={handleTransfer} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Product</label>
            <select required value={transferForm.productId} onChange={e => setTransferForm({...transferForm, productId: e.target.value})} className="input-field">
              <option value="">Select product</option>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">From</label>
              <select value={transferForm.fromWh} onChange={e => setTransferForm({...transferForm, fromWh: e.target.value})} className="input-field">
                {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-2">To</label>
              <select value={transferForm.toWh} onChange={e => setTransferForm({...transferForm, toWh: e.target.value})} className="input-field">
                {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</select></div>
          </div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Quantity</label>
            <input required type="number" min="1" value={transferForm.qty} onChange={e => setTransferForm({...transferForm, qty: e.target.value})} className="input-field" /></div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Create Transfer</button>
        </form>
      </Modal>
      <Modal isOpen={adjustModal.open} onClose={() => setAdjustModal({ open: false, itemId: "", itemName: "" })} title="Adjust Stock" subtitle={adjustModal.itemName}>
        <form onSubmit={handleAdjust} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Adjustment (+/-)</label>
            <input required type="number" value={adjustForm.amount} onChange={e => setAdjustForm({...adjustForm, amount: e.target.value})} className="input-field" placeholder="-5 to reduce, +10 to add" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Reason</label>
            <select value={adjustForm.reason} onChange={e => setAdjustForm({...adjustForm, reason: e.target.value})} className="input-field">
              {["Damaged goods", "Theft/Loss", "Physical count correction", "Return to supplier", "Received goods"].map(r => <option key={r}>{r}</option>)}</select></div>
          <button type="submit" className="btn-primary w-full justify-center py-3">Apply Adjustment</button>
        </form>
      </Modal>
      <Modal isOpen={orderModal} onClose={() => setOrderModal(false)} title="POS Quick Sale">
        <form onSubmit={handlePOSSale} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Customer *</label>
            <select required value={orderForm.customerId} onChange={e => setOrderForm({...orderForm, customerId: e.target.value})} className="input-field">
              <option value="">Select customer</option>{customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Product *</label>
            <select required value={orderForm.productId} onChange={e => setOrderForm({...orderForm, productId: e.target.value})} className="input-field">
              <option value="">Select product</option>{products.map(p => <option key={p.id} value={p.id}>{p.name} — {formatCurrency(p.sellingPrice)}</option>)}</select></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Quantity *</label>
            <input required type="number" min="1" value={orderForm.quantity} onChange={e => setOrderForm({...orderForm, quantity: e.target.value})} className="input-field" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Payment Method</label>
            <select value={orderForm.paymentMethod} onChange={e => setOrderForm({...orderForm, paymentMethod: e.target.value})} className="input-field">
              <option value="cash">Cash</option><option value="upi">UPI</option><option value="card">Card</option><option value="bank_transfer">Bank Transfer</option></select></div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Complete Sale</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
