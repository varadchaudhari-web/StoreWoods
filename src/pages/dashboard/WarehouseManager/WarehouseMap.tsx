import { useState } from "react";
import { motion } from "framer-motion";
import { RiBox3Line, RiMapPinLine, RiBarChartLine, RiDownloadLine, RiCheckLine } from "react-icons/ri";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/features/PageHeader";
import StatsCard from "@/components/features/StatsCard";
import Modal from "@/components/features/Modal";
import DataTable from "@/components/features/DataTable";
import { useAppStore } from "@/stores/appStore";
import { formatNumber, getStatusColor } from "@/lib/utils";
import { toast } from "sonner";
import jsPDF from "jspdf";

const RACK_STYLE = (pct: number) => {
  if (pct >= 90) return { bg: "bg-red-50 border-red-300", text: "text-red-700", bar: "bg-red-500", label: "Critical" };
  if (pct >= 70) return { bg: "bg-amber-50 border-amber-300", text: "text-amber-700", bar: "bg-amber-500", label: "High" };
  if (pct >= 40) return { bg: "bg-blue-50 border-blue-200", text: "text-blue-700", bar: "bg-blue-500", label: "Moderate" };
  return { bg: "bg-forest-50 border-forest-200", text: "text-forest-700", bar: "bg-brand-primary", label: "Healthy" };
};

export default function WarehouseMapPage() {
  const { warehouses, inventory } = useAppStore();
  const [activeWH, setActiveWH] = useState(warehouses[0]?.id);
  const [rackDetail, setRackDetail] = useState<Record<string, unknown> | null>(null);

  const currentWH = warehouses.find(w => w.id === activeWH);
  const whInventory = inventory.filter(i => i.warehouseId === activeWH);
  const totalUnits = whInventory.reduce((s, i) => s + i.quantity, 0);
  const utilizationPct = currentWH ? Math.round((currentWH.usedCapacity / currentWH.totalCapacity) * 100) : 0;

  const downloadMapReport = () => {
    if (!currentWH) return;
    const doc = new jsPDF();
    doc.setFillColor(22, 101, 52); doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(18); doc.setFont("helvetica", "bold");
    doc.text("StoreWoods — Warehouse Map Report", 15, 20);
    doc.setFontSize(9); doc.setFont("helvetica", "normal");
    doc.text(`Warehouse: ${currentWH.name} | Generated: ${new Date().toLocaleString("en-IN")}`, 15, 32);
    doc.setTextColor(30, 41, 59); let y = 52;
    doc.setFontSize(11); doc.setFont("helvetica", "bold"); doc.text("Rack Summary", 15, y); y += 8;
    doc.setFillColor(243, 244, 246); doc.rect(15, y, 180, 9, "F");
    doc.setFontSize(8); doc.setFont("helvetica", "bold"); doc.setTextColor(100, 116, 139);
    ["Rack Code", "Zone", "Capacity", "Used", "Free", "Utilization", "Status"].forEach((h, i) => doc.text(h, [18, 40, 72, 95, 115, 137, 162][i], y + 6));
    y += 12; doc.setFont("helvetica", "normal"); doc.setTextColor(30, 41, 59);
    currentWH.racks.forEach(rack => {
      const pct = Math.round((rack.used / rack.capacity) * 100);
      const status = pct >= 90 ? "Critical" : pct >= 70 ? "High" : pct >= 40 ? "Moderate" : "Healthy";
      doc.text(rack.code, 18, y); doc.text(rack.zone, 40, y); doc.text(String(rack.capacity), 72, y);
      doc.text(String(rack.used), 95, y); doc.text(String(rack.capacity - rack.used), 115, y);
      doc.text(`${pct}%`, 137, y); doc.text(status, 162, y); y += 8;
    });
    y += 5;
    doc.setFontSize(11); doc.setFont("helvetica", "bold"); doc.text(`Overall Utilization: ${utilizationPct}% | Stock Units: ${formatNumber(totalUnits)}`, 15, y);
    doc.save(`Warehouse_Map_${currentWH.name.replace(/ /g, "_")}.pdf`);
    toast.success("Warehouse map report downloaded");
  };

  // Group racks by zone
  const zoneMap = currentWH ? currentWH.racks.reduce((acc, rack) => {
    if (!acc[rack.zone]) acc[rack.zone] = [];
    acc[rack.zone].push(rack);
    return acc;
  }, {} as Record<string, typeof currentWH.racks>) : {};

  return (
    <DashboardLayout>
      <PageHeader title="Warehouse Map" subtitle="Visual floor plan with rack-level capacity and zone inventory."
        actions={<button onClick={downloadMapReport} className="btn-primary text-sm"><RiDownloadLine size={16} />Map Report PDF</button>} />

      {/* Warehouse Selector */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {warehouses.map(wh => (
          <button key={wh.id} onClick={() => setActiveWH(wh.id)}
            className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all border-2 ${
              activeWH === wh.id ? "border-brand-primary bg-forest-50 text-brand-primary" : "border-gray-200 bg-white text-slate-600 hover:border-gray-300"
            }`}>
            <div>{wh.name}</div>
            <div className="text-xs font-normal text-slate-400">{wh.city} — {Math.round((wh.usedCapacity / wh.totalCapacity) * 100)}% utilized</div>
          </button>
        ))}
      </div>

      {currentWH && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard title="Total Capacity" value={`${formatNumber(currentWH.totalCapacity)} sqft`} subtitle="Floor area" icon={<RiMapPinLine />} color="green" />
            <StatsCard title="Utilization" value={`${utilizationPct}%`} subtitle={`${formatNumber(currentWH.usedCapacity)} sqft used`} icon={<RiBarChartLine />} color={utilizationPct > 80 ? "red" : utilizationPct > 60 ? "amber" : "blue"} />
            <StatsCard title="Rack Count" value={currentWH.racks.length} subtitle="Active rack locations" icon={<RiBox3Line />} color="purple" />
            <StatsCard title="Stock Units" value={formatNumber(totalUnits)} subtitle="Items in warehouse" icon={<RiBox3Line />} color="amber" />
          </div>

          {/* Overall utilization bar */}
          <div className="premium-card p-5 mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold text-slate-700">{currentWH.name} — Overall Utilization</div>
              <span className={`text-sm font-bold ${utilizationPct > 80 ? "text-red-600" : utilizationPct > 60 ? "text-amber-600" : "text-brand-primary"}`}>{utilizationPct}%</span>
            </div>
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${utilizationPct}%` }} transition={{ duration: 0.8, ease: "easeOut" }}
                className={`h-full rounded-full ${utilizationPct > 80 ? "bg-red-500" : utilizationPct > 60 ? "bg-amber-500" : "bg-brand-primary"}`} />
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1.5">
              <span>{formatNumber(currentWH.usedCapacity)} sqft used</span>
              <span>{formatNumber(currentWH.totalCapacity - currentWH.usedCapacity)} sqft free</span>
            </div>
          </div>

          {/* Visual Map by Zone */}
          <div className="premium-card p-6 mb-8">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-slate-800">Interactive Floor Map — {currentWH.name}</h3>
                <p className="text-slate-400 text-sm">Click any rack cell to view details. Color indicates capacity utilization.</p>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-xs">
                {[["Healthy", "bg-forest-100"], ["Moderate", "bg-blue-100"], ["High", "bg-amber-100"], ["Critical", "bg-red-100"]].map(([label, color]) => (
                  <div key={label as string} className="flex items-center gap-1">
                    <div className={`w-3 h-3 rounded ${color}`} />
                    <span className="text-slate-500">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warehouse visual floor diagram */}
            <div className="border-2 border-gray-200 rounded-2xl p-4 bg-gray-50">
              {/* Entry/Exit */}
              <div className="flex items-center justify-between mb-4">
                <div className="px-3 py-1 bg-brand-secondary text-white text-xs font-bold rounded-lg">← LOADING DOCK</div>
                <div className="px-3 py-1 bg-slate-700 text-white text-xs font-bold rounded-lg">DISPATCH AREA →</div>
              </div>

              {Object.entries(zoneMap).map(([zoneName, racks]) => (
                <div key={zoneName} className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">ZONE: {zoneName}</div>
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-slate-400">{racks.length} racks</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {racks.map(rack => {
                      const pct = Math.round((rack.used / rack.capacity) * 100);
                      const s = RACK_STYLE(pct);
                      return (
                        <motion.div key={rack.id} whileHover={{ scale: 1.08, y: -2 }} whileTap={{ scale: 0.96 }}
                          onClick={() => setRackDetail({ ...rack, pct })}
                          className={`cursor-pointer p-3 rounded-xl border-2 w-20 text-center shadow-sm ${s.bg}`}>
                          <div className={`font-bold text-xs ${s.text}`}>{rack.code}</div>
                          <div className={`text-lg font-extrabold ${s.text}`}>{pct}%</div>
                          <div className="w-full h-1.5 bg-white/60 rounded-full mt-1 overflow-hidden">
                            <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${pct}%` }} />
                          </div>
                          <div className={`text-[9px] mt-1 font-semibold ${s.text}`}>{s.label}</div>
                        </motion.div>
                      );
                    })}
                    {/* Empty rack placeholders */}
                    {Array.from({ length: Math.max(0, 4 - racks.length) }).map((_, i) => (
                      <div key={`empty-${i}`} className="p-3 rounded-xl border-2 border-dashed border-gray-200 w-20 text-center opacity-40">
                        <div className="text-xs text-slate-300 font-semibold">EMPTY</div>
                        <div className="text-lg font-extrabold text-slate-200">—</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Aisle labels */}
              <div className="flex gap-4 mt-2">
                <div className="text-[10px] text-slate-300 font-medium uppercase tracking-widest">← MAIN AISLE →</div>
              </div>
            </div>
          </div>

          {/* Inventory in this warehouse */}
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 mb-5">Inventory in {currentWH.name}</h3>
            <DataTable data={whInventory} searchKey="productName" searchPlaceholder="Search products in this warehouse..."
              columns={[
                { key: "productName", header: "Product", sortable: true },
                { key: "sku", header: "SKU" },
                { key: "rackId", header: "Rack Location", render: r => <span className="font-mono text-brand-primary text-sm">{r.rackId || "—"}</span> },
                { key: "quantity", header: "Total Qty", sortable: true, render: r => <span className={`font-bold ${(r.quantity as number) <= 15 ? "text-red-600" : "text-brand-primary"}`}>{r.quantity}</span> },
                { key: "availableQuantity", header: "Available" },
                { key: "reservedQuantity", header: "Reserved" },
                { key: "lastUpdated", header: "Updated", render: r => <span className="text-slate-400 text-xs">{r.lastUpdated}</span> },
              ]} />
          </div>

          {/* Rack Detail Modal */}
          {rackDetail && (
            <Modal isOpen={!!rackDetail} onClose={() => setRackDetail(null)} title={`Rack ${rackDetail.code as string}`} subtitle={`Zone: ${rackDetail.zone as string}`}>
              <div className="space-y-3">
                {([
                  ["Rack Code", rackDetail.code],
                  ["Zone", rackDetail.zone],
                  ["Total Slots", rackDetail.capacity],
                  ["Used Slots", rackDetail.used],
                  ["Free Slots", (rackDetail.capacity as number) - (rackDetail.used as number)],
                  ["Utilization", `${rackDetail.pct}%`],
                  ["Status", RACK_STYLE(rackDetail.pct as number).label],
                ] as [string, unknown][]).map(([k, v]) => (
                  <div key={k} className="flex justify-between p-3 bg-gray-50 rounded-xl text-sm">
                    <span className="text-slate-400 font-medium">{k}</span>
                    <span className="font-semibold text-slate-800">{String(v)}</span>
                  </div>
                ))}
                <div className="p-3 bg-gray-50 rounded-xl">
                  <div className="text-slate-400 text-sm font-medium mb-2">Capacity Bar</div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${RACK_STYLE(rackDetail.pct as number).bar}`} style={{ width: `${rackDetail.pct as number}%` }} />
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{rackDetail.used as number} / {rackDetail.capacity as number} slots used</div>
                </div>
                {whInventory.filter(i => i.rackId === (rackDetail.id as string)).length > 0 && (
                  <div>
                    <div className="text-slate-700 font-semibold text-sm mb-2">Products in this rack:</div>
                    {whInventory.filter(i => i.rackId === (rackDetail.id as string)).map(item => (
                      <div key={item.id} className="flex justify-between p-2 bg-forest-50 rounded-lg text-xs mb-1">
                        <span className="text-slate-700">{item.productName}</span>
                        <span className="font-bold text-brand-primary">{item.quantity} units</span>
                      </div>
                    ))}
                  </div>
                )}
                <button onClick={() => { toast.success(`Transfer from Rack ${rackDetail.code as string} initiated`); setRackDetail(null); }} className="btn-secondary text-sm w-full justify-center">
                  <RiCheckLine size={14} />Initiate Rack Transfer
                </button>
              </div>
            </Modal>
          )}
        </>
      )}
    </DashboardLayout>
  );
}

