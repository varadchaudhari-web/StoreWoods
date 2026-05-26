import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  RiBox3Line, RiTruckLine, RiShoppingBagLine, RiMoneyDollarCircleLine,
  RiArrowUpLine, RiArrowDownLine, RiAlertLine, RiBuildingLine,
  RiGroup2Line, RiExchangeLine, RiBarChartLine, RiDownloadLine,
} from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/features/StatsCard";
import PageHeader from "@/components/features/PageHeader";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, formatNumber, getStatusColor } from "@/lib/utils";
import { SALES_CHART_DATA, CATEGORY_SALES_DATA, MOCK_BRANCHES } from "@/constants/mockData";
import jsPDF from "jspdf";
import { toast } from "sonner";

export default function BusinessOwnerDashboard() {
  const { products, inventory, salesOrders, purchaseOrders, customers, suppliers, financeRecords, warehouses } = useAppStore();
  const navigate = useNavigate();

  const totalRevenue = financeRecords.filter(f => f.type === "income" && f.status === "completed").reduce((s, f) => s + f.amount, 0);
  const totalExpenses = financeRecords.filter(f => f.type === "expense" && f.status === "completed").reduce((s, f) => s + f.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const lowStockItems = inventory.filter(i => i.quantity <= 15);
  const pendingOrders = salesOrders.filter(o => ["confirmed", "processing"].includes(o.status)).length;
  const totalStockUnits = inventory.reduce((s, i) => s + i.quantity, 0);
  const recentOrders = salesOrders.slice(-5).reverse();

  const downloadExecutivePDF = () => {
    const doc = new jsPDF();
    // Header
    doc.setFillColor(22, 101, 52);
    doc.rect(0, 0, 210, 42, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods", 15, 18);
    doc.setFontSize(11); doc.setFont("helvetica", "normal");
    doc.text("Enterprise Multi-Vendor Platform", 15, 26);
    doc.text("GSTIN: 27AABCS1429B1ZB | Building 7, Andheri East, Mumbai 400069", 15, 33);

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(16); doc.setFont("helvetica", "bold");
    doc.text("Executive Business Report", 15, 58);
    doc.setFontSize(10); doc.setFont("helvetica", "normal"); doc.setTextColor(100, 116, 139);
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")}`, 15, 65);

    // KPIs
    doc.setFillColor(248, 250, 252); doc.rect(15, 72, 180, 45, "F");
    doc.setTextColor(30, 41, 59); doc.setFontSize(11); doc.setFont("helvetica", "bold");
    doc.text("Key Performance Indicators", 20, 82);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10);
    const kpis = [
      ["Total Revenue", `Rs.${(totalRevenue/100000).toFixed(1)}L`],
      ["Net Profit", `Rs.${(netProfit/100000).toFixed(1)}L`],
      ["Total Products", products.length.toString()],
      ["Active Customers", customers.filter(c=>c.isActive).length.toString()],
      ["Total Stock Units", formatNumber(totalStockUnits)],
      ["Pending Orders", pendingOrders.toString()],
    ];
    kpis.forEach(([label, val], i) => {
      const col = i % 3; const row = Math.floor(i / 3);
      doc.setFont("helvetica", "normal"); doc.setTextColor(100, 116, 139);
      doc.text(label, 20 + col * 60, 92 + row * 14);
      doc.setFont("helvetica", "bold"); doc.setTextColor(22, 101, 52);
      doc.text(val, 20 + col * 60, 100 + row * 14);
    });

    // Recent Orders
    let y = 130;
    doc.setTextColor(30, 41, 59); doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("Recent Sales Orders", 15, y); y += 8;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(9); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["Order #", "Customer", "Amount", "Status"].forEach((h, i) => doc.text(h, [18, 60, 130, 165][i], y + 6));
    y += 12;
    doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    recentOrders.slice(0, 5).forEach(order => {
      doc.text(order.orderNumber, 18, y);
      doc.text(order.customerName.substring(0, 28), 60, y);
      doc.setTextColor(22, 101, 52); doc.text(`Rs.${(order.total/1000).toFixed(0)}K`, 130, y);
      doc.setTextColor(30, 41, 59); doc.text(order.status, 165, y);
      y += 8;
    });

    // Inventory
    y += 8;
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("Warehouse Summary", 15, y); y += 8;
    warehouses.forEach(wh => {
      const pct = Math.round((wh.usedCapacity / wh.totalCapacity) * 100);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      doc.text(`${wh.name}: ${pct}% utilized (${formatNumber(wh.usedCapacity)} / ${formatNumber(wh.totalCapacity)} sq ft)`, 18, y);
      y += 7;
    });

    // Footer
    doc.setTextColor(100, 116, 139); doc.setFont("helvetica", "normal"); doc.setFontSize(8);
    doc.text("StoreWoods Technologies Pvt. Ltd. | Confidential Executive Report | Page 1 of 1", 15, 280);
    doc.save(`StoreWoods_Executive_Report_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("Executive report downloaded");
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Business Overview"
        subtitle="Welcome back. Enterprise performance at a glance."
        actions={
          <div className="flex items-center gap-2">
            <span className="badge-green">Live Data</span>
            <button onClick={downloadExecutivePDF} className="btn-secondary text-sm">
              <RiDownloadLine size={16} />PDF Report
            </button>
            <button onClick={() => navigate("/dashboard/owner/analytics")} className="btn-primary text-sm">
              <RiBarChartLine size={16} />Analytics
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Revenue" value={formatCurrency(totalRevenue)} subtitle="Completed transactions" icon={<RiMoneyDollarCircleLine />} trend={{ value: 14, label: "vs last month" }} color="green" onClick={() => navigate("/dashboard/owner/finance")} />
        <StatsCard title="Net Profit" value={formatCurrency(netProfit)} subtitle="Revenue minus expenses" icon={<RiArrowUpLine />} trend={{ value: 8, label: "vs last month" }} color="blue" onClick={() => navigate("/dashboard/owner/finance")} />
        <StatsCard title="Total Products" value={formatNumber(products.length)} subtitle={`${lowStockItems.length} low stock alerts`} icon={<RiBox3Line />} color="amber" onClick={() => navigate("/dashboard/owner/products")} />
        <StatsCard title="Active Customers" value={formatNumber(customers.filter(c => c.isActive).length)} subtitle="Across all branches" icon={<RiGroup2Line />} trend={{ value: 12, label: "new this month" }} color="purple" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Stock Units" value={formatNumber(totalStockUnits)} subtitle="Total inventory" icon={<RiBox3Line />} color="green" onClick={() => navigate("/dashboard/owner/inventory")} />
        <StatsCard title="Pending Orders" value={pendingOrders} subtitle="Awaiting processing" icon={<RiShoppingBagLine />} color="amber" onClick={() => navigate("/dashboard/owner/sales")} />
        <StatsCard title="Active Suppliers" value={suppliers.filter(s => s.isActive).length} subtitle="Vendor relationships" icon={<RiTruckLine />} color="blue" onClick={() => navigate("/dashboard/owner/procurement")} />
        <StatsCard title="Total Expenses" value={formatCurrency(totalExpenses)} subtitle="Operational costs" icon={<RiArrowDownLine />} color="red" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 premium-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div><h3 className="font-bold text-slate-800">Revenue vs Target</h3><p className="text-slate-400 text-sm">6-month performance</p></div>
            <span className="badge-green">+14% avg</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={SALES_CHART_DATA}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#166534" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#166534" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
              <Tooltip formatter={(v: number) => [`Rs.${(v/100000).toFixed(1)}L`, ""]} />
              <Area type="monotone" dataKey="target" stroke="#e2e8f0" strokeWidth={2} fill="none" strokeDasharray="4 4" name="Target" />
              <Area type="monotone" dataKey="sales" stroke="#166534" strokeWidth={2.5} fill="url(#colorSales)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="premium-card p-6">
          <div className="mb-6"><h3 className="font-bold text-slate-800">Sales by Category</h3><p className="text-slate-400 text-sm">Revenue distribution</p></div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={CATEGORY_SALES_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                {CATEGORY_SALES_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`${v}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {CATEGORY_SALES_DATA.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: d.color }} /><span className="text-slate-600">{d.name}</span></div>
                <span className="font-semibold text-slate-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="premium-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-slate-800">Recent Sales Orders</h3>
            <button onClick={() => navigate("/dashboard/owner/sales")} className="text-brand-primary text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-forest-50 transition-colors cursor-pointer" onClick={() => navigate("/dashboard/owner/sales")}>
                <div><div className="font-semibold text-slate-800 text-sm">{order.orderNumber}</div><div className="text-slate-400 text-xs">{order.customerName}</div></div>
                <div className="text-right"><div className="font-bold text-brand-primary text-sm">{formatCurrency(order.total)}</div><span className={`text-xs ${getStatusColor(order.status)}`}>{order.status}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="premium-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-slate-800"><span className="flex items-center gap-2"><RiAlertLine className="text-amber-500" size={18} />Low Stock Alerts</span></h3>
            <button onClick={() => navigate("/dashboard/owner/inventory")} className="text-brand-primary text-sm font-medium hover:underline">View Inventory</button>
          </div>
          <div className="space-y-3">
            {lowStockItems.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">No low stock alerts</div>
            ) : (
              lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0"><RiBox3Line className="text-amber-600" size={16} /></div>
                  <div className="flex-1 min-w-0"><div className="font-semibold text-slate-800 text-sm truncate">{item.productName}</div><div className="text-slate-400 text-xs">{item.warehouseName}</div></div>
                  <div className="text-amber-600 font-bold text-sm flex-shrink-0">{item.quantity} units</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5 flex items-center gap-2"><RiBuildingLine className="text-brand-primary" size={18} />Branches</h3>
          <div className="space-y-3">
            {MOCK_BRANCHES.map((b) => (
              <div key={b.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div><div className="font-semibold text-slate-700 text-sm">{b.name}</div><div className="text-slate-400 text-xs">{b.city}</div></div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${b.isActive ? "bg-forest-100 text-brand-primary" : "bg-red-100 text-red-600"}`}>{b.isActive ? "Active" : "Inactive"}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5 flex items-center gap-2"><RiBuildingLine className="text-blue-600" size={18} />Warehouse Utilization</h3>
          <div className="space-y-4">
            {warehouses.map((wh) => {
              const pct = Math.round((wh.usedCapacity / wh.totalCapacity) * 100);
              return (
                <div key={wh.id}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700 truncate pr-2">{wh.name}</span>
                    <span className={`font-bold flex-shrink-0 ${pct > 80 ? "text-red-600" : pct > 60 ? "text-amber-600" : "text-brand-primary"}`}>{pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${pct > 80 ? "bg-red-500" : pct > 60 ? "bg-amber-500" : "bg-brand-primary"}`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{formatNumber(wh.usedCapacity)} / {formatNumber(wh.totalCapacity)} sq ft</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5 flex items-center gap-2"><RiExchangeLine className="text-teal-600" size={18} />Quick Actions</h3>
          <div className="space-y-2">
            {[
              { label: "Create Purchase Order", path: "/dashboard/owner/procurement", color: "bg-forest-50 hover:bg-forest-100 text-brand-primary" },
              { label: "Add New Product", path: "/dashboard/owner/products", color: "bg-blue-50 hover:bg-blue-100 text-blue-700" },
              { label: "View All Invoices", path: "/dashboard/owner/finance", color: "bg-amber-50 hover:bg-amber-100 text-amber-700" },
              { label: "Manage Employees", path: "/dashboard/owner/employees", color: "bg-purple-50 hover:bg-purple-100 text-purple-700" },
              { label: "Generate Analytics", path: "/dashboard/owner/analytics", color: "bg-slate-50 hover:bg-slate-100 text-slate-700" },
            ].map((action) => (
              <button key={action.label} onClick={() => navigate(action.path)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${action.color}`}>
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
