import { useState } from "react";
import { motion } from "framer-motion";
import { RiUserLine, RiAddLine, RiEditLine, RiCheckLine, RiShieldLine, RiPhoneLine, RiMailLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import Modal from "@/components/features/Modal";
import DataTable from "@/components/features/DataTable";
import { useAppStore } from "@/stores/appStore";
import { formatDate, getStatusColor } from "@/lib/utils";
import { toast } from "sonner";
import type { UserRole } from "@/types";
import { useNavigate } from "react-router-dom";

const ROLES: { value: UserRole; label: string }[] = [
  { value: "store_manager", label: "Store Manager" },
  { value: "warehouse_manager", label: "Warehouse Manager" },
  { value: "sales_executive", label: "Sales Executive" },
  { value: "supplier", label: "Supplier / Vendor" },
  { value: "accountant", label: "Accountant" },
  { value: "admin", label: "System Administrator" },
];

const ROLE_LABELS: Record<string, string> = {
  business_owner: "Business Owner", store_manager: "Store Manager", warehouse_manager: "Warehouse Manager",
  sales_executive: "Sales Executive", supplier: "Supplier", accountant: "Accountant", admin: "Admin",
};

export default function EmployeeManagement() {
  const navigate = useNavigate();
  const { users, addUser, toggleUserActive, updateUser } = useAppStore();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", mobile: "", role: "store_manager" as UserRole, department: "" });
  const [selectedRole, setSelectedRole] = useState("All");

  const employees = users.filter(u => u.role !== "business_owner");
  const filtered = selectedRole === "All" ? employees : employees.filter(u => u.role === selectedRole);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addUser({ name: form.name, email: form.email, mobile: form.mobile, role: form.role, companyId: "cmp_001", isActive: true });
    toast.success(`${form.name} added as ${ROLE_LABELS[form.role]}`);
    setModal(false);
    setForm({ name: "", email: "", mobile: "", role: "store_manager", department: "" });
  };

  const handleToggle = (userId: string, name: string, isActive: boolean) => {
    toggleUserActive(userId);
    toast.success(`${name} ${isActive ? "deactivated" : "activated"}`);
  };

  const activeCount = employees.filter(u => u.isActive).length;

  return (
    <DashboardLayout>
      <PageHeader
        title="Employee Management"
        subtitle={`${employees.length} employees • ${activeCount} active`}
        actions={<button onClick={() => setModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Add Employee</button>}
        breadcrumb={[{ label: "Dashboard", onClick: () => navigate("/dashboard/owner") }, { label: "Employees" }]}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Employees", value: employees.length },
          { label: "Active", value: activeCount },
          { label: "Inactive", value: employees.length - activeCount },
          { label: "Roles in Use", value: new Set(employees.map(u => u.role)).size },
        ].map(s => (
          <div key={s.label} className="premium-card p-5 text-center">
            <div className="text-2xl font-extrabold text-brand-primary font-display mb-1">{s.value}</div>
            <div className="text-slate-400 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Role Filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {["All", ...ROLES.map(r => r.value)].map(role => (
          <button key={role} onClick={() => setSelectedRole(role)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedRole === role ? "bg-brand-primary text-white" : "bg-white border border-gray-200 text-slate-600 hover:border-brand-primary"}`}>
            {role === "All" ? "All Roles" : ROLE_LABELS[role]}
          </button>
        ))}
      </div>

      {/* Employee Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {filtered.map((emp, i) => (
          <motion.div key={emp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                {emp.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-slate-800 truncate text-sm">{emp.name}</div>
                <div className="text-slate-400 text-xs">{ROLE_LABELS[emp.role]}</div>
              </div>
            </div>
            <div className="space-y-1.5 mb-4">
              <div className="flex items-center gap-2 text-xs text-slate-500"><RiMailLine size={12} /><span className="truncate">{emp.email}</span></div>
              {emp.mobile && <div className="flex items-center gap-2 text-xs text-slate-500"><RiPhoneLine size={12} />{emp.mobile}</div>}
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${emp.isActive ? "bg-forest-100 text-brand-primary" : "bg-red-100 text-red-600"}`}>
                {emp.isActive ? "Active" : "Inactive"}
              </span>
              <button onClick={() => handleToggle(emp.id, emp.name, emp.isActive)}
                className={`text-xs font-semibold ${emp.isActive ? "text-red-500 hover:text-red-700" : "text-brand-primary hover:text-brand-primary-dark"}`}>
                {emp.isActive ? "Deactivate" : "Activate"}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full Table */}
      <div className="premium-card p-6">
        <h3 className="font-bold text-slate-800 mb-5">All Employees — Detailed View</h3>
        <DataTable
          data={filtered}
          searchKey="name"
          searchPlaceholder="Search employees..."
          columns={[
            { key: "name", header: "Name", sortable: true },
            { key: "email", header: "Email" },
            { key: "mobile", header: "Mobile" },
            { key: "role", header: "Role", render: r => <span className="badge-blue capitalize">{ROLE_LABELS[r.role as string]}</span> },
            { key: "createdAt", header: "Joined", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
            { key: "isActive", header: "Status", render: r => <span className={r.isActive ? "badge-green" : "badge-red"}>{r.isActive ? "Active" : "Inactive"}</span> },
            { key: "id", header: "Actions", render: r => (
              <button onClick={() => handleToggle(r.id as string, r.name as string, r.isActive as boolean)}
                className={`text-xs font-semibold ${r.isActive ? "text-red-500" : "text-brand-primary"}`}>
                {r.isActive ? "Deactivate" : "Activate"}
              </button>
            )},
          ]}
        />
      </div>

      {/* Add Employee Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Add New Employee" size="lg">
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label><input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Work Email *</label><input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" /></div>
            <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile *</label><input required value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} className="input-field" /></div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Role *</label>
              <select value={form.role} onChange={e => setForm({...form, role: e.target.value as UserRole})} className="input-field">
                {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
          </div>
          <div className="p-4 bg-forest-50 rounded-xl border border-forest-200 text-sm">
            <div className="flex items-center gap-2 text-brand-primary font-semibold mb-1"><RiShieldLine size={16} />Access Rights for {ROLE_LABELS[form.role]}</div>
            <p className="text-slate-500 text-xs">This employee will have access to their role-specific dashboard with pre-configured permissions. Permissions can be customized by the System Administrator.</p>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1 justify-center py-3">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center py-3"><RiCheckLine size={16} />Add Employee</button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
