import React, { useState } from 'react';
import { 
  Workflow, 
  Users, 
  MapPin, 
  ArrowRight, 
  TrendingDown, 
  Check, 
  AlertTriangle, 
  Footprints,
  Clock,
  Sparkles
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { WarehouseZone } from '../types';
import { getOptimizedPickingSequence } from '../logic/decisionEngine';

export const PickingPage: React.FC = () => {
  const { zones, orders, employees, reassignPicker, acceptDecision, decisions, setSelectedOrderId } = useWarehouse();
  const [selectedZone, setSelectedZone] = useState<WarehouseZone | null>(zones.find(z => z.id === 'Zone B') || zones[0]);

  const zoneB = zones.find(z => z.id === 'Zone B') || zones[0];
  const zoneD = zones.find(z => z.id === 'Zone D') || zones[3];

  const pickingDecision = decisions.find(d => d.id === 'DEC-02' && d.status === 'PENDING');

  const { sequence, estimatedWalkingReductionPct } = getOptimizedPickingSequence(orders, selectedZone?.id || 'Zone B');

  const zonePickers = employees.filter(e => e.role === 'PICKER' && e.assignedZoneOrStation === selectedZone?.id);

  return (
    <div id="picking-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <Workflow className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Picking Operations
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dynamic picker workload allocation, wave sequencing, and warehouse zone heatmap.
          </p>
        </div>
      </div>

      {/* Top Section: WHAT SHOULD I DO NEXT? */}
      <div className="bg-white rounded-xl border border-indigo-200 p-5 shadow-xs relative overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            WHAT SHOULD I DO NEXT?
          </h3>
          <span className="text-xs text-slate-500 font-medium ml-auto">
            Picking Queue Rebalance
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
          <div className="lg:col-span-2 space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-sm">
                Reassign 1 picker from {zoneD.id} to {zoneB.id}
              </span>
              <StatusBadge status={zoneB.congestion} size="sm" />
            </div>

            <p className="text-slate-600 leading-relaxed">
              <strong>{zoneB.id} ({zoneB.name})</strong> holds <strong>{zoneB.pendingPicks} pending picks</strong> with only <strong>{zoneB.activePickers} active pickers</strong>. Average pick cycle is <strong>{zoneB.avgPickMinutes}m (+34% vs baseline)</strong>. Transferring picker Liam O’Connor from {zoneD.id} (11 picks, 3 pickers) will reduce Zone B cycle time to ~12.4m.
            </p>

            <div className="flex items-center gap-4 text-xs font-semibold text-indigo-700 bg-indigo-50/70 p-2 rounded-lg border border-indigo-100">
              <span>Expected Cycle Reduction: -7.0 min</span>
              <span>•</span>
              <span>Protected Orders: 9 orders</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0">
            {pickingDecision ? (
              <button
                onClick={() => acceptDecision('DEC-02')}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Apply Recommendation
              </button>
            ) : (
              <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-center">
                ✓ Rebalancing Active (Capacity Optimal)
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Warehouse Zone Interactive Heatmap (A - E) */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-600" />
              Warehouse Zone Spatial Heatmap
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any zone to inspect queue congestion, active pickers, and optimized pick sequence.
            </p>
          </div>
        </div>

        {/* Visual Zone Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {zones.map((zone) => {
            const isSelected = selectedZone?.id === zone.id;

            let heatBg = 'bg-emerald-50 border-emerald-200 hover:border-emerald-300';
            let heatText = 'text-emerald-900';
            let pulseDot = 'bg-emerald-500';

            if (zone.congestion === 'CRITICAL') {
              heatBg = 'bg-rose-50 border-rose-300 hover:border-rose-400';
              heatText = 'text-rose-950';
              pulseDot = 'bg-rose-500 animate-ping';
            } else if (zone.congestion === 'MEDIUM' || zone.congestion === 'HIGH') {
              heatBg = 'bg-amber-50 border-amber-200 hover:border-amber-300';
              heatText = 'text-amber-950';
              pulseDot = 'bg-amber-500';
            }

            return (
              <div
                key={zone.id}
                onClick={() => setSelectedZone(zone)}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${heatBg} ${
                  isSelected ? 'ring-2 ring-indigo-600 shadow-md' : 'shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-black text-base text-slate-900">{zone.id}</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${pulseDot}`} />
                    <span className="text-[10px] font-bold uppercase">{zone.congestion}</span>
                  </div>
                </div>

                <div className="text-xs font-semibold text-slate-800 truncate mb-3">
                  {zone.name}
                </div>

                <div className="space-y-1 text-xs font-mono text-slate-600 pt-2 border-t border-slate-200/60">
                  <div className="flex justify-between">
                    <span>Pending Picks:</span>
                    <strong className="text-slate-900">{zone.pendingPicks}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Pickers:</span>
                    <strong className="text-slate-900">{zone.activePickers}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Pick Time:</span>
                    <strong className="text-slate-900">{zone.avgPickMinutes}m</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Zone Detail & Smart Sequence Optimizer */}
      {selectedZone && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Smart Picking Path Optimizer */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Footprints className="w-4 h-4 text-indigo-600" />
                  Optimized Pick Sequence · {selectedZone.id}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Bins clustered by proximity while protecting critical SLA order lines first.
                </p>
              </div>

              <div className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg border border-emerald-200 text-xs font-bold font-mono flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" />
                Walking Distance Reduction: {estimatedWalkingReductionPct}%
              </div>
            </div>

            {sequence.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No active pick tasks queued in {selectedZone.id}.
              </div>
            ) : (
              <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-center">Stop</th>
                      <th className="p-2.5">Bin Location</th>
                      <th className="p-2.5">SKU / Item</th>
                      <th className="p-2.5">Order</th>
                      <th className="p-2.5 text-center">Qty</th>
                      <th className="p-2.5 text-center">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {sequence.map((step, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/60">
                        <td className="p-2.5 text-center font-bold text-indigo-600">#{idx + 1}</td>
                        <td className="p-2.5 font-bold text-slate-900">
                          <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                            {step.bin}
                          </span>
                        </td>
                        <td className="p-2.5 text-slate-700 font-sans font-medium">{step.sku}</td>
                        <td className="p-2.5">
                          <button
                            onClick={() => setSelectedOrderId(step.orderId)}
                            className="text-indigo-600 hover:underline font-semibold"
                          >
                            {step.orderId}
                          </button>
                        </td>
                        <td className="p-2.5 text-center font-bold text-slate-800">{step.qty}</td>
                        <td className="p-2.5 text-center">
                          <StatusBadge status={step.priority} size="sm" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right 1 Col: Assigned Pickers in Zone */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              Active Pickers in {selectedZone.id} ({zonePickers.length})
            </h3>

            <div className="space-y-2.5 text-xs">
              {zonePickers.length === 0 ? (
                <div className="p-4 text-center text-slate-400 text-xs">
                  No pickers currently stationed in {selectedZone.id}.
                </div>
              ) : (
                zonePickers.map(picker => (
                  <div key={picker.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900">{picker.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {picker.id} · {picker.picksPerHour} picks/hr · {picker.accuracyRate}% acc
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                      {picker.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
