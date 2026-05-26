import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { RiCurrencyLine, RiDownloadLine, RiBarChartLine, RiFileListLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom";

const GST_MONTHS = [
  { month: "Jan 26", taxable: 3120000, cgst: 140000, sgst: 140000, igst: 60000, itc: 98000, net: 242000 },
  { month: "Feb 26", taxable: 2960000, cgst: 133000, sgst: 133000, igst: 54000, itc: 92000, net: 228000 },
  { month: "Mar 26", taxable: 3840000, cgst: 173000, sgst: 173000, igst: 70000, itc: 120000, net: 296000 },
  { month: "Apr 26", taxable: 4210000, cgst: 190000, sgst: 190000, igst: 76000, itc: 134000, net: 322000 },
  { month: "May 26", taxable: 3880000, cgst: 175000, sgst: 175000, igst: 71000, itc: 122000, net: 299000 },
];

const HSN_SUMMARY = [
  { hsn: "85287100", desc: "LCD/LED TVs", taxableValue: 1840000, cgst: 165600, sgst: 165600, igst: 0, total: 331200 },
  { hsn: "84714900", desc: "Laptops / Notebooks", taxableValue: 1260000, cgst: 113400, sgst: 113400, igst: 0, total: 226800 },
  { hsn: "84509000", desc: "Washing Machines", taxableValue: 780000, cgst: 70200, sgst: 70200, igst: 0, total: 140400 },
  { hsn: "94012090", desc: "Office Furniture", taxableValue: 540000, cgst: 48600, sgst: 48600, igst: 0, total: 97200 },
  { hsn: "15179010", desc: "Edible Oils", taxableValue: 320000, cgst: 8000, sgst: 8000, igst: 0, total: 16000 },
];

export default function GSTReports() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"summary" | "gstr1" | "gstr3b">("summary");

  const latestMonth = GST_MONTHS[GST_MONTHS.length - 1];
  const totalNet = GST_MONTHS.reduce((s, m) => s + m.net, 0);
  const totalITC = GST_MONTHS.reduce((s, m) => s + m.itc, 0);

  const downloadGSTR = (type: string) => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 35, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text(`${type} Report`, 15, 22);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`StoreWoods Technologies | GSTIN: 27AABCS1429B1ZB | Period: May 2026`, 15, 30);
    doc.setTextColor(30, 41, 59); doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("HSN-wise Summary", 15, 55);
    let y = 70;
    HSN_SUMMARY.forEach(h => {
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      doc.text(`${h.hsn} — ${h.desc}`, 15, y);
      doc.text(`Taxable: Rs.${h.taxableValue.toLocaleString()}`, 110, y);
      doc.text(`GST: Rs.${h.total.toLocaleString()}`, 170, y);
      y += 10;
    });
    doc.setTextColor(22, 101, 52); doc.setFont("helvetica", "bold"); doc.setFontSize(12);
    doc.text(`Net GST Payable for May 2026: Rs.${latestMonth.net.toLocaleString()}`, 15, y + 15);
    doc.save(`${type}_May_2026.pdf`);
    toast.success(`${type} report downloaded`);
  };

  return (
    <DashboardLayout>
      <PageHeader title="GST Reports" subtitle="GSTR-1, GSTR-3B, HSN summary, and ITC claims."
        actions={
          <div className="flex gap-2">
            <button onClick={() => downloadGSTR("GSTR-1")} className="btn-secondary text-sm"><RiDownloadLine size={14} />GSTR-1 PDF</button>
            <button onClick={() => downloadGSTR("GSTR-3B")} className="btn-primary text-sm"><RiDownloadLine size={14} />GSTR-3B PDF</button>
          </div>
        }
        breadcrumb={[{ label: "Finance", onClick: () => navigate("/dashboard/accounts") }, { label: "GST Reports" }]} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Net GST (May)" value={formatCurrency(latestMonth.net)} subtitle="After ITC" icon={<RiCurrencyLine />} color="green" />
        <StatsCard title="CGST + SGST" value={formatCurrency(latestMonth.cgst + latestMonth.sgst)} subtitle="Intra-state" icon={<RiBarChartLine />} color="blue" />
        <StatsCard title="IGST" value={formatCurrency(latestMonth.igst)} subtitle="Inter-state" icon={<RiBarChartLine />} color="purple" />
        <StatsCard title="ITC Claimed" value={formatCurrency(totalITC)} subtitle="Year to date" icon={<RiFileListLine />} color="amber" />
      </div>

      {/* GST Trend Chart */}
      <div className="premium-card p-6 mb-8">
        <h3 className="font-bold text-slate-800 mb-5">Monthly GST Liability vs ITC</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={GST_MONTHS} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
            <Tooltip formatter={(v: number) => [`₹${(v/1000).toFixed(0)}K`, ""]} />
            <Bar dataKey="net" fill="#166534" radius={[4, 4, 0, 0]} name="Net GST Payable" />
            <Bar dataKey="itc" fill="#F59E0B" radius={[4, 4, 0, 0]} name="ITC Claimed" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* HSN Summary */}
      <div className="premium-card p-6 mb-8">
        <h3 className="font-bold text-slate-800 mb-5">HSN-wise Tax Summary — May 2026</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                {["HSN Code", "Description", "Taxable Value", "CGST", "SGST", "IGST", "Total GST"].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HSN_SUMMARY.map(row => (
                <tr key={row.hsn} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 font-mono text-brand-primary font-semibold">{row.hsn}</td>
                  <td className="py-3 px-4 text-slate-700">{row.desc}</td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{formatCurrency(row.taxableValue)}</td>
                  <td className="py-3 px-4">{formatCurrency(row.cgst)}</td>
                  <td className="py-3 px-4">{formatCurrency(row.sgst)}</td>
                  <td className="py-3 px-4">{row.igst > 0 ? formatCurrency(row.igst) : "—"}</td>
                  <td className="py-3 px-4 font-bold text-brand-primary">{formatCurrency(row.total)}</td>
                </tr>
              ))}
              <tr className="bg-forest-50">
                <td colSpan={2} className="py-3 px-4 font-bold text-slate-800">TOTAL</td>
                <td className="py-3 px-4 font-bold text-brand-primary">{formatCurrency(HSN_SUMMARY.reduce((s, r) => s + r.taxableValue, 0))}</td>
                <td className="py-3 px-4 font-bold text-brand-primary">{formatCurrency(HSN_SUMMARY.reduce((s, r) => s + r.cgst, 0))}</td>
                <td className="py-3 px-4 font-bold text-brand-primary">{formatCurrency(HSN_SUMMARY.reduce((s, r) => s + r.sgst, 0))}</td>
                <td className="py-3 px-4 font-bold text-brand-primary">—</td>
                <td className="py-3 px-4 font-bold text-brand-primary">{formatCurrency(HSN_SUMMARY.reduce((s, r) => s + r.total, 0))}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
