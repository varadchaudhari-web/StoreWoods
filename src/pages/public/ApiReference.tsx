import { useState } from "react";
import { motion } from "framer-motion";
import { RiCodeLine, RiCheckLine, RiArrowRightLine } from "react-icons/ri";
import { FiCopy } from "react-icons/fi";
import PublicNavbar from "@/components/layout/PublicNavbar";
import PublicFooter from "@/components/layout/PublicFooter";
import { toast } from "sonner";

const ENDPOINTS = [
  {
    group: "Products",
    color: "bg-forest-100 text-forest-700",
    routes: [
      { method: "GET", path: "/api/v1/products", desc: "List all products with pagination, filters, and category support." },
      { method: "POST", path: "/api/v1/products", desc: "Create a new product with full catalog details." },
      { method: "GET", path: "/api/v1/products/:id", desc: "Retrieve a single product by ID." },
      { method: "PUT", path: "/api/v1/products/:id", desc: "Update an existing product." },
      { method: "DELETE", path: "/api/v1/products/:id", desc: "Soft-delete a product (sets isActive = false)." },
    ],
  },
  {
    group: "Inventory",
    color: "bg-blue-100 text-blue-700",
    routes: [
      { method: "GET", path: "/api/v1/inventory", desc: "Get stock levels across all warehouses." },
      { method: "POST", path: "/api/v1/inventory/adjust", desc: "Create a stock adjustment with reason and approval." },
      { method: "POST", path: "/api/v1/inventory/transfer", desc: "Initiate an inter-warehouse stock transfer." },
      { method: "GET", path: "/api/v1/inventory/low-stock", desc: "Get all items below reorder point." },
    ],
  },
  {
    group: "Sales Orders",
    color: "bg-rose-100 text-rose-700",
    routes: [
      { method: "GET", path: "/api/v1/orders", desc: "List all sales orders with status filters." },
      { method: "POST", path: "/api/v1/orders", desc: "Create a new sales order with line items." },
      { method: "PATCH", path: "/api/v1/orders/:id/status", desc: "Update order lifecycle status." },
      { method: "POST", path: "/api/v1/orders/:id/payment", desc: "Record payment against an order." },
    ],
  },
  {
    group: "Purchase Orders",
    color: "bg-amber-100 text-amber-700",
    routes: [
      { method: "GET", path: "/api/v1/purchase-orders", desc: "List all POs with supplier and status filters." },
      { method: "POST", path: "/api/v1/purchase-orders", desc: "Create a new purchase order for supplier." },
      { method: "PATCH", path: "/api/v1/purchase-orders/:id/approve", desc: "Approve a pending purchase order." },
      { method: "POST", path: "/api/v1/purchase-orders/:id/grn", desc: "Create GRN against approved PO." },
    ],
  },
  {
    group: "Customers",
    color: "bg-purple-100 text-purple-700",
    routes: [
      { method: "GET", path: "/api/v1/customers", desc: "List all customers with loyalty and outstanding balance." },
      { method: "POST", path: "/api/v1/customers", desc: "Create a new customer profile." },
      { method: "GET", path: "/api/v1/customers/:id/history", desc: "Full purchase history for a customer." },
    ],
  },
  {
    group: "Finance",
    color: "bg-teal-100 text-teal-700",
    routes: [
      { method: "GET", path: "/api/v1/invoices", desc: "List all invoices with GST breakdown." },
      { method: "GET", path: "/api/v1/finance/gst-report", desc: "Generate GSTR-1 or GSTR-3B report." },
      { method: "GET", path: "/api/v1/finance/pnl", desc: "Profit and Loss statement for date range." },
      { method: "GET", path: "/api/v1/finance/balance-sheet", desc: "Balance sheet as of a given date." },
    ],
  },
];

const SAMPLE_RESPONSE = `{
  "status": "success",
  "data": {
    "id": "prd_1716738291_abc123",
    "name": "Samsung 55-inch 4K TV",
    "sku": "ELX-TV-55-4K",
    "category": "Electronics",
    "sellingPrice": 52999,
    "gstRate": 18,
    "hsnCode": "85287100",
    "stockSummary": {
      "totalQuantity": 53,
      "warehouses": [
        { "warehouseId": "wh_001", "name": "Main Warehouse", "quantity": 38 },
        { "warehouseId": "wh_002", "name": "North Hub", "quantity": 15 }
      ]
    }
  },
  "meta": { "requestId": "req_abc123", "timestamp": "2026-05-26T09:30:00Z" }
}`;

const METHOD_COLORS: Record<string, string> = {
  GET: "bg-forest-100 text-forest-700",
  POST: "bg-blue-100 text-blue-700",
  PUT: "bg-amber-100 text-amber-700",
  PATCH: "bg-purple-100 text-purple-700",
  DELETE: "bg-red-100 text-red-700",
};

export default function ApiReference() {
  const [activeGroup, setActiveGroup] = useState("Products");

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const active = ENDPOINTS.find(e => e.group === activeGroup);

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <RiCodeLine className="text-forest-400" size={14} />
              <span className="text-white/80 text-sm font-medium">REST API Reference v1</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold text-white mb-4">API Reference</h1>
            <p className="text-white/70 text-xl">Build integrations and automate workflows with the StoreWoods API.</p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm">
              {[
                { label: "Base URL", value: "https://api.storewoods.io/v1" },
                { label: "Auth", value: "Bearer Token" },
                { label: "Format", value: "JSON" },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2">
                  <span className="text-white/50">{item.label}:</span>
                  <span className="text-white font-mono font-medium">{item.value}</span>
                  <button onClick={() => copy(item.value)} className="text-white/40 hover:text-white">
                    <FiCopy size={12} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-8">
            {/* Sidebar */}
            <div className="w-48 flex-shrink-0 hidden lg:block">
              <div className="sticky top-24 space-y-1">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Endpoints</div>
                {ENDPOINTS.map(e => (
                  <button
                    key={e.group}
                    onClick={() => setActiveGroup(e.group)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeGroup === e.group ? "bg-forest-50 text-brand-primary" : "text-slate-600 hover:bg-gray-50"}`}
                  >
                    {e.group}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Mobile selector */}
              <div className="lg:hidden mb-6">
                <select value={activeGroup} onChange={e => setActiveGroup(e.target.value)} className="input-field">
                  {ENDPOINTS.map(e => <option key={e.group}>{e.group}</option>)}
                </select>
              </div>

              {active && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">{active.group} API</h2>
                  <div className="space-y-4 mb-12">
                    {active.routes.map(route => (
                      <div key={route.path} className="premium-card p-6">
                        <div className="flex items-start gap-4">
                          <span className={`text-xs font-extrabold px-2 py-1 rounded flex-shrink-0 ${METHOD_COLORS[route.method]}`}>
                            {route.method}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <code className="text-sm font-mono text-slate-800 bg-gray-50 px-3 py-1 rounded-lg flex-1">{route.path}</code>
                              <button onClick={() => copy(route.path)} className="text-slate-400 hover:text-slate-600 flex-shrink-0">
                                <FiCopy size={14} />
                              </button>
                            </div>
                            <p className="text-slate-500 text-sm">{route.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sample Response */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Sample Response</h3>
                    <div className="bg-slate-950 rounded-2xl p-6 relative">
                      <button
                        onClick={() => copy(SAMPLE_RESPONSE)}
                        className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <FiCopy size={12} /> Copy
                      </button>
                      <pre className="text-forest-400 text-sm font-mono overflow-x-auto leading-relaxed">{SAMPLE_RESPONSE}</pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Authentication</h2>
          <div className="premium-card p-6">
            <p className="text-slate-600 text-sm mb-4">All API requests require a Bearer token in the Authorization header:</p>
            <div className="bg-slate-950 rounded-xl p-4 flex items-center justify-between gap-4">
              <code className="text-forest-400 text-sm font-mono">Authorization: Bearer your_api_key_here</code>
              <button onClick={() => copy("Authorization: Bearer your_api_key_here")} className="text-white/40 hover:text-white flex-shrink-0">
                <FiCopy size={14} />
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mt-6">
              {[
                { icon: RiCheckLine, text: "Rate limit: 1000 req/min (Enterprise)" },
                { icon: RiCheckLine, text: "TLS 1.3 encryption required" },
                { icon: RiCheckLine, text: "API keys rotatable from dashboard" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                  <item.icon className="text-brand-primary flex-shrink-0" size={14} />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
