import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import {
  RiMoneyDollarCircleLine, RiBarChartLine, RiFileListLine, RiCurrencyLine,
  RiDownloadLine, RiCheckLine, RiArrowUpLine, RiArrowDownLine, RiAddLine,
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


const MONTHLY_DATA = [
  { month: "Dec", income: 3200000, expense: 2100000 },
  { month: "Jan", income: 3120000, expense: 1980000 },
  { month: "Feb", income: 2960000, expense: 1920000 },
  { month: "Mar", income: 3840000, expense: 2400000 },
  { month: "Apr", income: 4210000, expense: 2600000 },
  { month: "May", income: 3880000, expense: 2350000 },
];

const GST_DATA = [
  { type: "CGST Collected", amount: 284000, color: "#166534" },
  { type: "SGST Collected", amount: 284000, color: "#16a34a" },
  { type: "IGST Collected", amount: 142000, color: "#F59E0B" },
  { type: "ITC Claimed", amount: -198000, color: "#3B82F6" },
];

const LEDGER_DATA = [
  { month: "Jan", debit: 1980000, credit: 3120000, balance: 1140000 },
  { month: "Feb", debit: 1920000, credit: 2960000, balance: 1040000 },
  { month: "Mar", debit: 2400000, credit: 3840000, balance: 1440000 },
  { month: "Apr", debit: 2600000, credit: 4210000, balance: 1610000 },
  { month: "May", debit: 2350000, credit: 3880000, balance: 1530000 },
];

const EXPENSE_CATEGORIES = [
  { category: "Purchase Payments", amount: 358400, pct: 45 },
  { category: "Staff Salaries", amount: 520000, pct: 30 },
  { category: "Logistics", amount: 45000, pct: 12 },
  { category: "Utilities", amount: 28500, pct: 8 },
  { category: "Misc", amount: 18000, pct: 5 },
];

export default function AccountantDashboardFull() {
  const navigate = useNavigate();
  const location = useLocation();
  const { invoices, financeRecords, salesOrders, purchaseOrders, addFinanceRecord } = useAppStore();
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [expenseModal, setExpenseModal] = useState(false);
  const [expForm, setExpForm] = useState({ category: "Utilities", description: "", amount: "", paymentMethod: "bank_transfer" });

  const path = location.pathname;
  const activeTab = path.includes("/invoices") ? "invoices"
    : path.includes("/income") ? "income"
    : path.includes("/expenses") ? "expenses"
    : path.includes("/gst") ? "gst"
    : path.includes("/ledger") ? "ledger"
    : path.includes("/pnl") ? "pnl"
    : path.includes("/balance") ? "balance"
    : path.includes("/payments") ? "payments"
    : "dashboard";

  const invoice = invoices.find(i => i.id === selectedInvoice);
  const totalIncome = financeRecords.filter(f => f.type === "income" && f.status === "completed").reduce((s, f) => s + f.amount, 0);
  const totalExpenses = financeRecords.filter(f => f.type === "expense" && f.status === "completed").reduce((s, f) => s + f.amount, 0);
  const netProfit = totalIncome - totalExpenses;
  const unpaidInvoices = invoices.filter(i => i.status === "sent" || i.status === "overdue");
  const outstanding = unpaidInvoices.reduce((s, i) => s + (i.total - i.paidAmount), 0);
  const gstPayable = GST_DATA.reduce((s, g) => s + g.amount, 0);

  const generateInvoicePDF = (inv: typeof invoice) => {
    if (!inv) return;
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(24); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods", 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text("Enterprise Multi-Vendor Platform", 15, 28);
    doc.text("Building 7, Andheri East, Mumbai 400069 | GSTIN: 27AABCS1429B1ZB", 15, 35);
    doc.setTextColor(22, 101, 52); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text("TAX INVOICE", 140, 55);
    doc.setTextColor(30, 41, 59); doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Invoice No: ${inv.invoiceNumber}`, 140, 63);
    doc.text(`Date: ${formatDate(inv.createdAt)}`, 140, 70);
    doc.text(`Due: ${formatDate(inv.dueDate)}`, 140, 77);
    doc.setFont("helvetica", "bold"); doc.setFontSize(11);
    doc.text("Bill To:", 15, 55);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10);
    doc.text(inv.partyName, 15, 63);
    if (inv.partyGstin) doc.text(`GSTIN: ${inv.partyGstin}`, 15, 70);
    doc.setFillColor(243, 244, 246); doc.rect(15, 90, 180, 10, "F");
    doc.setFont("helvetica", "bold"); doc.setFontSize(9);
    ["Description", "HSN", "Qty", "Rate", "GST%", "Total"].forEach((h, i) => doc.text(h, [18, 80, 105, 120, 145, 170][i], 97));
    doc.setFont("helvetica", "normal");
    let y = 107;
    inv.items.forEach(item => {
      doc.text(item.productName.substring(0, 30), 18, y);
      doc.text(item.hsnCode, 80, y); doc.text(String(item.quantity), 105, y);
      doc.text(`Rs.${item.unitPrice.toLocaleString()}`, 120, y);
      doc.text(`${item.gstRate}%`, 145, y); doc.text(`Rs.${item.total.toLocaleString()}`, 170, y);
      y += 10;
    });
    y += 5; doc.line(15, y, 195, y); y += 8;
    doc.text(`Subtotal: Rs.${inv.subtotal.toLocaleString()}`, 140, y); y += 8;
    if (inv.cgst > 0) { doc.text(`CGST: Rs.${inv.cgst.toLocaleString()}`, 140, y); y += 8; doc.text(`SGST: Rs.${inv.sgst.toLocaleString()}`, 140, y); y += 8; }
    if (inv.igst > 0) { doc.text(`IGST: Rs.${inv.igst.toLocaleString()}`, 140, y); y += 8; }
    doc.setFont("helvetica", "bold"); doc.setFontSize(12); doc.setTextColor(22, 101, 52);
    doc.text(`GRAND TOTAL: Rs.${inv.total.toLocaleString()}`, 130, y + 5);
    doc.setTextColor(30, 41, 59); doc.setFont("helvetica", "normal"); doc.setFontSize(9);
    doc.text("For StoreWoods Technologies Pvt. Ltd.", 15, 250);
    doc.text("Authorised Signatory", 15, 258);
    doc.setTextColor(100, 116, 139); doc.setFontSize(8);
    doc.text("GSTIN: 27AABCS1429B1ZB | Computer generated invoice. No signature required.", 15, 280);
    doc.save(`${inv.invoiceNumber}.pdf`);
    toast.success("Invoice PDF downloaded");
  };

  const downloadFinanceReport = (type: string) => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(18); doc.setFont("helvetica", "bold");
    doc.text(`StoreWoods — ${type}`, 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")} | FY 2025-26`, 15, 32);
    let y = 55;
    doc.setTextColor(30, 41, 59);
    if (type === "P&L Report") {
      doc.setFontSize(12); doc.setFont("helvetica", "bold"); doc.text("Profit & Loss Statement — FY 2025-26", 15, y); y += 10;
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      MONTHLY_DATA.forEach(m => {
        const profit = m.income - m.expense;
        doc.text(`${m.month}: Income Rs.${(m.income/100000).toFixed(1)}L | Expense Rs.${(m.expense/100000).toFixed(1)}L | Net Rs.${(profit/100000).toFixed(1)}L`, 18, y); y += 8;
      });
      y += 5;
      doc.setFont("helvetica", "bold");
      doc.text(`Total Income: Rs.${(totalIncome/100000).toFixed(1)}L | Total Expenses: Rs.${(totalExpenses/100000).toFixed(1)}L | Net Profit: Rs.${(netProfit/100000).toFixed(1)}L`, 15, y);
    } else if (type === "GST Report") {
      doc.setFontSize(12); doc.setFont("helvetica", "bold"); doc.text("GST Summary Report — May 2026", 15, y); y += 10;
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      GST_DATA.forEach(g => { doc.text(`${g.type}: Rs.${Math.abs(g.amount).toLocaleString()}`, 18, y); y += 8; });
      doc.setFont("helvetica", "bold");
      doc.text(`Net GST Payable: Rs.${gstPayable.toLocaleString()}`, 15, y + 5);
    } else {
      doc.setFontSize(12); doc.setFont("helvetica", "bold"); doc.text("Transaction Ledger — FY 2025-26", 15, y); y += 10;
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      financeRecords.slice(0, 15).forEach(r => {
        doc.text(`${r.date} | ${r.type.toUpperCase()} | ${r.category} | ${r.description.substring(0, 30)} | Rs.${r.amount.toLocaleString()}`, 15, y);
        y += 7; if (y > 265) { doc.addPage(); y = 20; }
      });
    }
    doc.save(`StoreWoods_${type.replace(/ /g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success(`${type} downloaded`);
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    addFinanceRecord({ type: "expense", category: expForm.category, description: expForm.description, amount: Number(expForm.amount), date: new Date().toISOString().split("T")[0], paymentMethod: expForm.paymentMethod, status: "completed" });
    toast.success("Expense recorded");
    setExpenseModal(false);
    setExpForm({ category: "Utilities", description: "", amount: "", paymentMethod: "bank_transfer" });
  };

  const renderTab = () => {
    if (activeTab === "invoices") {
      return (
        <div className="space-y-6">
          <PageHeader title="Invoices" subtitle="All sales and purchase invoices." />
          <div className="premium-card p-6">
            <DataTable data={invoices} searchKey="partyName" searchPlaceholder="Search invoices..."
              columns={[
                { key: "invoiceNumber", header: "Invoice #", sortable: true },
                { key: "type", header: "Type", render: r => <span className="badge-blue capitalize">{r.type}</span> },
                { key: "partyName", header: "Party" },
                { key: "total", header: "Amount", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
                { key: "paidAmount", header: "Paid", render: r => <span className="text-green-600 font-semibold">{formatCurrency(r.paidAmount as number)}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
                { key: "dueDate", header: "Due", render: r => <span className="text-slate-500 text-sm">{formatDate(r.dueDate as string)}</span> },
                { key: "id", header: "PDF", render: r => <button onClick={e => { e.stopPropagation(); setSelectedInvoice(r.id as string); }} className="text-brand-primary text-xs font-semibold hover:underline flex items-center gap-1"><RiDownloadLine size={12} />PDF</button> },
              ]} onRowClick={r => setSelectedInvoice(r.id as string)} />
          </div>
        </div>
      );
    }
    if (activeTab === "income") {
      return (
        <div className="space-y-6">
          <PageHeader title="Income Tracking" subtitle="All revenue streams and incoming payments."
            actions={<button onClick={() => downloadFinanceReport("Income Report")} className="btn-primary text-sm"><RiDownloadLine size={16} />PDF</button>} />
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-4">Income Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
                <Tooltip formatter={(v: number) => [`Rs.${(v/100000).toFixed(1)}L`, ""]} />
                <Line type="monotone" dataKey="income" stroke="#166534" strokeWidth={2.5} dot={{ fill: "#166534" }} name="Income" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="premium-card p-6">
            <DataTable data={financeRecords.filter(f => f.type === "income")} searchKey="description" searchPlaceholder="Search income..."
              columns={[
                { key: "date", header: "Date" },
                { key: "category", header: "Category" },
                { key: "description", header: "Description" },
                { key: "amount", header: "Amount", render: r => <span className="font-bold text-brand-primary">+{formatCurrency(r.amount as number)}</span> },
                { key: "paymentMethod", header: "Method", render: r => <span className="badge-blue capitalize">{(r.paymentMethod as string).replace("_", " ")}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "expenses") {
      return (
        <div className="space-y-6">
          <PageHeader title="Expense Tracking" subtitle="Operational costs and payment records."
            actions={<div className="flex gap-2"><button onClick={() => downloadFinanceReport("Expense Report")} className="btn-secondary text-sm"><RiDownloadLine size={14} />PDF</button><button onClick={() => setExpenseModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Add Expense</button></div>} />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {EXPENSE_CATEGORIES.map(ec => (
              <div key={ec.category} className="premium-card p-5">
                <div className="font-semibold text-slate-700 text-sm mb-2">{ec.category}</div>
                <div className="font-extrabold text-2xl text-brand-primary mb-2">{formatCurrency(ec.amount)}</div>
                <div className="h-2 bg-gray-100 rounded-full"><div className="h-full bg-brand-primary rounded-full" style={{ width: `${ec.pct}%` }} /></div>
                <div className="text-slate-400 text-xs mt-1">{ec.pct}% of total</div>
              </div>
            ))}
          </div>
          <div className="premium-card p-6">
            <DataTable data={financeRecords.filter(f => f.type === "expense")} searchKey="description" searchPlaceholder="Search expenses..."
              columns={[
                { key: "date", header: "Date" },
                { key: "category", header: "Category" },
                { key: "description", header: "Description" },
                { key: "amount", header: "Amount", render: r => <span className="font-bold text-red-600">-{formatCurrency(r.amount as number)}</span> },
                { key: "paymentMethod", header: "Method" },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "gst") {
      return (
        <div className="space-y-6">
          <PageHeader title="GST Reports" subtitle="GSTR-1, GSTR-3B, HSN summary."
            actions={<button onClick={() => downloadFinanceReport("GST Report")} className="btn-primary text-sm"><RiDownloadLine size={16} />Export PDF</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Net GST (May)" value={formatCurrency(Math.max(gstPayable, 0))} subtitle="After ITC" icon={<RiCurrencyLine />} color="green" />
            <StatsCard title="CGST + SGST" value={formatCurrency(568000)} subtitle="Intra-state" icon={<RiBarChartLine />} color="blue" />
            <StatsCard title="IGST" value={formatCurrency(142000)} subtitle="Inter-state" icon={<RiBarChartLine />} color="purple" />
            <StatsCard title="ITC Claimed" value={formatCurrency(198000)} subtitle="Input credit" icon={<RiFileListLine />} color="amber" />
          </div>
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-4">GST Breakdown — May 2026</h3>
            <div className="space-y-3">
              {GST_DATA.map(g => (
                <div key={g.type} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-sm">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ background: g.color }} /><span className="text-slate-600">{g.type}</span></div>
                  <span className={`font-bold ${g.amount < 0 ? "text-brand-primary" : "text-slate-800"}`}>{g.amount < 0 ? `-${formatCurrency(Math.abs(g.amount))}` : formatCurrency(g.amount)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between p-3 bg-forest-50 rounded-xl border border-forest-200 text-sm">
                <span className="font-bold text-slate-700">Net GST Payable</span>
                <span className="font-extrabold text-brand-primary">{formatCurrency(Math.max(gstPayable, 0))}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (activeTab === "ledger") {
      return (
        <div className="space-y-6">
          <PageHeader title="Transaction Ledger" subtitle="Complete debit/credit history."
            actions={<button onClick={() => downloadFinanceReport("Ledger")} className="btn-primary text-sm"><RiDownloadLine size={16} />Export PDF</button>} />
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">Monthly Ledger Summary</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={LEDGER_DATA} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
                <Tooltip formatter={(v: number) => [`Rs.${(v/100000).toFixed(1)}L`, ""]} />
                <Bar dataKey="credit" fill="#166534" radius={[4, 4, 0, 0]} name="Credit (Income)" />
                <Bar dataKey="debit" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Debit (Expense)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="premium-card p-6">
            <DataTable data={financeRecords} searchKey="description" searchPlaceholder="Search ledger..."
              columns={[
                { key: "date", header: "Date" },
                { key: "type", header: "Type", render: r => <span className={r.type === "income" ? "badge-green" : "badge-red"}>{r.type}</span> },
                { key: "category", header: "Category" },
                { key: "description", header: "Description" },
                { key: "amount", header: "Amount", render: r => <span className={`font-bold ${r.type === "income" ? "text-brand-primary" : "text-red-600"}`}>{r.type === "income" ? "+" : "-"}{formatCurrency(r.amount as number)}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "pnl") {
      return (
        <div className="space-y-6">
          <PageHeader title="Profit & Loss Report" subtitle="Monthly income, expenses, and net profit."
            actions={<button onClick={() => downloadFinanceReport("P&L Report")} className="btn-primary text-sm"><RiDownloadLine size={16} />Download PDF</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <StatsCard title="Total Income" value={formatCurrency(totalIncome)} subtitle="All completed" icon={<RiArrowUpLine />} color="green" />
            <StatsCard title="Total Expenses" value={formatCurrency(totalExpenses)} subtitle="All costs" icon={<RiArrowDownLine />} color="red" />
            <StatsCard title="Net Profit" value={formatCurrency(netProfit)} subtitle={`${((netProfit / totalIncome) * 100).toFixed(1)}% margin`} icon={<RiBarChartLine />} color="blue" />
          </div>
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">P&L — 6 Month Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={MONTHLY_DATA} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
                <Tooltip formatter={(v: number) => [`Rs.${(v/100000).toFixed(1)}L`, ""]} />
                <Bar dataKey="income" fill="#166534" radius={[4, 4, 0, 0]} name="Income" />
                <Bar dataKey="expense" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="premium-card overflow-hidden">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b">{["Month", "Income", "Expenses", "Net Profit", "Margin"].map(h => <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase">{h}</th>)}</tr></thead>
              <tbody>{MONTHLY_DATA.map(m => {
                const net = m.income - m.expense; const margin = ((net / m.income) * 100).toFixed(1);
                return <tr key={m.month} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold">{m.month}</td>
                  <td className="py-3 px-4 text-brand-primary font-bold">{formatCurrency(m.income)}</td>
                  <td className="py-3 px-4 text-red-600">{formatCurrency(m.expense)}</td>
                  <td className="py-3 px-4 font-bold text-slate-800">{formatCurrency(net)}</td>
                  <td className="py-3 px-4"><span className="badge-green">{margin}%</span></td>
                </tr>;
              })}</tbody>
            </table>
          </div>
        </div>
      );
    }
    if (activeTab === "balance") {
      const assets = [
        { name: "Cash & Bank Balances", amount: 2840000 },
        { name: "Trade Receivables", amount: outstanding },
        { name: "Inventory Value", amount: 4200000 },
        { name: "Fixed Assets", amount: 3500000 },
      ];
      const liabilities = [
        { name: "Trade Payables", amount: 1200000 },
        { name: "GST Payable", amount: Math.max(gstPayable, 0) },
        { name: "Salaries Payable", amount: 520000 },
        { name: "Loans", amount: 1800000 },
      ];
      const totalAssets = assets.reduce((s, a) => s + a.amount, 0);
      const totalLiab = liabilities.reduce((s, l) => s + l.amount, 0);
      return (
        <div className="space-y-6">
          <PageHeader title="Balance Sheet" subtitle="Financial position as of May 2026."
            actions={<button onClick={() => downloadFinanceReport("Balance Sheet")} className="btn-primary text-sm"><RiDownloadLine size={16} />PDF</button>} />
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 mb-4 text-lg">Assets</h3>
              <div className="space-y-3">{assets.map(a => <div key={a.name} className="flex justify-between p-3 bg-forest-50 rounded-lg"><span className="text-slate-700">{a.name}</span><span className="font-bold text-brand-primary">{formatCurrency(a.amount)}</span></div>)}</div>
              <div className="flex justify-between p-3 bg-brand-primary text-white rounded-lg mt-3"><span className="font-bold">Total Assets</span><span className="font-extrabold">{formatCurrency(totalAssets)}</span></div>
            </div>
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 mb-4 text-lg">Liabilities & Equity</h3>
              <div className="space-y-3">{liabilities.map(l => <div key={l.name} className="flex justify-between p-3 bg-red-50 rounded-lg"><span className="text-slate-700">{l.name}</span><span className="font-bold text-red-600">{formatCurrency(l.amount)}</span></div>)}</div>
              <div className="flex justify-between p-3 bg-gray-100 rounded-lg mt-3"><span className="font-bold text-slate-700">Net Worth / Equity</span><span className="font-extrabold text-brand-primary">{formatCurrency(totalAssets - totalLiab)}</span></div>
              <div className="flex justify-between p-3 bg-brand-secondary text-white rounded-lg mt-2"><span className="font-bold">Total Liab + Equity</span><span className="font-extrabold">{formatCurrency(totalAssets)}</span></div>
            </div>
          </div>
        </div>
      );
    }
    if (activeTab === "payments") {
      return (
        <div className="space-y-6">
          <PageHeader title="Payments" subtitle="Received and outgoing payment tracking." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Received" value={formatCurrency(financeRecords.filter(f => f.type === "income" && f.status === "completed").reduce((s, f) => s + f.amount, 0))} subtitle="Completed" icon={<RiArrowUpLine />} color="green" />
            <StatsCard title="Paid Out" value={formatCurrency(financeRecords.filter(f => f.type === "expense" && f.status === "completed").reduce((s, f) => s + f.amount, 0))} subtitle="Completed" icon={<RiArrowDownLine />} color="red" />
            <StatsCard title="Outstanding" value={formatCurrency(outstanding)} subtitle={`${unpaidInvoices.length} invoices`} icon={<RiCurrencyLine />} color="amber" />
            <StatsCard title="Pending" value={formatCurrency(financeRecords.filter(f => f.status === "pending").reduce((s, f) => s + f.amount, 0))} subtitle="To process" icon={<RiMoneyDollarCircleLine />} color="purple" />
          </div>
          <div className="premium-card p-6">
            <DataTable data={financeRecords} searchKey="description" searchPlaceholder="Search payments..."
              columns={[
                { key: "date", header: "Date" },
                { key: "type", header: "Type", render: r => <span className={r.type === "income" ? "badge-green" : "badge-red"}>{r.type}</span> },
                { key: "description", header: "Description" },
                { key: "amount", header: "Amount", render: r => <span className={`font-bold ${r.type === "income" ? "text-brand-primary" : "text-red-600"}`}>{r.type === "income" ? "+" : "-"}{formatCurrency(r.amount as number)}</span> },
                { key: "paymentMethod", header: "Method", render: r => <span className="badge-blue capitalize text-xs">{(r.paymentMethod as string).replace("_", " ")}</span> },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              ]} />
          </div>
        </div>
      );
    }

    // Default dashboard
    return (
      <div className="space-y-8">
        <PageHeader title="Finance & Accounts" subtitle="Invoices, GST, P&L, ledger, and balance sheet."
          actions={
            <div className="flex gap-2">
              <button onClick={() => downloadFinanceReport("Ledger")} className="btn-secondary text-sm"><RiDownloadLine size={14} />Ledger PDF</button>
              <button onClick={() => downloadFinanceReport("P&L Report")} className="btn-primary text-sm"><RiDownloadLine size={14} />P&L PDF</button>
            </div>
          } />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Income" value={formatCurrency(totalIncome)} subtitle="Completed" icon={<RiMoneyDollarCircleLine />} color="green" trend={{ value: 14, label: "vs last month" }} onClick={() => navigate("/dashboard/accounts/income")} />
          <StatsCard title="Total Expenses" value={formatCurrency(totalExpenses)} subtitle="Costs" icon={<RiArrowDownLine />} color="red" onClick={() => navigate("/dashboard/accounts/expenses")} />
          <StatsCard title="Net Profit" value={formatCurrency(netProfit)} subtitle="Margin" icon={<RiArrowUpLine />} color="blue" trend={{ value: 9, label: "growth" }} onClick={() => navigate("/dashboard/accounts/pnl")} />
          <StatsCard title="Outstanding" value={formatCurrency(outstanding)} subtitle={`${unpaidInvoices.length} unpaid`} icon={<RiCurrencyLine />} color="amber" onClick={() => navigate("/dashboard/accounts/invoices")} />
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">P&L — Income vs Expenses</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={MONTHLY_DATA} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
                <Tooltip formatter={(v: number) => [`Rs.${(v/100000).toFixed(1)}L`, ""]} />
                <Bar dataKey="income" fill="#166534" radius={[4, 4, 0, 0]} name="Income" />
                <Bar dataKey="expense" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-4">GST Summary (May)</h3>
            <div className="space-y-3">
              {GST_DATA.map(g => (
                <div key={g.type} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-sm">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ background: g.color }} /><span className="text-slate-600">{g.type}</span></div>
                  <span className={`font-bold ${g.amount < 0 ? "text-brand-primary" : "text-slate-800"}`}>{g.amount < 0 ? `-${formatCurrency(Math.abs(g.amount))}` : formatCurrency(g.amount)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between p-3 bg-forest-50 rounded-xl border border-forest-200 text-sm">
                <span className="font-bold text-slate-700">Net Payable</span>
                <span className="font-extrabold text-brand-primary">{formatCurrency(Math.max(gstPayable, 0))}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-4">Recent Invoices</h3>
          <DataTable data={invoices} searchKey="partyName" searchPlaceholder="Search..."
            columns={[
              { key: "invoiceNumber", header: "Invoice #" },
              { key: "type", header: "Type", render: r => <span className="badge-blue capitalize">{r.type}</span> },
              { key: "partyName", header: "Party" },
              { key: "total", header: "Amount", render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
              { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              { key: "id", header: "PDF", render: r => <button onClick={e => { e.stopPropagation(); setSelectedInvoice(r.id as string); }} className="text-brand-primary text-xs font-semibold hover:underline"><RiDownloadLine size={12} /></button> },
            ]} onRowClick={r => setSelectedInvoice(r.id as string)} />
        </div>
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-4">Transaction Ledger</h3>
          <DataTable data={financeRecords} searchKey="description" searchPlaceholder="Search transactions..."
            columns={[
              { key: "date", header: "Date" },
              { key: "type", header: "Type", render: r => <span className={r.type === "income" ? "badge-green" : "badge-red"}>{r.type}</span> },
              { key: "category", header: "Category" },
              { key: "description", header: "Description" },
              { key: "amount", header: "Amount", render: r => <span className={`font-bold ${r.type === "income" ? "text-brand-primary" : "text-red-600"}`}>{r.type === "income" ? "+" : "-"}{formatCurrency(r.amount as number)}</span> },
              { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
            ]} />
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout>
      {renderTab()}

      {/* Invoice PDF Modal */}
      {invoice && (
        <Modal isOpen={!!selectedInvoice} onClose={() => setSelectedInvoice(null)} title={invoice.invoiceNumber} subtitle={`${invoice.type.toUpperCase()} — ${invoice.partyName}`} size="xl"
          footer={<><button onClick={() => setSelectedInvoice(null)} className="btn-secondary text-sm">Close</button><button onClick={() => generateInvoicePDF(invoice)} className="btn-primary text-sm"><RiDownloadLine size={16} />Download PDF</button></>}>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Date</div><div className="font-semibold">{formatDate(invoice.createdAt)}</div></div>
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Due Date</div><div className="font-semibold">{formatDate(invoice.dueDate)}</div></div>
              <div className="p-3 bg-gray-50 rounded-lg"><div className="text-xs text-slate-400">Status</div><span className={getStatusColor(invoice.status)}>{invoice.status}</span></div>
            </div>
            {invoice.partyGstin && <div className="p-3 bg-gray-50 rounded-lg text-sm"><span className="text-slate-400">GSTIN: </span><span className="font-mono font-semibold">{invoice.partyGstin}</span></div>}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50"><th className="text-left p-2 text-xs text-slate-500">Item</th><th className="text-right p-2 text-xs text-slate-500">Qty</th><th className="text-right p-2 text-xs text-slate-500">Rate</th><th className="text-right p-2 text-xs text-slate-500">GST%</th><th className="text-right p-2 text-xs text-slate-500">Total</th></tr></thead>
                <tbody>{invoice.items.map(item => (<tr key={item.id} className="border-b border-gray-50"><td className="p-2">{item.productName}</td><td className="p-2 text-right">{item.quantity}</td><td className="p-2 text-right">{formatCurrency(item.unitPrice)}</td><td className="p-2 text-right">{item.gstRate}%</td><td className="p-2 text-right font-bold">{formatCurrency(item.total)}</td></tr>))}</tbody>
              </table>
            </div>
            <div className="p-4 bg-forest-50 rounded-xl space-y-1 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(invoice.subtotal)}</span></div>
              {invoice.cgst > 0 && <><div className="flex justify-between"><span>CGST</span><span>{formatCurrency(invoice.cgst)}</span></div><div className="flex justify-between"><span>SGST</span><span>{formatCurrency(invoice.sgst)}</span></div></>}
              {invoice.igst > 0 && <div className="flex justify-between"><span>IGST</span><span>{formatCurrency(invoice.igst)}</span></div>}
              <div className="flex justify-between pt-2 border-t border-forest-200 font-bold text-brand-primary text-base"><span>Grand Total</span><span>{formatCurrency(invoice.total)}</span></div>
              <div className="flex justify-between text-green-600 font-semibold"><span>Paid</span><span>{formatCurrency(invoice.paidAmount)}</span></div>
              {invoice.total - invoice.paidAmount > 0 && <div className="flex justify-between text-red-600 font-semibold"><span>Balance Due</span><span>{formatCurrency(invoice.total - invoice.paidAmount)}</span></div>}
            </div>
          </div>
        </Modal>
      )}

      {/* Add Expense Modal */}
      <Modal isOpen={expenseModal} onClose={() => setExpenseModal(false)} title="Record Expense">
        <form onSubmit={handleAddExpense} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
            <select value={expForm.category} onChange={e => setExpForm({...expForm, category: e.target.value})} className="input-field">
              {["Utilities", "Salaries", "Logistics", "Purchase Payments", "Marketing", "Maintenance", "Misc"].map(c => <option key={c}>{c}</option>)}</select></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Description *</label>
            <input required value={expForm.description} onChange={e => setExpForm({...expForm, description: e.target.value})} className="input-field" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Amount (Rs.) *</label>
            <input required type="number" min="1" value={expForm.amount} onChange={e => setExpForm({...expForm, amount: e.target.value})} className="input-field" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Payment Method</label>
            <select value={expForm.paymentMethod} onChange={e => setExpForm({...expForm, paymentMethod: e.target.value})} className="input-field">
              <option value="bank_transfer">Bank Transfer</option><option value="cash">Cash</option><option value="upi">UPI</option><option value="cheque">Cheque</option></select></div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Record Expense</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
