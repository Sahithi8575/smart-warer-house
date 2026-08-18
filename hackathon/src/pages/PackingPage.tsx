import React from 'react';
import { 
  CheckSquare, 
  Users, 
  ArrowRight, 
  AlertTriangle, 
  Check, 
  TrendingDown, 
  Clock,
  Layers
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { StatusBadge } from '../components/common/StatusBadge';

export const PackingPage: React.FC = () => {
  const { packingStations, redirectPackingOrders, acceptDecision, decisions } = useWarehouse();

  const p03 = packingStations.find(p => p.id === 'P-03') || packingStations[2];
  const p01 = packingStations.find(p => p.id === 'P-01') || packingStations[0];

  const packingDecision = decisions.find(d => d.id === 'DEC-03' && d.status === 'PENDING');

  return (
    <div id="packing-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <CheckSquare className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Packing Operations
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Packing station load monitoring, queue balancing, and throughput optimization.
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
            Station Queue Balancing
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
          <div className="lg:col-span-2 space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-sm">
                Redirect 5 orders from {p03.id} to {p01.id}
              </span>
              <StatusBadge status={p03.status} size="sm" />
            </div>

            <p className="text-slate-600 leading-relaxed">
              <strong>{p03.name}</strong> is operating at <strong>{p03.capacityPct}% capacity</strong> with <strong>{p03.queuedOrders} orders queued</strong> (average packing time: {p03.avgProcessingMinutes}m). Meanwhile, <strong>{p01.name}</strong> is running at only <strong>{p01.capacityPct}% capacity</strong> ({p01.queuedOrders} queued).
            </p>

            <div className="flex items-center gap-4 text-xs font-semibold text-indigo-700 bg-indigo-50/70 p-2 rounded-lg border border-indigo-100">
              <span>Queue Delay Reduction: -38 min</span>
              <span>•</span>
              <span>Normalized Station Load: ~75%</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0">
            {packingDecision ? (
              <button
                onClick={() => acceptDecision('DEC-03')}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Apply Recommendation
              </button>
            ) : (
              <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-center">
                ✓ Packing Stations Balanced (All Stations &lt; 85%)
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Packing Stations Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {packingStations.map(station => {
          const isOverloaded = station.status === 'OVERLOADED';
          return (
            <div
              key={station.id}
              className={`bg-white rounded-xl border p-5 shadow-xs space-y-3 transition-all ${
                isOverloaded ? 'border-rose-300 ring-1 ring-rose-200' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-base text-slate-900">{station.id}</span>
                <StatusBadge status={station.status} size="sm" />
              </div>

              <div className="text-xs font-semibold text-slate-700 truncate">
                {station.name}
              </div>

              <div className="space-y-2 text-xs font-mono text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>Assigned Packer:</span>
                  <strong className="text-slate-900 font-sans">{station.packerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Queued Orders:</span>
                  <strong className={isOverloaded ? 'text-rose-600 font-bold' : 'text-slate-900'}>
                    {station.queuedOrders} orders
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Avg Pack Time:</span>
                  <strong className="text-slate-900">{station.avgProcessingMinutes}m</strong>
                </div>
                <div className="flex justify-between">
                  <span>Capacity Utilization:</span>
                  <strong className={isOverloaded ? 'text-rose-600 font-bold' : 'text-emerald-700'}>
                    {station.capacityPct}%
                  </strong>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    station.capacityPct > 100 ? 'bg-rose-500' :
                    station.capacityPct > 75 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, station.capacityPct)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
