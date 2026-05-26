import { useState } from "react";
import { motion } from "framer-motion";
import { RiUserLine, RiBuildingLine, RiShieldLine, RiBarChartLine, RiAddLine, RiCheckLine, RiToggleLine, RiDownloadLine, RiSettingsLine, RiMoneyDollarCircleLine } from "react-icons/ri";
import { FiActivity, FiLock, FiAlertTriangle } from "react-icons/fi";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatDate, getStatusColor } from "@/lib/utils";
import { MOCK_AUDIT_LOGS, MOCK_COMPANIES } from "@/constants/mockData";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { useLocation, useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const ROLE_LABELS: Record<string, string> = {
  business_owner: "Business Owner", store_manager: "Store Manager", warehouse_manager: "Warehouse Manager",
  sales_executive: "Sales Executive", supplier: "Supplier", accountant: "Accountant", admin: "Admin",
};

const SUBSCRIPTION_PLANS = [
  { id: "starter", name: "Starter", price: 2999, users: 5, features: ["Product Management", "Basic Inventory", "GST Invoicing"] },
  { id: "professional", name: "Professional", price: 7999, users: 25, features: ["All Starter features", "Multi-warehouse", "Advanced Analytics", "API Access"] },
  { id: "enterprise", name: "Enterprise", price: 19999, users: -1, features: ["All Professional features", "Unlimited Users", "Custom Integrations", "Dedicated Support"] },
];

const ROLE_PERMS: Record<string, string[]> = {
  business_owner: ["View All Reports", "Manage Products", "Create POs", "Manage Employees", "Finance Access"],
  store_manager: ["Manage Inventory", "Process Sales", "Stock Transfers", "View Store Reports"],
  warehouse_manager: ["Manage Warehouse", "Create GRNs", "Dispatch Orders", "Inventory Audit"],
  sales_executive: ["Create Orders", "Manage Customers", "View Quotations", "Track Shipments"],
  supplier: ["View POs", "Confirm Deliveries", "Track Invoices"],
  accountant: ["View All Invoices", "GST Reports", "P&L Access", "Balance Sheet", "Ledger"],
  admin: ["Full Platform Access", "User Management", "Security Settings", "Audit Logs"],
};

const SYSTEM_METRICS = [
  { time: "00:00", uptime: 100, requests: 245 },
  { time: "04:00", uptime: 100, requests: 89 },
  { time: "08:00", uptime: 99.8, requests: 1240 },
  { time: "12:00", uptime: 100, requests: 2180 },
  { time: "16:00", uptime: 100, requests: 1890 },
  { time: "20:00", uptime: 99.9, requests: 1420 },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { users, toggleUserActive, addUser } = useAppStore();
  const [addUserModal, setAddUserModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", mobile: "", role: "store_manager" });

  // Determine active tab from path
  const path = location.pathname;
  const activeTab = path.includes("/users") ? "users"
    : path.includes("/roles") ? "roles"
    : path.includes("/subscriptions") ? "subscriptions"
    : path.includes("/logs") ? "logs"
    : path.includes("/monitor") ? "monitor"
    : path.includes("/security") ? "security"
    : path.includes("/companies") ? "companies"
    : path.includes("/settings") ? "settings"
    : "dashboard";

  const activeUsers = users.filter(u => u.isActive).length;
  const byRole = users.reduce((acc, u) => { acc[u.role] = (acc[u.role] || 0) + 1; return acc; }, {} as Record<string, number>);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    addUser({ name: form.name, email: form.email, mobile: form.mobile, role: form.role as "store_manager", companyId: "cmp_001", isActive: true });
    toast.success(`${form.name} added as ${ROLE_LABELS[form.role]}`);
    setAddUserModal(false);
    setForm({ name: "", email: "", mobile: "", role: "store_manager" });
  };

  const handleToggle = (userId: string, name: string, isActive: boolean) => {
    toggleUserActive(userId);
    toast.success(`${name} ${isActive ? "deactivated — access revoked" : "activated — access restored"}`);
  };

  const downloadAuditPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods — System Audit Report", 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")} | Administrator Export`, 15, 32);

    doc.setTextColor(30, 41, 59); doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("Platform Statistics", 15, 55);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10);
    doc.text(`Total Users: ${users.length} (${activeUsers} active, ${users.length - activeUsers} inactive)`, 18, 65);
    doc.text(`Total Companies: ${MOCK_COMPANIES.length}`, 18, 73);
    doc.text(`Audit Events Logged: ${MOCK_AUDIT_LOGS.length}`, 18, 81);
    doc.text(`System Uptime: 99.97% (30-day avg)`, 18, 89);

    let y = 104;
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("Recent Audit Events", 15, y); y += 8;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["Timestamp", "User", "Action", "Module", "IP Address"].forEach((h, i) => doc.text(h, [18, 55, 98, 140, 170][i], y + 6));
    y += 12;
    doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    MOCK_AUDIT_LOGS.forEach(log => {
      doc.text(log.timestamp.replace("T", " ").substring(0, 16), 18, y);
      doc.text(log.userName, 55, y);
      doc.text(log.action, 98, y);
      doc.text(log.module, 130, y);
      doc.text(log.ipAddress, 168, y);
      y += 8; if (y > 260) { doc.addPage(); y = 20; }
    });
    doc.setTextColor(100, 116, 139); doc.setFontSize(8);
    doc.text("StoreWoods Technologies | Confidential System Audit Report", 15, 280);
    doc.save(`StoreWoods_Audit_Report_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("Audit report downloaded");
  };

  const downloadUserReport = () => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods — User Management Report", 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")}`, 15, 32);
    let y = 55;
    doc.setTextColor(30, 41, 59); doc.setFontSize(11); doc.setFont("helvetica", "bold");
    doc.text(`Total Users: ${users.length} | Active: ${activeUsers} | Inactive: ${users.length - activeUsers}`, 15, y); y += 12;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["Name", "Email", "Role", "Status", "Last Login"].forEach((h, i) => doc.text(h, [18, 55, 110, 150, 170][i], y + 6));
    y += 12;
    doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    users.forEach(u => {
      doc.text(u.name, 18, y); doc.text(u.email.substring(0, 30), 55, y);
      doc.text(ROLE_LABELS[u.role] || u.role, 110, y);
      doc.setTextColor(u.isActive ? 22 : 220, u.isActive ? 101 : 50, u.isActive ? 52 : 50);
      doc.text(u.isActive ? "Active" : "Inactive", 150, y);
      doc.setTextColor(30, 41, 59);
      doc.text(u.lastLogin ? u.lastLogin.substring(0, 10) : "Never", 170, y);
      y += 8; if (y > 265) { doc.addPage(); y = 20; }
    });
    doc.save(`StoreWoods_Users_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("User report downloaded");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "users":
        return (
          <div className="space-y-6">
            <PageHeader title="User Management" subtitle="Create, edit, and control platform user access."
              actions={
                <div className="flex gap-2">
                  <button onClick={downloadUserReport} className="btn-secondary text-sm"><RiDownloadLine size={14} />Export PDF</button>
                  <button onClick={() => setAddUserModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Add User</button>
                </div>
              } />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard title="Total Users" value={users.length} subtitle="All accounts" icon={<RiUserLine />} color="green" />
              <StatsCard title="Active" value={activeUsers} subtitle="Can access" icon={<RiCheckLine />} color="blue" />
              <StatsCard title="Inactive" value={users.length - activeUsers} subtitle="Access revoked" icon={<RiToggleLine />} color="red" />
              <StatsCard title="Roles" value={Object.keys(byRole).length} subtitle="User types" icon={<RiShieldLine />} color="amber" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {Object.entries(byRole).map(([role, count]) => (
                <div key={role} className="premium-card p-4 text-center">
                  <div className="text-2xl font-extrabold text-brand-primary font-display">{count}</div>
                  <div className="text-xs text-slate-400 mt-1">{ROLE_LABELS[role]}</div>
                </div>
              ))}
            </div>
            <div className="premium-card p-6">
              <DataTable data={users} searchKey="name" searchPlaceholder="Search users..."
                columns={[
                  { key: "name", header: "Name", sortable: true, render: r => (
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-full flex items-center justify-center text-white text-xs font-bold">{(r.name as string).charAt(0)}</div>
                      <span className="font-semibold text-slate-800">{r.name}</span>
                    </div>
                  )},
                  { key: "email", header: "Email" },
                  { key: "mobile", header: "Mobile" },
                  { key: "role", header: "Role", render: r => <span className="badge-blue capitalize text-xs">{ROLE_LABELS[r.role as string]}</span> },
                  { key: "createdAt", header: "Joined", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
                  { key: "lastLogin", header: "Last Login", render: r => <span className="text-slate-500 text-sm">{r.lastLogin ? formatDate(r.lastLogin as string) : "Never"}</span> },
                  { key: "isActive", header: "Status", render: r => <span className={r.isActive ? "badge-green" : "badge-red"}>{r.isActive ? "Active" : "Inactive"}</span> },
                  { key: "id", header: "Actions", render: r => (
                    <button onClick={e => { e.stopPropagation(); handleToggle(r.id as string, r.name as string, r.isActive as boolean); }}
                      className={`text-xs font-semibold px-2 py-1 rounded ${r.isActive ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-forest-50 text-brand-primary hover:bg-forest-100"}`}>
                      {r.isActive ? "Deactivate" : "Activate"}
                    </button>
                  )},
                ]} />
            </div>
          </div>
        );

      case "roles":
        return (
          <div className="space-y-6">
            <PageHeader title="Role Permissions" subtitle="Configure what each role can access and do." />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Object.entries(ROLE_PERMS).map(([role, perms]) => (
                <motion.div key={role} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-forest-50 rounded-xl flex items-center justify-center"><RiShieldLine className="text-brand-primary" size={20} /></div>
                    <div><div className="font-bold text-slate-800">{ROLE_LABELS[role]}</div><div className="text-slate-400 text-xs">{perms.length} permissions</div></div>
                  </div>
                  <div className="space-y-2">
                    {perms.map(perm => (
                      <div key={perm} className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-4 bg-forest-100 rounded flex items-center justify-center flex-shrink-0"><RiCheckLine className="text-brand-primary" size={10} /></div>
                        <span className="text-slate-600">{perm}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "subscriptions":
        return (
          <div className="space-y-6">
            <PageHeader title="Subscription Management" subtitle="Platform plans, billing, and company subscriptions." />
            <div className="grid md:grid-cols-3 gap-6">
              {SUBSCRIPTION_PLANS.map((plan, i) => (
                <motion.div key={plan.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className={`premium-card p-6 relative ${plan.id === "enterprise" ? "border-2 border-brand-primary" : ""}`}>
                  {plan.id === "enterprise" && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</div>}
                  <h3 className="font-bold text-slate-800 text-lg mb-1">{plan.name}</h3>
                  <div className="font-extrabold text-brand-primary text-3xl mb-1">Rs.{plan.price.toLocaleString()}<span className="text-slate-400 text-sm font-normal">/mo</span></div>
                  <div className="text-slate-400 text-sm mb-4">{plan.users === -1 ? "Unlimited users" : `Up to ${plan.users} users`}</div>
                  <div className="space-y-2">
                    {plan.features.map(f => <div key={f} className="flex items-center gap-2 text-sm"><RiCheckLine className="text-brand-primary flex-shrink-0" size={14} /><span className="text-slate-600">{f}</span></div>)}
                  </div>
                  <div className="mt-5 text-xs text-slate-400">
                    <span className="font-semibold">Active companies:</span> {MOCK_COMPANIES.filter(c => c.subscription === plan.id).length}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 mb-4">Company Subscriptions</h3>
              <DataTable data={MOCK_COMPANIES} searchKey="name" searchPlaceholder="Search companies..."
                columns={[
                  { key: "name", header: "Company", sortable: true },
                  { key: "city", header: "City" },
                  { key: "subscription", header: "Plan", render: r => <span className={`badge-${r.subscription === "enterprise" ? "green" : r.subscription === "professional" ? "blue" : "amber"}`}>{r.subscription}</span> },
                  { key: "gstin", header: "GSTIN" },
                  { key: "createdAt", header: "Since", render: r => <span className="text-slate-500 text-sm">{r.createdAt}</span> },
                ]} />
            </div>
          </div>
        );

      case "logs":
        return (
          <div className="space-y-6">
            <PageHeader title="Audit Logs" subtitle="Complete system activity trail and compliance records."
              actions={<button onClick={downloadAuditPDF} className="btn-primary text-sm"><RiDownloadLine size={16} />Export PDF</button>} />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard title="Total Events" value={MOCK_AUDIT_LOGS.length} subtitle="All actions logged" icon={<FiActivity />} color="green" />
              <StatsCard title="CREATE Events" value={MOCK_AUDIT_LOGS.filter(l => l.action === "CREATE").length} subtitle="New records" icon={<RiAddLine />} color="blue" />
              <StatsCard title="UPDATE Events" value={MOCK_AUDIT_LOGS.filter(l => l.action === "UPDATE").length} subtitle="Modifications" icon={<RiSettingsLine />} color="amber" />
              <StatsCard title="Unique Users" value={new Set(MOCK_AUDIT_LOGS.map(l => l.userId)).size} subtitle="Acting users" icon={<RiUserLine />} color="purple" />
            </div>
            <div className="premium-card p-6">
              <DataTable data={MOCK_AUDIT_LOGS} searchKey="action" searchPlaceholder="Search events..."
                columns={[
                  { key: "timestamp", header: "Time", render: r => <span className="text-slate-500 text-xs font-mono">{(r.timestamp as string).replace("T", " ").substring(0, 16)}</span> },
                  { key: "userName", header: "User" },
                  { key: "action", header: "Action", render: r => <span className={`badge-${r.action === "CREATE" ? "green" : r.action === "DELETE" ? "red" : "blue"} text-xs`}>{r.action}</span> },
                  { key: "module", header: "Module", render: r => <span className="badge-blue text-xs">{r.module}</span> },
                  { key: "resourceType", header: "Resource" },
                  { key: "ipAddress", header: "IP Address", render: r => <span className="font-mono text-xs text-slate-400">{r.ipAddress}</span> },
                ]} pageSize={10} />
            </div>
          </div>
        );

      case "monitor":
        return (
          <div className="space-y-6">
            <PageHeader title="System Monitor" subtitle="Real-time platform health, performance, and uptime." />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard title="Uptime" value="99.97%" subtitle="30-day average" icon={<FiActivity />} color="green" />
              <StatsCard title="Avg Response" value="142ms" subtitle="API latency" icon={<RiBarChartLine />} color="blue" />
              <StatsCard title="Active Sessions" value="24" subtitle="Live users" icon={<RiUserLine />} color="amber" />
              <StatsCard title="DB Queries" value="18.4K" subtitle="Today" icon={<RiSettingsLine />} color="purple" />
            </div>
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 mb-5">24-Hour Request Volume</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={SYSTEM_METRICS} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="time" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="requests" fill="#166534" radius={[4, 4, 0, 0]} name="Requests" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="premium-card p-6">
                <h3 className="font-bold text-slate-800 mb-4">Service Status</h3>
                <div className="space-y-3">
                  {[["API Gateway", "Operational", true], ["Database Cluster", "Operational", true], ["Storage Service", "Operational", true], ["Email Service", "Degraded", false], ["CDN", "Operational", true]].map(([service, status, ok]) => (
                    <div key={service as string} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-slate-700 text-sm">{service}</span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${ok ? "bg-forest-100 text-forest-700" : "bg-amber-100 text-amber-700"}`}>{status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="premium-card p-6">
                <h3 className="font-bold text-slate-800 mb-4">System Alerts</h3>
                <div className="space-y-3">
                  {[
                    { msg: "Email service experiencing intermittent delays", level: "warning" },
                    { msg: "Database backup completed successfully", level: "success" },
                    { msg: "SSL certificate renewed automatically", level: "success" },
                  ].map((alert, i) => (
                    <div key={i} className={`flex items-start gap-3 p-3 rounded-lg ${alert.level === "warning" ? "bg-amber-50 border border-amber-200" : "bg-forest-50 border border-forest-200"}`}>
                      <FiAlertTriangle className={alert.level === "warning" ? "text-amber-500 flex-shrink-0 mt-0.5" : "text-brand-primary flex-shrink-0 mt-0.5"} size={14} />
                      <span className="text-sm text-slate-700">{alert.msg}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <PageHeader title="Security Settings" subtitle="Platform security, access controls, and session management." />
            <div className="grid md:grid-cols-2 gap-6">
              <div className="premium-card p-6">
                <h3 className="font-bold text-slate-800 mb-5 flex items-center gap-2"><FiLock className="text-brand-primary" size={18} />Authentication Settings</h3>
                <div className="space-y-4">
                  {[
                    { label: "Two-Factor Authentication (2FA)", enabled: true },
                    { label: "Single Sign-On (SSO)", enabled: false },
                    { label: "Session Timeout (30 min)", enabled: true },
                    { label: "IP Whitelist", enabled: false },
                    { label: "Login Attempt Lockout", enabled: true },
                  ].map(setting => (
                    <div key={setting.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-slate-700 text-sm font-medium">{setting.label}</span>
                      <button onClick={() => toast.success(`${setting.label} ${setting.enabled ? "disabled" : "enabled"}`)}
                        className={`relative w-10 h-5 rounded-full transition-colors ${setting.enabled ? "bg-brand-primary" : "bg-gray-300"}`}>
                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${setting.enabled ? "left-5.5 translate-x-0.5" : "left-0.5"}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="premium-card p-6">
                <h3 className="font-bold text-slate-800 mb-5">Active Sessions</h3>
                <div className="space-y-3">
                  {users.filter(u => u.isActive && u.lastLogin).slice(0, 5).map(u => (
                    <div key={u.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-slate-700 text-sm">{u.name}</div>
                        <div className="text-slate-400 text-xs">{ROLE_LABELS[u.role]} • Last active: {u.lastLogin ? formatDate(u.lastLogin) : "—"}</div>
                      </div>
                      <button onClick={() => { toggleUserActive(u.id); setTimeout(() => toggleUserActive(u.id), 100); toast.success(`Session ended for ${u.name}`); }}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold">Revoke</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "companies":
        return (
          <div className="space-y-6">
            <PageHeader title="All Companies" subtitle="Platform-wide company directory and management." />
            <div className="grid md:grid-cols-2 gap-6">
              {MOCK_COMPANIES.map(company => (
                <motion.div key={company.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="premium-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-slate-800">{company.name}</h3>
                      <p className="text-slate-400 text-sm">{company.city}, {company.state}</p>
                    </div>
                    <span className="badge-green capitalize">{company.subscription}</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-slate-600">
                    <div><span className="font-medium">GSTIN:</span> <span className="font-mono">{company.gstin}</span></div>
                    <div><span className="font-medium">Phone:</span> {company.phone}</div>
                    <div><span className="font-medium">Email:</span> {company.email}</div>
                    <div><span className="font-medium">Industry:</span> {company.industry}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="space-y-6">
            <PageHeader title="Platform Settings" subtitle="Global platform configuration and defaults." />
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Email Notifications", items: ["Low stock alerts", "New order notifications", "Invoice reminders", "Delivery updates"] },
                { title: "Report Defaults", items: ["Auto-generate monthly P&L", "Send GST report reminders", "Weekly sales digest", "Supplier performance alerts"] },
                { title: "Data Retention", items: ["Keep audit logs: 2 years", "Archive orders: 5 years", "Invoice retention: 7 years", "Auto-archive inactive data"] },
                { title: "Integration Settings", items: ["GST Portal sync enabled", "Bank statement import", "Multi-currency: disabled", "API webhooks: enabled"] },
              ].map(section => (
                <div key={section.title} className="premium-card p-6">
                  <h3 className="font-bold text-slate-800 mb-4">{section.title}</h3>
                  <div className="space-y-3">
                    {section.items.map(item => (
                      <div key={item} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-slate-700 text-sm">{item}</span>
                        <button onClick={() => toast.success(`Setting updated`)} className="text-xs text-brand-primary font-semibold hover:underline">Edit</button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <PageHeader title="System Administration" subtitle="Platform overview, user management, and security controls."
              actions={
                <div className="flex gap-2">
                  <button onClick={downloadAuditPDF} className="btn-secondary text-sm"><RiDownloadLine size={16} />Audit PDF</button>
                  <button onClick={() => setAddUserModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Add User</button>
                </div>
              } />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard title="Total Users" value={users.length} subtitle="Registered accounts" icon={<RiUserLine />} color="green" onClick={() => navigate("/dashboard/admin/users")} />
              <StatsCard title="Active Users" value={activeUsers} subtitle="Can access system" icon={<RiCheckLine />} color="blue" onClick={() => navigate("/dashboard/admin/users")} />
              <StatsCard title="Inactive" value={users.length - activeUsers} subtitle="Access revoked" icon={<RiToggleLine />} color="red" onClick={() => navigate("/dashboard/admin/users")} />
              <StatsCard title="Audit Events" value={MOCK_AUDIT_LOGS.length} subtitle="Logged activities" icon={<FiActivity />} color="amber" onClick={() => navigate("/dashboard/admin/logs")} />
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="premium-card p-6">
                <h3 className="font-bold text-slate-800 mb-4">User Distribution</h3>
                <div className="space-y-2">
                  {Object.entries(byRole).map(([role, count]) => (
                    <div key={role} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                      <span className="text-slate-600 text-sm">{ROLE_LABELS[role]}</span>
                      <span className="font-bold text-brand-primary">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="premium-card p-6 lg:col-span-2">
                <h3 className="font-bold text-slate-800 mb-4">Quick Navigation</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "User Management", path: "/dashboard/admin/users", icon: RiUserLine, color: "text-brand-primary bg-forest-50 hover:bg-forest-100" },
                    { label: "Role Permissions", path: "/dashboard/admin/roles", icon: RiShieldLine, color: "text-blue-600 bg-blue-50 hover:bg-blue-100" },
                    { label: "Subscriptions", path: "/dashboard/admin/subscriptions", icon: RiMoneyDollarCircleLine, color: "text-amber-600 bg-amber-50 hover:bg-amber-100" },
                    { label: "Audit Logs", path: "/dashboard/admin/logs", icon: FiActivity, color: "text-purple-600 bg-purple-50 hover:bg-purple-100" },
                    { label: "System Monitor", path: "/dashboard/admin/monitor", icon: RiBarChartLine, color: "text-teal-600 bg-teal-50 hover:bg-teal-100" },
                    { label: "Security", path: "/dashboard/admin/security", icon: FiLock, color: "text-slate-600 bg-slate-50 hover:bg-slate-100" },
                  ].map(({ label, path, icon: Icon, color }) => (
                    <button key={path} onClick={() => navigate(path)} className={`flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${color}`}>
                      <Icon size={18} />{label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <DashboardLayout>
      {renderContent()}
      <Modal isOpen={addUserModal} onClose={() => setAddUserModal(false)} title="Add New User">
        <form onSubmit={handleAddUser} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label><input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Email *</label><input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile</label><input value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} className="input-field" /></div>
          <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Role *</label>
            <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className="input-field">
              {Object.entries(ROLE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <button type="submit" className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Add User</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
