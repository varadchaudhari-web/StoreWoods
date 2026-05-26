import { useState } from "react";
import { motion } from "framer-motion";
import { RiFileListLine, RiAddLine, RiCheckLine, RiSendPlaneLine, RiMoneyDollarCircleLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { generateId } from "@/lib/utils";

interface Quotation {
  id: string; quoteNumber: string; customerName: string; customerId: string; items: { productName: string; qty: number; unitPrice: number; total: number }[];
  subtotal: number; total: number; validUntil: string; status: "draft" | "sent" | "accepted" | "rejected" | "expired"; createdAt: string;
}

const INITIAL_QUOTES: Quotation[] = [
  { id: "q_001", quoteNumber: "QT2605001", customerName: "Global Tech Solutions", customerId: "cust_001", items: [{ productName: "Samsung 4K TV 55\"", qty: 5, unitPrice: 52999, total: 264995 }], subtotal: 264995, total: 312694, validUntil: "2026-06-10", status: "sent", createdAt: "2026-05-20T09:00:00" },
  { id: "q_002", quoteNumber: "QT2605002", customerName: "Fashion Forward Pvt Ltd", customerId: "cust_002", items: [{ productName: "HP Pavilion Laptop", qty: 3, unitPrice: 67499, total: 202497 }], subtotal: 202497, total: 238946, validUntil: "2026-06-05", status: "accepted", createdAt: "2026-05-18T10:30:00" },
  { id: "q_003", quoteNumber: "QT2605003", customerName: "Sunshine Enterprises", customerId: "cust_003", items: [{ productName: "LG Refrigerator 450L", qty: 10, unitPrice: 43499, total: 434990 }], subtotal: 434990, total: 513287, validUntil: "2026-06-15", status: "draft", createdAt: "2026-05-26T08:00:00" },
];

export default function QuotationsPage() {
  const { customers, products } = useAppStore();
  const [quotes, setQuotes] = useState<Quotation[]>(INITIAL_QUOTES);
  const [modal, setModal] = useState(false);
  const [viewModal, setViewModal] = useState<{ open: boolean; quote?: Quotation }>({ open: false });
  const [form, setForm] = useState({ customerId: "", productId: "", qty: "1", discountPercent: "0", validDays: "15" });

  const draftCount = quotes.filter(q => q.status === "draft").length;
  const sentCount = quotes.filter(q => q.status === "sent").length;
  const acceptedCount = quotes.filter(q => q.status === "accepted").length;
  const totalValue = quotes.filter(q => ["sent", "accepted"].includes(q.status)).reduce((s, q) => s + q.total, 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customers.find(c => c.id === form.customerId);
    const product = products.find(p => p.id === form.productId);
    if (!customer || !product) { toast.error("Select customer and product"); return; }
    const qty = Number(form.qty), disc = Number(form.discountPercent);
    const unitPrice = product.sellingPrice * (1 - disc / 100);
    const subtotal = unitPrice * qty;
    const gst = (subtotal * product.gstRate) / 100;
    const total = subtotal + gst;
    const validUntil = new Date(Date.now() + Number(form.validDays) * 86400000).toISOString().split("T")[0];
    const newQuote: Quotation = {
      id: generateId("q"), quoteNumber: `QT${Date.now().toString().slice(-8)}`, customerName: customer.name, customerId: customer.id,
      items: [{ productName: product.name, qty, unitPrice, total: unitPrice * qty }],
      subtotal, total, validUntil, status: "draft", createdAt: new Date().toISOString(),
    };
    setQuotes(prev => [...prev, newQuote]);
    toast.success(`Quotation ${newQuote.quoteNumber} created`);
    setModal(false);
  };

  const sendQuote = (id: string) => {
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, status: "sent" } : q));
    toast.success("Quotation sent to customer");
  };

  const acceptQuote = (id: string) => {
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, status: "accepted" } : q));
    toast.success("Quotation accepted — convert to order");
  };

  return (
    <DashboardLayout>
      <PageHeader title="Quotations" subtitle="Create, send, and track customer quotations."
        actions={<button onClick={() => setModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />New Quotation</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Draft" value={draftCount} subtitle="Pending send" icon={<RiFileListLine />} color="amber" />
        <StatsCard title="Sent" value={sentCount} subtitle="Awaiting customer" icon={<RiSendPlaneLine />} color="blue" />
        <StatsCard title="Accepted" value={acceptedCount} subtitle="Won quotations" icon={<RiCheckLine />} color="green" />
        <StatsCard title="Pipeline Value" value={formatCurrency(totalValue)} subtitle="Sent + accepted" icon={<RiMoneyDollarCircleLine />} color="purple" />
      </div>

      {/* Quote Cards */}
      <div className="grid lg:grid-cols-3 gap-4 mb-8">
        {quotes.map((quote, i) => (
          <motion.div key={quote.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="premium-card p-5 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setViewModal({ open: true, quote })}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-bold text-slate-800 text-sm">{quote.quoteNumber}</div>
                <div className="text-slate-400 text-xs mt-0.5">{quote.customerName}</div>
              </div>
              <span className={getStatusColor(quote.status)}>{quote.status}</span>
            </div>
            <div className="font-extrabold text-brand-primary text-xl mb-3">{formatCurrency(quote.total)}</div>
            <div className="text-xs text-slate-400 mb-3">Valid until: {quote.validUntil}</div>
            {quote.status === "draft" && (
              <button onClick={e => { e.stopPropagation(); sendQuote(quote.id); }} className="btn-primary w-full justify-center py-2 text-xs">
                <RiSendPlaneLine size={12} />Send to Customer
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Table */}
      <div className="premium-card p-6">
        <DataTable data={quotes} searchKey="customerName" searchPlaceholder="Search quotations..."
          onRowClick={row => setViewModal({ open: true, quote: quotes.find(q => q.id === row.id) })}
          columns={[
            { key: "quoteNumber", header: "Quote #", sortable: true },
            { key: "customerName", header: "Customer", sortable: true },
            { key: "createdAt", header: "Created", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
            { key: "validUntil", header: "Valid Until" },
            { key: "total", header: "Total", sortable: true, render: r => <span className="font-bold text-brand-primary">{formatCurrency(r.total as number)}</span> },
            { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
            { key: "id", header: "Actions", render: r => (
              <div className="flex gap-2">
                {r.status === "draft" && <button onClick={e => { e.stopPropagation(); sendQuote(r.id as string); }} className="text-blue-600 text-xs font-semibold hover:underline">Send</button>}
                {r.status === "sent" && <button onClick={e => { e.stopPropagation(); acceptQuote(r.id as string); }} className="text-brand-primary text-xs font-semibold hover:underline">Accept</button>}
              </div>
            )},
          ]} />
      </div>

      {/* View Modal */}
      {viewModal.quote && (
        <Modal isOpen={viewModal.open} onClose={() => setViewModal({ open: false })} title={viewModal.quote.quoteNumber} subtitle={viewModal.quote.customerName} size="lg">
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <div className="p-3 bg-gray-50 rounded-xl"><div className="text-xs text-slate-400">Status</div><span className={getStatusColor(viewModal.quote.status)}>{viewModal.quote.status}</span></div>
              <div className="p-3 bg-gray-50 rounded-xl"><div className="text-xs text-slate-400">Total</div><div className="font-bold text-brand-primary">{formatCurrency(viewModal.quote.total)}</div></div>
              <div className="p-3 bg-gray-50 rounded-xl"><div className="text-xs text-slate-400">Valid Until</div><div className="font-semibold">{viewModal.quote.validUntil}</div></div>
            </div>
            <div>
              <div className="font-semibold text-slate-700 mb-2 text-sm">Items</div>
              {viewModal.quote.items.map((item, i) => (
                <div key={i} className="flex justify-between p-3 bg-gray-50 rounded-xl mb-2">
                  <span className="text-slate-700">{item.productName} × {item.qty}</span>
                  <span className="font-bold text-brand-primary">{formatCurrency(item.total)}</span>
                </div>
              ))}
            </div>
            {viewModal.quote.status === "draft" && (
              <button onClick={() => { sendQuote(viewModal.quote!.id); setViewModal({ open: false }); }} className="btn-primary w-full justify-center py-3">
                <RiSendPlaneLine size={16} />Send to Customer
              </button>
            )}
          </div>
        </Modal>
      )}

      {/* Create Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Create Quotation" size="lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Customer *</label>
              <select required value={form.customerId} onChange={e => setForm({...form, customerId: e.target.value})} className="input-field">
                <option value="">Select customer</option>{customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Product *</label>
              <select required value={form.productId} onChange={e => setForm({...form, productId: e.target.value})} className="input-field">
                <option value="">Select product</option>{products.map(p => <option key={p.id} value={p.id}>{p.name} — {formatCurrency(p.sellingPrice)}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Quantity *</label><input required type="number" min="1" value={form.qty} onChange={e => setForm({...form, qty: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Discount %</label><input type="number" min="0" max="50" value={form.discountPercent} onChange={e => setForm({...form, discountPercent: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Valid for (days)</label><input type="number" min="1" value={form.validDays} onChange={e => setForm({...form, validDays: e.target.value})} className="input-field" /></div>
          </div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Create Quotation</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
