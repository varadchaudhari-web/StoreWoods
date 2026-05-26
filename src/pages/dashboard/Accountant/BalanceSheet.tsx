import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const ASSETS = [
  { category: "Current Assets", items: [
    { label: "Cash & Bank Balances", amount: 3842000 },
    { label: "Accounts Receivable", amount: 1240000 },
    { label: "Inventory — Stock Value", amount: 8640000 },
    { label: "Prepaid Expenses", amount: 145000 },
    { label: "Other Current Assets", amount: 210000 },
  ]},
  { category: "Non-Current Assets", items: [
    { label: "Property & Equipment (Net)", amount: 12400000 },
    { label: "Intangible Assets (Software)", amount: 840000 },
    { label: "Long-term Investments", amount: 2000000 },
    { label: "Security Deposits", amount: 480000 },
  ]},
];

const LIABILITIES = [
  { category: "Current Liabilities", items: [
    { label: "Accounts Payable", amount: 1820000 },
    { label: "GST Payable (Net)", amount: 512000 },
    { label: "Salaries Payable", amount: 380000 },
    { label: "Short-term Loans", amount: 800000 },
    { label: "Other Current Liabilities", amount: 125000 },
  ]},
  { category: "Non-Current Liabilities", items: [
    { label: "Long-term Bank Loans", amount: 5000000 },
    { label: "Deferred Tax Liability", amount: 240000 },
  ]},
];

const EQUITY = [
  { label: "Paid-up Share Capital", amount: 5000000 },
  { label: "Securities Premium", amount: 8000000 },
  { label: "Retained Earnings", amount: 4120000 },
  { label: "Current Year Profit", amount: 800000 },
];

export default function BalanceSheet() {
  const navigate = useNavigate();

  const totalAssets = ASSETS.reduce((s, g) => s + g.items.reduce((ss, i) => ss + i.amount, 0), 0);
  const totalLiabilities = LIABILITIES.reduce((s, g) => s + g.items.reduce((ss, i) => ss + i.amount, 0), 0);
  const totalEquity = EQUITY.reduce((s, i) => s + i.amount, 0);
  const totalLiabEquity = totalLiabilities + totalEquity;

  return (
    <DashboardLayout>
      <PageHeader title="Balance Sheet" subtitle="Assets, liabilities, and equity as of May 31, 2026."
        breadcrumb={[{ label: "Finance", onClick: () => navigate("/dashboard/accounts") }, { label: "Balance Sheet" }]} />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Assets", value: totalAssets, color: "text-brand-primary bg-forest-50 border-forest-200" },
          { label: "Total Liabilities", value: totalLiabilities, color: "text-red-600 bg-red-50 border-red-200" },
          { label: "Total Equity", value: totalEquity, color: "text-blue-600 bg-blue-50 border-blue-200" },
        ].map(s => (
          <div key={s.label} className={`p-5 rounded-2xl border ${s.color}`}>
            <div className="text-sm font-semibold text-slate-500 mb-2">{s.label}</div>
            <div className={`text-2xl font-extrabold font-display ${s.color.split(" ")[0]}`}>{formatCurrency(s.value)}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Assets */}
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5 text-lg">Assets</h3>
          {ASSETS.map(group => (
            <div key={group.category} className="mb-6">
              <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-3">{group.category}</h4>
              <div className="space-y-2">
                {group.items.map(item => (
                  <div key={item.label} className="flex justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors text-sm">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="font-semibold text-slate-800">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between p-3 bg-forest-50 rounded-xl text-sm border-t border-forest-200">
                  <span className="font-bold text-slate-700">Subtotal — {group.category}</span>
                  <span className="font-extrabold text-brand-primary">{formatCurrency(group.items.reduce((s, i) => s + i.amount, 0))}</span>
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-between p-4 bg-brand-primary text-white rounded-xl mt-4">
            <span className="font-bold">TOTAL ASSETS</span>
            <span className="font-extrabold">{formatCurrency(totalAssets)}</span>
          </div>
        </div>

        {/* Liabilities & Equity */}
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-5 text-lg">Liabilities & Equity</h3>
          {LIABILITIES.map(group => (
            <div key={group.category} className="mb-6">
              <h4 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-3">{group.category}</h4>
              <div className="space-y-2">
                {group.items.map(item => (
                  <div key={item.label} className="flex justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors text-sm">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="font-semibold text-slate-800">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between p-3 bg-red-50 rounded-xl text-sm border-t border-red-100">
                  <span className="font-bold text-slate-700">Subtotal — {group.category}</span>
                  <span className="font-extrabold text-red-600">{formatCurrency(group.items.reduce((s, i) => s + i.amount, 0))}</span>
                </div>
              </div>
            </div>
          ))}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Shareholders' Equity</h4>
            <div className="space-y-2">
              {EQUITY.map(item => (
                <div key={item.label} className="flex justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors text-sm">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-semibold text-slate-800">{formatCurrency(item.amount)}</span>
                </div>
              ))}
              <div className="flex justify-between p-3 bg-blue-50 rounded-xl text-sm border-t border-blue-100">
                <span className="font-bold text-slate-700">Total Equity</span>
                <span className="font-extrabold text-blue-600">{formatCurrency(totalEquity)}</span>
              </div>
            </div>
          </div>
          <div className="flex justify-between p-4 bg-brand-secondary text-white rounded-xl mt-4">
            <span className="font-bold">TOTAL LIABILITIES + EQUITY</span>
            <span className="font-extrabold">{formatCurrency(totalLiabEquity)}</span>
          </div>
          <div className={`mt-3 p-3 rounded-xl text-center text-sm font-semibold ${Math.abs(totalAssets - totalLiabEquity) < 1 ? "bg-forest-50 text-brand-primary" : "bg-amber-50 text-amber-700"}`}>
            {Math.abs(totalAssets - totalLiabEquity) < 1 ? "Balance Sheet Balances" : "Balance Sheet Check Needed"}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
