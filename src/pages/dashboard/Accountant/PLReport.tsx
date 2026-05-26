import { motion } from "framer-motion";
import { RiBarChartLine, RiArrowUpLine, RiArrowDownLine, RiMoneyDollarCircleLine, RiFileListLine } from "react-icons/ri";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const PNL_DATA = [
  { month: "Jul 25", revenue: 2840000, cogs: 1820000, gross: 1020000, opex: 620000, net: 400000 },
  { month: "Aug 25", revenue: 3120000, cogs: 2000000, gross: 1120000, opex: 650000, net: 470000 },
  { month: "Sep 25", revenue: 2960000, cogs: 1890000, gross: 1070000, opex: 640000, net: 430000 },
  { month: "Oct 25", revenue: 3840000, cogs: 2450000, gross: 1390000, opex: 720000, net: 670000 },
  { month: "Nov 25", revenue: 4210000, cogs: 2690000, gross: 1520000, opex: 780000, net: 740000 },
  { month: "Dec 25", revenue: 3800000, cogs: 2430000, gross: 1370000, opex: 710000, net: 660000 },
  { month: "Jan 26", revenue: 3120000, cogs: 1980000, gross: 1140000, opex: 680000, net: 460000 },
  { month: "Feb 26", revenue: 2960000, cogs: 1890000, gross: 1070000, opex: 660000, net: 410000 },
  { month: "Mar 26", revenue: 3840000, cogs: 2450000, gross: 1390000, opex: 730000, net: 660000 },
  { month: "Apr 26", revenue: 4210000, cogs: 2690000, gross: 1520000, opex: 800000, net: 720000 },
  { month: "May 26", revenue: 3880000, cogs: 2480000, gross: 1400000, opex: 760000, net: 640000 },
];

const EXPENSE_CATEGORIES = [
  { category: "Cost of Goods Sold", amount: 2480000, pct: 63.9 },
  { category: "Salaries & Benefits", amount: 380000, pct: 9.8 },
  { category: "Warehouse & Logistics", amount: 180000, pct: 4.6 },
  { category: "Marketing & Sales", amount: 95000, pct: 2.4 },
  { category: "Technology & Software", amount: 48000, pct: 1.2 },
  { category: "Admin & Overhead", amount: 57000, pct: 1.5 },
];

export default function PLReport() {
  const navigate = useNavigate();
  const { financeRecords } = useAppStore();

  const latestMonth = PNL_DATA[PNL_DATA.length - 1];
  const prevMonth = PNL_DATA[PNL_DATA.length - 2];
  const revenueGrowth = ((latestMonth.revenue - prevMonth.revenue) / prevMonth.revenue * 100).toFixed(1);
  const profitMargin = ((latestMonth.net / latestMonth.revenue) * 100).toFixed(1);

  return (
    <DashboardLayout>
      <PageHeader title="Profit & Loss Report" subtitle="Comprehensive income statement and profitability analysis."
        breadcrumb={[{ label: "Finance", onClick: () => navigate("/dashboard/accounts") }, { label: "P&L Report" }]} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Revenue (May)" value={formatCurrency(latestMonth.revenue)} subtitle={`${revenueGrowth}% vs April`} icon={<RiMoneyDollarCircleLine />} color="green" trend={{ value: Number(revenueGrowth), label: "vs last month" }} />
        <StatsCard title="Gross Profit" value={formatCurrency(latestMonth.gross)} subtitle={`${((latestMonth.gross / latestMonth.revenue) * 100).toFixed(1)}% margin`} icon={<RiArrowUpLine />} color="blue" />
        <StatsCard title="Net Profit" value={formatCurrency(latestMonth.net)} subtitle={`${profitMargin}% net margin`} icon={<RiBarChartLine />} color="purple" trend={{ value: 8, label: "growth" }} />
        <StatsCard title="Operating Expenses" value={formatCurrency(latestMonth.opex)} subtitle="OPEX this month" icon={<RiArrowDownLine />} color="amber" />
      </div>

      {/* P&L Trend Chart */}
      <div className="premium-card p-6 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-slate-800">Revenue, Gross & Net Profit — 11 Months</h3>
            <p className="text-slate-400 text-sm">Full income statement trend</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={PNL_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
            <Tooltip formatter={(v: number) => [`₹${(v/100000).toFixed(1)}L`, ""]} />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#166534" strokeWidth={2.5} dot={false} name="Revenue" />
            <Line type="monotone" dataKey="gross" stroke="#3B82F6" strokeWidth={2} dot={false} name="Gross Profit" />
            <Line type="monotone" dataKey="net" stroke="#F59E0B" strokeWidth={2} dot={false} name="Net Profit" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* P&L Statement Table */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5">Income Statement — May 2026</h3>
          <div className="space-y-2">
            {[
              { label: "Revenue from Sales", value: latestMonth.revenue, type: "income" },
              { label: "Cost of Goods Sold", value: -latestMonth.cogs, type: "expense" },
              { label: "Gross Profit", value: latestMonth.gross, type: "total", bold: true },
              { label: "Operating Expenses", value: -latestMonth.opex, type: "expense" },
              { label: "EBIT", value: latestMonth.gross - latestMonth.opex, type: "total" },
              { label: "Tax (25%)", value: -((latestMonth.gross - latestMonth.opex) * 0.25), type: "expense" },
              { label: "Net Profit After Tax", value: latestMonth.net, type: "net", bold: true },
            ].map((row, i) => (
              <div key={i} className={`flex justify-between p-3 rounded-xl text-sm ${row.type === "net" ? "bg-forest-50 border border-forest-200" : row.bold ? "bg-gray-50" : ""}`}>
                <span className={`${row.bold ? "font-bold text-slate-800" : "text-slate-600"}`}>{row.label}</span>
                <span className={`font-bold ${row.value >= 0 ? "text-brand-primary" : "text-red-600"}`}>
                  {row.value >= 0 ? "" : "-"}{formatCurrency(Math.abs(row.value))}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5">Expense Breakdown</h3>
          <div className="space-y-3">
            {EXPENSE_CATEGORIES.map(cat => (
              <div key={cat.category}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-600">{cat.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-xs">{cat.pct}%</span>
                    <span className="font-semibold text-slate-800">{formatCurrency(cat.amount)}</span>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-primary rounded-full" style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
