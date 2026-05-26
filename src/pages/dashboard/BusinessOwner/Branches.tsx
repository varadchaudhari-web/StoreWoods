import { useState } from "react";
import { motion } from "framer-motion";
import { RiMapPinLine, RiAddLine, RiEditLine, RiBuildingLine, RiCheckLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import Modal from "@/components/features/Modal";
import { MOCK_BRANCHES } from "@/constants/mockData";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface Branch {
  id: string; name: string; city: string; state: string; address: string; phone: string; manager: string; isActive: boolean; employeeCount: number; area: number;
}

const INITIAL_BRANCHES: Branch[] = MOCK_BRANCHES.map((b: any) => ({
  ...b, phone: "+91-80-" + (Math.floor(Math.random() * 9000000) + 1000000), manager: ["Arjun Sharma", "Priya Nair", "Vikram Bose", "Meena Rao"][Math.floor(Math.random() * 4)],
  employeeCount: Math.floor(Math.random() * 30 + 5), area: Math.floor(Math.random() * 5000 + 1000),
}));

export default function BranchManagement() {
  const navigate = useNavigate();
  const [branches, setBranches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [modal, setModal] = useState<{ open: boolean; mode: "add" | "edit"; branch?: Branch }>({ open: false, mode: "add" });
  const [viewModal, setViewModal] = useState<{ open: boolean; branch?: Branch }>({ open: false });
  const [form, setForm] = useState({ name: "", city: "", state: "", address: "", phone: "", manager: "" });

  const openAdd = () => {
    setForm({ name: "", city: "", state: "", address: "", phone: "", manager: "" });
    setModal({ open: true, mode: "add" });
  };

  const openEdit = (branch: Branch) => {
    setForm({ name: branch.name, city: branch.city, state: branch.state, address: branch.address, phone: branch.phone, manager: branch.manager });
    setModal({ open: true, mode: "edit", branch });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modal.mode === "add") {
      const newBranch: Branch = { id: `br_${Date.now()}`, ...form, isActive: true, employeeCount: 0, area: 2000 };
      setBranches(prev => [...prev, newBranch]);
      toast.success("Branch added successfully");
    } else if (modal.branch) {
      setBranches(prev => prev.map(b => b.id === modal.branch!.id ? { ...b, ...form } : b));
      toast.success("Branch updated");
    }
    setModal({ open: false, mode: "add" });
  };

  const toggleBranch = (id: string) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, isActive: !b.isActive } : b));
    toast.success("Branch status updated");
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Branch Management"
        subtitle={`${branches.filter(b => b.isActive).length} active branches across India`}
        actions={<button onClick={openAdd} className="btn-primary text-sm"><RiAddLine size={16} />Add Branch</button>}
        breadcrumb={[{ label: "Dashboard", onClick: () => navigate("/dashboard/owner") }, { label: "Branches" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Branches", value: branches.length, color: "text-brand-primary" },
          { label: "Active", value: branches.filter(b => b.isActive).length, color: "text-brand-primary" },
          { label: "Inactive", value: branches.filter(b => !b.isActive).length, color: "text-red-500" },
          { label: "Total Staff", value: branches.reduce((s, b) => s + b.employeeCount, 0), color: "text-blue-600" },
        ].map(stat => (
          <div key={stat.label} className="premium-card p-5">
            <div className={`text-2xl font-extrabold font-display mb-1 ${stat.color}`}>{stat.value}</div>
            <div className="text-slate-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map((branch, i) => (
          <motion.div key={branch.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="premium-card p-6 cursor-pointer hover:shadow-card-hover transition-shadow" onClick={() => setViewModal({ open: true, branch })}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <RiBuildingLine className="text-brand-primary" size={22} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${branch.isActive ? "bg-forest-100 text-brand-primary" : "bg-red-100 text-red-600"}`}>
                {branch.isActive ? "Active" : "Inactive"}
              </span>
            </div>
            <h3 className="font-bold text-slate-800 mb-1">{branch.name}</h3>
            <div className="flex items-center gap-1 text-slate-400 text-sm mb-3">
              <RiMapPinLine size={14} />
              <span>{branch.city}, {branch.state}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm mb-4">
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="text-slate-400 text-xs">Manager</div>
                <div className="font-semibold text-slate-700 truncate">{branch.manager}</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="text-slate-400 text-xs">Staff</div>
                <div className="font-semibold text-slate-700">{branch.employeeCount} employees</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={e => { e.stopPropagation(); openEdit(branch); }} className="btn-secondary text-xs flex-1 justify-center py-2"><RiEditLine size={13} />Edit</button>
              <button onClick={e => { e.stopPropagation(); toggleBranch(branch.id); }} className={`text-xs flex-1 justify-center py-2 rounded-lg font-semibold transition-colors ${branch.isActive ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-forest-50 text-brand-primary hover:bg-forest-100"}`}>
                {branch.isActive ? "Deactivate" : "Activate"}
              </button>
            </div>
          </motion.div>
        ))}

        {/* Add New Branch Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="premium-card p-6 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-brand-primary hover:bg-forest-50 transition-all min-h-48"
          onClick={openAdd}>
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-3">
            <RiAddLine className="text-slate-400" size={22} />
          </div>
          <div className="font-semibold text-slate-400">Add New Branch</div>
        </motion.div>
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modal.open} onClose={() => setModal({ open: false, mode: "add" })} title={modal.mode === "add" ? "Add New Branch" : "Edit Branch"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Branch Name *</label><input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" placeholder="e.g. South Delhi Branch" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Manager *</label><input required value={form.manager} onChange={e => setForm({...form, manager: e.target.value})} className="input-field" placeholder="Branch Manager Name" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">City *</label><input required value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="input-field" placeholder="City" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">State *</label><input required value={form.state} onChange={e => setForm({...form, state: e.target.value})} className="input-field" placeholder="State" /></div>
            <div className="sm:col-span-2"><label className="block text-sm font-semibold text-slate-700 mb-1.5">Address</label><input value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="input-field" placeholder="Full address" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone</label><input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="input-field" placeholder="+91-" /></div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal({ open: false, mode: "add" })} className="btn-secondary flex-1 justify-center py-3">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center py-3"><RiCheckLine size={16} />{modal.mode === "add" ? "Add Branch" : "Update Branch"}</button>
          </div>
        </form>
      </Modal>

      {/* View Modal */}
      {viewModal.branch && (
        <Modal isOpen={viewModal.open} onClose={() => setViewModal({ open: false })} title={viewModal.branch.name} subtitle={`${viewModal.branch.city}, ${viewModal.branch.state}`} size="md">
          <div className="space-y-3">
            {[["Manager", viewModal.branch.manager], ["Address", viewModal.branch.address], ["Phone", viewModal.branch.phone], ["Staff Count", `${viewModal.branch.employeeCount} employees`], ["Floor Area", `${viewModal.branch.area.toLocaleString()} sq ft`], ["Status", viewModal.branch.isActive ? "Active" : "Inactive"]].map(([label, value]) => (
              <div key={label} className="flex justify-between p-3 bg-gray-50 rounded-xl text-sm">
                <span className="text-slate-400">{label}</span>
                <span className="font-semibold text-slate-800">{value}</span>
              </div>
            ))}
            <button onClick={() => { setViewModal({ open: false }); openEdit(viewModal.branch!); }} className="btn-primary w-full justify-center py-3 mt-2"><RiEditLine size={16} />Edit Branch</button>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
