import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  RiBox3Line, RiAddLine, RiEditLine, RiDeleteBinLine, RiSearchLine,
  RiPriceTag3Line,
} from "react-icons/ri";
import { FiHash } from "react-icons/fi";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";
import type { Product } from "@/types";

const CATEGORIES = ["Electronics", "Appliances", "Furniture", "Apparel", "Food & Grocery", "Stationery", "Other"];
const BRANDS = ["Samsung", "HP", "Apple", "LG", "ErgoPlus", "Raymond", "Fortune", "Parker", "Other"];

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useAppStore();
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [modal, setModal] = useState<{ open: boolean; mode: "add" | "edit"; product?: Product }>({ open: false, mode: "add" });
  const [viewModal, setViewModal] = useState<{ open: boolean; product?: Product }>({ open: false });

  const [form, setForm] = useState({
    name: "", sku: "", description: "", category: "Electronics", brand: "Samsung",
    unit: "piece", costPrice: "", sellingPrice: "", mrp: "", gstRate: "18",
    hsnCode: "", minStockLevel: "10", maxStockLevel: "100", reorderPoint: "20",
    barcode: "", tags: "",
  });

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "All" || p.category === filterCat;
    return matchSearch && matchCat;
  });

  const openAdd = () => {
    setForm({ name: "", sku: "", description: "", category: "Electronics", brand: "Samsung", unit: "piece", costPrice: "", sellingPrice: "", mrp: "", gstRate: "18", hsnCode: "", minStockLevel: "10", maxStockLevel: "100", reorderPoint: "20", barcode: "", tags: "" });
    setModal({ open: true, mode: "add" });
  };

  const openEdit = (product: Product) => {
    setForm({
      name: product.name, sku: product.sku, description: product.description,
      category: product.category, brand: product.brand, unit: product.unit,
      costPrice: String(product.costPrice), sellingPrice: String(product.sellingPrice),
      mrp: String(product.mrp), gstRate: String(product.gstRate), hsnCode: product.hsnCode,
      minStockLevel: String(product.minStockLevel), maxStockLevel: String(product.maxStockLevel),
      reorderPoint: String(product.reorderPoint), barcode: product.barcode || "", tags: product.tags.join(", "),
    });
    setModal({ open: true, mode: "edit", product });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name: form.name, sku: form.sku, description: form.description, category: form.category,
      brand: form.brand, unit: form.unit, costPrice: Number(form.costPrice),
      sellingPrice: Number(form.sellingPrice), mrp: Number(form.mrp), gstRate: Number(form.gstRate),
      hsnCode: form.hsnCode, images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400"],
      minStockLevel: Number(form.minStockLevel), maxStockLevel: Number(form.maxStockLevel),
      reorderPoint: Number(form.reorderPoint), barcode: form.barcode, tags: form.tags.split(",").map(t => t.trim()),
      isActive: true,
    };
    if (modal.mode === "add") {
      addProduct(data);
      toast.success("Product added successfully");
    } else if (modal.product) {
      updateProduct(modal.product.id, data);
      toast.success("Product updated successfully");
    }
    setModal({ open: false, mode: "add" });
  };

  const handleDelete = (id: string, name: string) => {
    deleteProduct(id);
    toast.success(`${name} deleted`);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Product Catalog"
        subtitle={`${products.length} products across ${[...new Set(products.map(p => p.category))].length} categories`}
        actions={
          <button onClick={openAdd} className="btn-primary text-sm">
            <RiAddLine size={16} />
            Add Product
          </button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" placeholder="Search products or SKU..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["All", ...CATEGORIES].map(cat => (
            <button key={cat} onClick={() => setFilterCat(cat)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${filterCat === cat ? "bg-brand-primary text-white" : "bg-white border border-gray-200 text-slate-600 hover:border-brand-primary hover:text-brand-primary"}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="premium-card overflow-hidden group cursor-pointer"
            onClick={() => setViewModal({ open: true, product })}
          >
            <div className="relative h-44 overflow-hidden bg-gray-50">
              <img src={product.images[0] || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400"} alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute top-2 left-2">
                <span className="badge-green text-xs">{product.category}</span>
              </div>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={e => { e.stopPropagation(); openEdit(product); }} className="w-7 h-7 bg-white rounded-lg shadow flex items-center justify-center text-slate-600 hover:text-brand-primary">
                  <RiEditLine size={13} />
                </button>
                <button onClick={e => { e.stopPropagation(); handleDelete(product.id, product.name); }} className="w-7 h-7 bg-white rounded-lg shadow flex items-center justify-center text-slate-600 hover:text-red-600">
                  <RiDeleteBinLine size={13} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-slate-800 text-sm leading-tight flex-1">{product.name}</h3>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <FiHash className="text-slate-400" size={12} />
                <span className="text-slate-400 text-xs font-mono">{product.sku}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-brand-primary">{formatCurrency(product.sellingPrice)}</span>
                <span className="text-slate-400 text-xs line-through">{formatCurrency(product.mrp)}</span>
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
                <span>GST: {product.gstRate}%</span>
                <span>{product.brand}</span>
              </div>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-slate-400">
            <RiBox3Line size={48} className="mx-auto mb-4 text-slate-300" />
            <div className="text-lg font-semibold">No products found</div>
            <button onClick={openAdd} className="btn-primary mt-4">Add First Product</button>
          </div>
        )}
      </div>

      {/* Add/Edit Product Modal */}
      <Modal isOpen={modal.open} onClose={() => setModal({ open: false, mode: "add" })} title={modal.mode === "add" ? "Add New Product" : "Edit Product"} size="2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Product Name *</label>
              <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" placeholder="e.g. Samsung 55-inch TV" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">SKU *</label>
              <input required value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} className="input-field" placeholder="ELX-TV-55-4K" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field">
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Brand</label>
              <select value={form.brand} onChange={e => setForm({...form, brand: e.target.value})} className="input-field">
                {BRANDS.map(b => <option key={b}>{b}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Cost Price (Rs.)</label>
              <input required type="number" value={form.costPrice} onChange={e => setForm({...form, costPrice: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Selling Price (Rs.)</label>
              <input required type="number" value={form.sellingPrice} onChange={e => setForm({...form, sellingPrice: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">MRP (Rs.)</label>
              <input required type="number" value={form.mrp} onChange={e => setForm({...form, mrp: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">GST Rate (%)</label>
              <select value={form.gstRate} onChange={e => setForm({...form, gstRate: e.target.value})} className="input-field">
                {["0", "5", "12", "18", "28"].map(r => <option key={r}>{r}</option>)}</select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">HSN Code</label>
              <input value={form.hsnCode} onChange={e => setForm({...form, hsnCode: e.target.value})} className="input-field" placeholder="8-digit HSN code" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Unit</label>
              <select value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} className="input-field">
                <option value="piece">Piece</option><option value="pack">Pack</option><option value="box">Box</option><option value="kg">KG</option><option value="bottle">Bottle</option></select></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Reorder Point</label>
              <input type="number" value={form.reorderPoint} onChange={e => setForm({...form, reorderPoint: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Tags (comma separated)</label>
              <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} className="input-field" placeholder="electronics, laptop" /></div>
          </div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Description</label>
            <textarea rows={2} value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input-field resize-none" /></div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal({ open: false, mode: "add" })} className="btn-secondary flex-1 justify-center py-3">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center py-3">{modal.mode === "add" ? "Add Product" : "Update Product"}</button>
          </div>
        </form>
      </Modal>

      {/* View Product Modal */}
      {viewModal.product && (
        <Modal isOpen={viewModal.open} onClose={() => setViewModal({ open: false })} title={viewModal.product.name} size="lg">
          <div className="space-y-4">
            <img src={viewModal.product.images[0]} alt={viewModal.product.name} className="w-full h-48 object-cover rounded-xl" />
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ["SKU", viewModal.product.sku],
                ["Category", viewModal.product.category],
                ["Brand", viewModal.product.brand],
                ["HSN Code", viewModal.product.hsnCode],
                ["Cost Price", formatCurrency(viewModal.product.costPrice)],
                ["Selling Price", formatCurrency(viewModal.product.sellingPrice)],
                ["MRP", formatCurrency(viewModal.product.mrp)],
                ["GST Rate", `${viewModal.product.gstRate}%`],
                ["Unit", viewModal.product.unit],
                ["Reorder Point", viewModal.product.reorderPoint],
              ].map(([label, value]) => (
                <div key={label as string} className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-xs text-slate-400">{label}</div>
                  <div className="font-semibold text-slate-800">{value}</div>
                </div>
              ))}
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-xs text-slate-400 mb-1">Description</div>
              <div className="text-slate-700 text-sm">{viewModal.product.description}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setViewModal({ open: false }); openEdit(viewModal.product!); }} className="btn-primary flex-1 justify-center text-sm">
                <RiEditLine size={14} />Edit Product
              </button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
