import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  RiBarChartLine, RiArrowUpLine, RiArrowDownLine, RiBox3Line,
  RiMoneyDollarCircleLine, RiTruckLine, RiUserLine,
} from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/features/StatsCard";
import PageHeader from "@/components/features/PageHeader";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency } from "@/lib/utils";

const REVENUE_DATA = [
  { month: "Dec", revenue: 2840000, target: 3000000, profit: 820000 },
  { month: "Jan", revenue: 3120000, target: 3200000, profit: 940000 },
  { month: "Feb", revenue: 2960000, target: 3100000, profit: 880000 },
  { month: "Mar", revenue: 3840000, target: 3500000, profit: 1180000 },
  { month: "Apr", revenue: 4210000, target: 3800000, profit: 1340000 },
  { month: "May", revenue: 3880000, target: 4000000, profit: 1220000 },
];

const CATEGORY_DATA = [
  { category: "Electronics", sales: 4200000, orders: 312, growth: 18 },
  { category: "Appliances", sales: 2800000, orders: 198, growth: 12 },
  { category: "Furniture", sales: 1900000, orders: 87, growth: -3 },
  { category: "Apparel", sales: 1400000, orders: 423, growth: 28 },
  { category: "FMCG", sales: 980000, orders: 1240, growth: 8 },
];

const SUPPLIER_RADAR = [
  { supplier: "TechSource", delivery: 92, quality: 88, price: 78, lead: 82, compliance: 95 },
  { supplier: "GlobalMart", delivery: 85, quality: 92, price: 88, lead: 76, compliance: 90 },
  { supplier: "SwiftCo", delivery: 96, quality: 80, price: 72, lead: 94, compliance: 85 },
];

const DEMAND_FORECAST = [
  { week: "W1", actual: 840, forecast: 820 },
  { week: "W2", actual: 960, forecast: 940 },
  { week: "W3", actual: 1020, forecast: 1080 },
  { week: "W4", actual: null, forecast: 1160 },
  { week: "W5", actual: null, forecast: 1220 },
  { week: "W6", actual: null, forecast: 1190 },
  { week: "W7", actual: null, forecast: 1280 },
  { week: "W8", actual: null, forecast: 1340 },
];

export default function AnalyticsPage() {
  const { financeRecords, products, inventory, salesOrders, suppliers } = useAppStore();
  const navigate = useNavigate();

  const totalRevenue = financeRecords.filter(f => f.type === "income" && f.status === "completed").reduce((s, f) => s + f.amount, 0);
  const totalExpenses = financeRecords.filter(f => f.type === "expense" && f.status === "completed").reduce((s, f) => s + f.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const lowStock = inventory.filter(i => i.quantity <= 15).length;

  return (
    <DashboardLayout>
      <PageHeader
        title="Business Analytics"
        subtitle="AI-powered insights, forecasts, and performance intelligence."
        actions={<span className="badge-green">AI Powered</span>}
        breadcrumb={[{ label: "Dashboard", onClick: () => navigate("/dashboard/owner") }, { label: "Analytics" }]}
      />

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Revenue" value={formatCurrency(totalRevenue)} subtitle="All-time completed" icon={<RiMoneyDollarCircleLine />} color="green" trend={{ value: 14, label: "vs last month" }} />
        <StatsCard title="Net Profit" value={formatCurrency(netProfit)} subtitle="Revenue − Expenses" icon={<RiArrowUpLine />} color="blue" trend={{ value: 8, label: "margin growth" }} />
        <StatsCard title="Active Products" value={products.length} subtitle={`${lowStock} low stock`} icon={<RiBox3Line />} color="amber" />
        <StatsCard title="Active Suppliers" value={suppliers.filter(s => s.isActive).length} subtitle="Vendor partners" icon={<RiTruckLine />} color="purple" />
      </div>

      {/* Revenue vs Target */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 premium-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-800">Revenue vs Target — 6 Month Trend</h3>
              <p className="text-slate-400 text-sm">Actual performance against forecast targets</p>
            </div>
            <span className="badge-green text-xs">+14% avg growth</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#166534" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#166534" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
              <Tooltip formatter={(v: number) => [`₹${(v/100000).toFixed(1)}L`, ""]} />
              <Legend />
              <Area type="monotone" dataKey="target" stroke="#e2e8f0" strokeWidth={2} fill="none" strokeDasharray="5 5" name="Target" />
              <Area type="monotone" dataKey="revenue" stroke="#166534" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" />
              <Area type="monotone" dataKey="profit" stroke="#F59E0B" strokeWidth={2} fill="url(#profGrad)" name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Performance */}
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5">Sales by Category</h3>
          <div className="space-y-4">
            {CATEGORY_DATA.map(cat => {
              const pct = Math.round((cat.sales / 4200000) * 100);
              return (
                <div key={cat.category}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700">{cat.category}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold flex items-center gap-0.5 ${cat.growth >= 0 ? "text-brand-primary" : "text-red-500"}`}>
                        {cat.growth >= 0 ? <RiArrowUpLine size={11} /> : <RiArrowDownLine size={11} />}{Math.abs(cat.growth)}%
                      </span>
                      <span className="text-slate-400 text-xs">{(cat.sales/100000).toFixed(0)}L</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-light rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Demand Forecast + Supplier Radar */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="premium-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800">AI Demand Forecast</h3>
              <p className="text-slate-400 text-sm">8-week projected demand (units)</p>
            </div>
            <span className="badge-amber text-xs">AI Prediction</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={DEMAND_FORECAST}>
              <defs>
                <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="actual" stroke="#166534" strokeWidth={2.5} fill="none" name="Actual" connectNulls={false} />
              <Area type="monotone" dataKey="forecast" stroke="#3B82F6" strokeWidth={2} strokeDasharray="5 5" fill="url(#forecastGrad)" name="Forecast" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Supplier Performance */}
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-2">Supplier Performance Matrix</h3>
          <p className="text-slate-400 text-sm mb-4">KPI comparison across top suppliers</p>
          <div className="space-y-4">
            {SUPPLIER_RADAR.map(sup => {
              const overall = Math.round((sup.delivery + sup.quality + sup.price + sup.lead + sup.compliance) / 5);
              return (
                <div key={sup.supplier} className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-slate-800">{sup.supplier}</span>
                    <span className={`text-sm font-bold px-2 py-0.5 rounded-full ${overall >= 90 ? "bg-forest-100 text-brand-primary" : overall >= 80 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>{overall}/100</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 text-center text-xs">
                    {[["Delivery", sup.delivery], ["Quality", sup.quality], ["Price", sup.price], ["Lead Time", sup.lead], ["Compliance", sup.compliance]].map(([label, val]) => (
                      <div key={label as string}>
                        <div className={`font-bold text-sm ${(val as number) >= 90 ? "text-brand-primary" : (val as number) >= 80 ? "text-amber-600" : "text-red-500"}`}>{val}%</div>
                        <div className="text-slate-400">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Performance Table */}
      <div className="premium-card p-6">
        <h3 className="font-bold text-slate-800 mb-5">Category Performance Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {["Category", "Revenue", "Orders", "Avg Order Value", "Growth"].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CATEGORY_DATA.map(cat => (
                <tr key={cat.category} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 font-semibold text-slate-800">{cat.category}</td>
                  <td className="py-3 px-4 font-bold text-brand-primary">{formatCurrency(cat.sales)}</td>
                  <td className="py-3 px-4 text-slate-600">{cat.orders}</td>
                  <td className="py-3 px-4 text-slate-600">{formatCurrency(cat.sales / cat.orders)}</td>
                  <td className="py-3 px-4">
                    <span className={`flex items-center gap-1 font-bold text-sm w-fit ${cat.growth >= 0 ? "text-brand-primary" : "text-red-500"}`}>
                      {cat.growth >= 0 ? <RiArrowUpLine size={14} /> : <RiArrowDownLine size={14} />}{Math.abs(cat.growth)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
