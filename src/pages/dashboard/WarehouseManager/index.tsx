import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  RiBox3Line, RiTruckLine, RiCheckLine, RiMapPinLine,
  RiAddLine, RiBarChartLine, RiDownloadLine, RiAlertLine,
  RiExchangeLine, RiFileListLine,
} from "react-icons/ri";
import { FiPackage } from "react-icons/fi";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/features/StatsCard";
import PageHeader from "@/components/features/PageHeader";
import DataTable from "@/components/features/DataTable";
import Modal from "@/components/features/Modal";
import { useAppStore } from "@/stores/appStore";
import { formatNumber, getStatusColor, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import jsPDF from "jspdf";

const GRN_WEEKLY = [
  { day: "Mon", received: 120, dispatched: 85 },
  { day: "Tue", received: 240, dispatched: 180 },
  { day: "Wed", received: 180, dispatched: 220 },
  { day: "Thu", received: 310, dispatched: 240 },
  { day: "Fri", received: 280, dispatched: 190 },
  { day: "Sat", received: 90, dispatched: 60 },
];

const PICKING_QUEUE = [
  { id: "pick_001", orderRef: "SO2605003", items: 3, location: "A-01, C-01", priority: "high", assignedTo: "Raj Kumar" },
  { id: "pick_002", orderRef: "SO2605002", items: 2, location: "A-02, D-01", priority: "medium", assignedTo: "Priya M." },
  { id: "pick_003", orderRef: "SO2605004", items: 5, location: "B-01, C-01", priority: "low", assignedTo: "Unassigned" },
];

export default function WarehouseManagerDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { inventory, warehouses, stockTransfers, grns, purchaseOrders, receiveTransfer, receiveGRN, currentUser, adjustStock } = useAppStore();
  const [grnModal, setGrnModal] = useState(false);
  const [selectedPO, setSelectedPO] = useState("");
  const [adjustModal, setAdjustModal] = useState<{ open: boolean; itemId: string; name: string }>({ open: false, itemId: "", name: "" });
  const [adjustAmt, setAdjustAmt] = useState("");

  const path = location.pathname;
  const activeTab = path.includes("/map") ? "map"
    : path.includes("/grn") ? "grn"
    : path.includes("/dispatch") ? "dispatch"
    : path.includes("/transfers") ? "transfers"
    : path.includes("/picking") ? "picking"
    : path.includes("/packing") ? "packing"
    : path.includes("/audit") ? "audit"
    : path.includes("/reports") ? "reports"
    : path.includes("/inventory") ? "inventory"
    : "dashboard";

  const totalUnits = inventory.reduce((s, i) => s + i.quantity, 0);
  const inTransit = stockTransfers.filter(t => t.status === "in_transit");
  const pendingGRN = purchaseOrders.filter(po => po.status === "approved" || po.status === "sent" || po.status === "partial");

  const handleReceiveTransfer = (transferId: string) => {
    receiveTransfer(transferId);
    toast.success("Transfer received — inventory updated across all dashboards");
  };

  const handleGRN = (e: React.FormEvent) => {
    e.preventDefault();
    const po = purchaseOrders.find(p => p.id === selectedPO);
    if (!po) return;
    receiveGRN({
      poId: po.id, poNumber: po.poNumber, supplierId: po.supplierId, supplierName: po.supplierName,
      warehouseId: po.warehouseId, warehouseName: po.warehouseName, status: "completed",
      items: po.items.map(item => ({ id: item.id, productId: item.productId, productName: item.productName, sku: item.sku, orderedQty: item.orderedQty, receivedQty: item.orderedQty, condition: "good" })),
      receivedBy: currentUser?.id || "", receivedAt: new Date().toISOString(),
    });
    toast.success("GRN created — inventory updated. Supplier dashboard shows delivery confirmed.");
    setGrnModal(false); setSelectedPO("");
  };

  const downloadWarehouseReport = () => {
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(20); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods — Warehouse Operations Report", 15, 20);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString("en-IN")}`, 15, 32);
    doc.setTextColor(30, 41, 59);
    let y = 55;
    doc.setFontSize(12); doc.setFont("helvetica", "bold"); doc.text("Warehouse Utilization", 15, y); y += 8;
    warehouses.forEach(wh => {
      const pct = Math.round((wh.usedCapacity / wh.totalCapacity) * 100);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      doc.text(`${wh.name}: ${pct}% (${wh.usedCapacity.toLocaleString()} / ${wh.totalCapacity.toLocaleString()} sq ft)`, 18, y); y += 7;
    });
    y += 5;
    doc.setFontSize(12); doc.setFont("helvetica", "bold"); doc.text("Inventory Summary", 15, y); y += 8;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["Product", "SKU", "Qty", "Rack", "Warehouse"].forEach((h, i) => doc.text(h, [18, 70, 110, 130, 160][i], y + 6));
    y += 12; doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    inventory.slice(0, 12).forEach(item => {
      doc.text(item.productName.substring(0, 28), 18, y); doc.text(item.sku, 70, y);
      doc.text(item.quantity.toString(), 110, y); doc.text(item.rackId || "—", 130, y);
      doc.text(item.warehouseName.substring(0, 20), 155, y); y += 7;
    });
    doc.save(`Warehouse_Report_${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("Warehouse report downloaded");
  };

  const renderTab = () => {
    if (activeTab === "inventory") {
      return (
        <div className="space-y-6">
          <PageHeader title="Warehouse Inventory" subtitle="Real-time stock across all warehouse locations."
            actions={<button onClick={downloadWarehouseReport} className="btn-primary text-sm"><RiDownloadLine size={16} />PDF Report</button>} />
          <DataTable data={inventory} searchKey="productName" searchPlaceholder="Search inventory..."
            columns={[
              { key: "productName", header: "Product", sortable: true },
              { key: "sku", header: "SKU" },
              { key: "warehouseName", header: "Warehouse" },
              { key: "rackId", header: "Rack", render: r => <span className="text-slate-500 font-mono text-xs">{r.rackId || "—"}</span> },
              { key: "quantity", header: "Qty", sortable: true, render: r => <span className={`font-bold ${(r.quantity as number) <= 15 ? "text-red-600" : "text-brand-primary"}`}>{r.quantity}</span> },
              { key: "availableQuantity", header: "Available" },
              { key: "lastUpdated", header: "Updated", render: r => <span className="text-slate-400 text-xs">{r.lastUpdated}</span> },
              { key: "id", header: "Adjust", render: r => <button onClick={e => { e.stopPropagation(); setAdjustModal({ open: true, itemId: r.id as string, name: r.productName as string }); }} className="text-brand-primary text-xs font-semibold hover:underline">Adjust</button> },
            ]} />
        </div>
      );
    }
    if (activeTab === "grn") {
      return (
        <div className="space-y-6">
          <PageHeader title="Goods Receiving" subtitle="Record incoming goods from supplier deliveries."
            actions={<button onClick={() => setGrnModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Create GRN</button>} />
          {pendingGRN.length > 0 && (
            <div className="premium-card p-5 bg-amber-50 border-2 border-amber-200">
              <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2"><RiAlertLine size={16} />{pendingGRN.length} POs awaiting receipt</h3>
              <div className="space-y-2">{pendingGRN.map(po => (
                <div key={po.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <div><div className="font-semibold text-slate-800 text-sm">{po.poNumber}</div><div className="text-slate-400 text-xs">{po.supplierName}</div></div>
                  <button onClick={() => { setSelectedPO(po.id); setGrnModal(true); }} className="btn-primary text-xs py-1.5 px-3">Receive</button>
                </div>
              ))}</div>
            </div>
          )}
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-4">GRN History</h3>
            <DataTable data={grns} searchKey="grnNumber" searchPlaceholder="Search GRNs..."
              columns={[
                { key: "grnNumber", header: "GRN #" },
                { key: "poNumber", header: "PO Reference" },
                { key: "supplierName", header: "Supplier" },
                { key: "warehouseName", header: "Warehouse" },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
                { key: "receivedAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.receivedAt as string)}</span> },
              ]} emptyMessage="No GRNs yet." />
          </div>
        </div>
      );
    }
    if (activeTab === "transfers") {
      return (
        <div className="space-y-6">
          <PageHeader title="Stock Transfers" subtitle="Manage inbound and outbound warehouse transfers." />
          {inTransit.length > 0 && (
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 mb-4">Awaiting Receipt</h3>
              <div className="space-y-3">{inTransit.map(t => (
                <div key={t.id} className="flex items-center justify-between p-4 bg-amber-50 border border-amber-100 rounded-xl">
                  <div><div className="font-semibold text-slate-800">{t.transferNumber}</div><div className="text-slate-500 text-sm">{t.fromWarehouseName} → {t.toWarehouseName}</div></div>
                  <button onClick={() => handleReceiveTransfer(t.id)} className="btn-primary text-sm"><RiCheckLine size={14} />Mark Received</button>
                </div>
              ))}</div>
            </div>
          )}
          <div className="premium-card p-6">
            <DataTable data={stockTransfers} searchKey="transferNumber" searchPlaceholder="Search transfers..."
              columns={[
                { key: "transferNumber", header: "Transfer #" },
                { key: "fromWarehouseName", header: "From" },
                { key: "toWarehouseName", header: "To" },
                { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{(r.status as string).replace("_", " ")}</span> },
                { key: "createdAt", header: "Created", render: r => <span className="text-slate-500 text-sm">{formatDate(r.createdAt as string)}</span> },
              ]} />
          </div>
        </div>
      );
    }
    if (activeTab === "picking") {
      return (
        <div className="space-y-6">
          <PageHeader title="Picking Queue" subtitle="Order picking tasks for warehouse staff." />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <StatsCard title="Pending Picks" value={PICKING_QUEUE.length} subtitle="In queue" icon={<FiPackage />} color="amber" />
            <StatsCard title="High Priority" value={PICKING_QUEUE.filter(p => p.priority === "high").length} subtitle="Urgent" icon={<RiAlertLine />} color="red" />
            <StatsCard title="Completed Today" value={8} subtitle="Fulfilled" icon={<RiCheckLine />} color="green" />
          </div>
          <div className="space-y-4">
            {PICKING_QUEUE.map(task => (
              <div key={task.id} className={`premium-card p-5 border-l-4 ${task.priority === "high" ? "border-red-500" : task.priority === "medium" ? "border-amber-500" : "border-gray-300"}`}>
                <div className="flex items-start justify-between">
                  <div><div className="font-bold text-slate-800">{task.orderRef}</div><div className="text-slate-500 text-sm">{task.items} items | Locations: {task.location}</div><div className="text-slate-400 text-xs mt-1">Assigned: {task.assignedTo}</div></div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${task.priority === "high" ? "bg-red-100 text-red-700" : task.priority === "medium" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-600"}`}>{task.priority}</span>
                    <button onClick={() => toast.success(`Picking task ${task.orderRef} started`)} className="btn-primary text-xs py-1.5 px-3">Start Picking</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (activeTab === "packing") {
      const packingItems = grns.map(g => ({ ...g, packStatus: "ready", boxCount: Math.ceil(g.items.reduce((s, i) => s + i.receivedQty, 0) / 10) }));
      return (
        <div className="space-y-6">
          <PageHeader title="Packing" subtitle="Prepare outbound shipments for dispatch." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Ready to Pack" value={packingItems.length} subtitle="Orders" icon={<FiPackage />} color="green" />
            <StatsCard title="Packed Today" value={5} subtitle="Completed" icon={<RiCheckLine />} color="blue" />
            <StatsCard title="Dispatched" value={3} subtitle="Shipped out" icon={<RiTruckLine />} color="amber" />
            <StatsCard title="Pending" value={2} subtitle="In queue" icon={<RiAlertLine />} color="purple" />
          </div>
          <div className="space-y-3">
            {packingItems.map(item => (
              <div key={item.id} className="premium-card p-4 flex items-center justify-between">
                <div><div className="font-bold text-slate-800">{item.grnNumber}</div><div className="text-slate-500 text-sm">PO: {item.poNumber} | {item.boxCount} boxes estimated</div></div>
                <button onClick={() => toast.success(`Packing started for ${item.grnNumber}`)} className="btn-primary text-sm">Start Packing</button>
              </div>
            ))}
            {packingItems.length === 0 && <div className="text-center py-12 text-slate-400">No items ready for packing</div>}
          </div>
        </div>
      );
    }
    if (activeTab === "audit") {
      return (
        <div className="space-y-6">
          <PageHeader title="Inventory Audit" subtitle="Physical count verification and discrepancy resolution."
            actions={<button onClick={downloadWarehouseReport} className="btn-primary text-sm"><RiDownloadLine size={16} />Audit Report PDF</button>} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Items Audited" value={inventory.length} subtitle="Total SKUs" icon={<RiBox3Line />} color="green" />
            <StatsCard title="Discrepancies" value={2} subtitle="Count mismatches" icon={<RiAlertLine />} color="red" />
            <StatsCard title="Last Audit" value="May 20" subtitle="2026" icon={<RiFileListLine />} color="blue" />
            <StatsCard title="Accuracy" value="99.2%" subtitle="Count accuracy" icon={<RiCheckLine />} color="amber" />
          </div>
          <div className="premium-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 border-b">{["Product", "SKU", "System Qty", "Physical Count", "Variance", "Action"].map(h => <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase">{h}</th>)}</tr></thead>
                <tbody>
                  {inventory.map((item, i) => {
                    const physCount = item.quantity + (i % 3 === 0 ? -2 : 0);
                    const variance = physCount - item.quantity;
                    return (
                      <tr key={item.id} className={`border-b border-gray-50 hover:bg-gray-50 ${variance !== 0 ? "bg-red-50" : ""}`}>
                        <td className="py-3 px-4 font-semibold text-slate-800">{item.productName}</td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-500">{item.sku}</td>
                        <td className="py-3 px-4 font-bold text-brand-primary">{item.quantity}</td>
                        <td className="py-3 px-4">{physCount}</td>
                        <td className="py-3 px-4"><span className={`font-bold ${variance < 0 ? "text-red-600" : variance > 0 ? "text-brand-primary" : "text-slate-400"}`}>{variance > 0 ? `+${variance}` : variance}</span></td>
                        <td className="py-3 px-4">{variance !== 0 ? <button onClick={() => { adjustStock(item.id, variance, "Audit correction"); toast.success("Variance corrected"); }} className="text-brand-primary text-xs font-semibold hover:underline">Correct</button> : <span className="text-slate-400 text-xs">Matched</span>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }
    if (activeTab === "reports") {
      return (
        <div className="space-y-6">
          <PageHeader title="Warehouse Reports" subtitle="Inflow, outflow, and operational analytics."
            actions={<button onClick={downloadWarehouseReport} className="btn-primary text-sm"><RiDownloadLine size={16} />Download PDF</button>} />
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">Weekly Inflow vs Outflow</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={GRN_WEEKLY} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="received" fill="#166534" radius={[4, 4, 0, 0]} name="Received" />
                <Bar dataKey="dispatched" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Dispatched" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {warehouses.map(wh => {
            const pct = Math.round((wh.usedCapacity / wh.totalCapacity) * 100);
            return (
              <div key={wh.id} className="premium-card p-6">
                <h3 className="font-bold text-slate-800 mb-4">{wh.name} — Rack Utilization</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {wh.racks.map(rack => {
                    const rp = Math.round((rack.used / rack.capacity) * 100);
                    return (
                      <div key={rack.id} className={`p-3 rounded-xl text-center ${rp > 80 ? "bg-red-50 border-2 border-red-200" : rp > 60 ? "bg-amber-50 border-2 border-amber-200" : "bg-forest-50 border-2 border-forest-200"}`}>
                        <div className="font-bold text-slate-800">{rack.code}</div>
                        <div className="text-slate-500 text-xs">{rack.zone}</div>
                        <div className={`text-xl font-extrabold ${rp > 80 ? "text-red-600" : rp > 60 ? "text-amber-600" : "text-brand-primary"}`}>{rp}%</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    // Default dashboard
    return (
      <div className="space-y-8">
        <PageHeader title="Warehouse Operations" subtitle="Manage incoming goods, inventory, and stock movements."
          actions={
            <div className="flex gap-2">
              <button onClick={downloadWarehouseReport} className="btn-secondary text-sm"><RiDownloadLine size={16} />PDF</button>
              <button onClick={() => setGrnModal(true)} className="btn-primary text-sm"><RiAddLine size={16} />Create GRN</button>
            </div>
          } />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Stock" value={formatNumber(totalUnits)} subtitle="Units across all locations" icon={<RiBox3Line />} color="green" onClick={() => navigate("/dashboard/warehouse/inventory")} />
          <StatsCard title="Warehouses" value={warehouses.length} subtitle="Active facilities" icon={<RiMapPinLine />} color="blue" onClick={() => navigate("/dashboard/warehouse/map")} />
          <StatsCard title="In-Transit" value={inTransit.length} subtitle="Awaiting receipt" icon={<RiTruckLine />} color="amber" onClick={() => navigate("/dashboard/warehouse/transfers")} />
          <StatsCard title="Pending GRNs" value={pendingGRN.length} subtitle="POs awaiting receipt" icon={<RiBarChartLine />} color="purple" onClick={() => navigate("/dashboard/warehouse/grn")} />
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          {warehouses.map(wh => {
            const pct = Math.round((wh.usedCapacity / wh.totalCapacity) * 100);
            return (
              <div key={wh.id} className="premium-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div><h3 className="font-bold text-slate-800">{wh.name}</h3><p className="text-slate-400 text-sm">{wh.city}, {wh.state}</p></div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${pct > 80 ? "bg-red-100 text-red-700" : pct > 60 ? "bg-amber-100 text-amber-700" : "bg-forest-100 text-brand-primary"}`}>{pct}% Used</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-3">
                  <div className={`h-full rounded-full ${pct > 80 ? "bg-red-500" : pct > 60 ? "bg-amber-500" : "bg-brand-primary"}`} style={{ width: `${pct}%` }} />
                </div>
                <div className="flex justify-between text-sm text-slate-500">
                  <span>{formatNumber(wh.usedCapacity)} sq ft used</span>
                  <span>{formatNumber(wh.totalCapacity - wh.usedCapacity)} sq ft free</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {wh.racks.slice(0, 6).map(rack => {
                    const rp = Math.round((rack.used / rack.capacity) * 100);
                    return (
                      <div key={rack.id} className={`p-2 rounded-lg text-center text-xs ${rp > 80 ? "bg-red-50 border border-red-200" : rp > 60 ? "bg-amber-50 border border-amber-200" : "bg-forest-50 border border-forest-200"}`}>
                        <div className="font-bold text-slate-700">{rack.code}</div>
                        <div className="text-slate-400">{rack.zone.slice(0, 4)}</div>
                        <div className={`font-semibold ${rp > 80 ? "text-red-600" : "text-brand-primary"}`}>{rp}%</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        {inTransit.length > 0 && (
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">Transfers Awaiting Receipt</h3>
            <div className="space-y-3">
              {inTransit.map(t => (
                <div key={t.id} className="flex items-center justify-between p-4 bg-amber-50 border border-amber-100 rounded-xl">
                  <div><div className="font-semibold text-slate-800">{t.transferNumber}</div><div className="text-slate-500 text-sm">{t.fromWarehouseName} → {t.toWarehouseName}</div><div className="text-slate-400 text-xs mt-1">{t.items.map(i => `${i.productName} (${i.shippedQty})`).join(", ")}</div></div>
                  <button onClick={() => handleReceiveTransfer(t.id)} className="btn-primary text-sm"><RiCheckLine size={14} />Mark Received</button>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 mb-4">Recent GRNs</h3>
          <DataTable data={grns}
            columns={[
              { key: "grnNumber", header: "GRN #" },
              { key: "poNumber", header: "PO Reference" },
              { key: "supplierName", header: "Supplier" },
              { key: "warehouseName", header: "Warehouse" },
              { key: "status", header: "Status", render: r => <span className={getStatusColor(r.status as string)}>{r.status}</span> },
              { key: "receivedAt", header: "Date", render: r => <span className="text-slate-500 text-sm">{formatDate(r.receivedAt as string)}</span> },
            ]} pageSize={5} emptyMessage="No GRNs yet." />
        </div>
      </div>
    );
  };

  return (
    <DashboardLayout>
      {renderTab()}
      <Modal isOpen={grnModal} onClose={() => { setGrnModal(false); setSelectedPO(""); }} title="Create Goods Receipt Note (GRN)">
        <form onSubmit={handleGRN} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Select Purchase Order</label>
            <select required value={selectedPO} onChange={e => setSelectedPO(e.target.value)} className="input-field">
              <option value="">Choose a PO...</option>
              {pendingGRN.map(po => <option key={po.id} value={po.id}>{po.poNumber} - {po.supplierName}</option>)}
            </select></div>
          {selectedPO && (
            <div className="p-4 bg-forest-50 rounded-xl border border-forest-200">
              {purchaseOrders.find(p => p.id === selectedPO)?.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm py-1"><span>{item.productName}</span><span className="font-semibold text-brand-primary">{item.orderedQty} units</span></div>
              ))}
            </div>
          )}
          <div className="p-3 bg-forest-50 rounded-lg text-xs text-brand-primary border border-forest-200">Receiving this GRN will update inventory and notify the Supplier dashboard of delivery confirmation.</div>
          <button type="submit" disabled={!selectedPO} className="btn-primary w-full justify-center py-3"><RiCheckLine size={16} />Receive Goods & Update Inventory</button>
        </form>
      </Modal>
      <Modal isOpen={adjustModal.open} onClose={() => setAdjustModal({ open: false, itemId: "", name: "" })} title="Adjust Stock" subtitle={adjustModal.name}>
        <form onSubmit={e => { e.preventDefault(); adjustStock(adjustModal.itemId, Number(adjustAmt), "Warehouse audit correction"); toast.success("Stock adjusted"); setAdjustModal({ open: false, itemId: "", name: "" }); setAdjustAmt(""); }} className="space-y-4">
          <div><label className="block text-sm font-semibold text-slate-700 mb-2">Adjustment (+/-)</label>
            <input required type="number" value={adjustAmt} onChange={e => setAdjustAmt(e.target.value)} className="input-field" placeholder="e.g. -5 or +10" /></div>
          <button type="submit" className="btn-primary w-full justify-center py-3">Apply</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
