import React from 'react';
import { 
  Package, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown, 
  Workflow, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Activity, 
  Boxes, 
  CheckSquare, 
  ShieldCheck, 
  Truck,
  Zap
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { WarehouseStatusStrip } from '../components/common/WarehouseStatusStrip';
import { DecisionCard } from '../components/common/DecisionCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { ActionPriorityBadge } from '../components/common/ActionPriorityBadge';

export const CommandCenterPage: React.FC = () => {
  const { 
    currentRole, 
    orders, 
    zones, 
    packingStations, 
    exceptions, 
    decisions, 
    auditEvents, 
    metrics, 
    setActiveTab, 
    setSelectedOrderId,
    acceptDecision
  } = useWarehouse();

  // Top 5 actions sorted by Action Priority Score
  const activeDecisions = decisions
    .filter(d => d.status === 'PENDING')
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const topActions = activeDecisions.slice(0, 5);

  const criticalExceptions = exceptions.filter(e => e.status !== 'RESOLVED' && e.severity === 'CRITICAL');

  return (
    <div id="command-center-page" className="space-y-6">
      {/* Top Header & Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Good morning, {currentRole}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Central Distribution Center · Autonomous Decision Support & Operations Monitor
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('decisions')}
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Decision Center ({activeDecisions.length})
          </button>
        </div>
      </div>

      {/* Warehouse Status Strip */}
      <WarehouseStatusStrip />

      {/* Enterprise KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Orders Today */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Orders Today</div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-1">
            {metrics.ordersToday}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
            <TrendingUp className="w-3 h-3" /> +12% vs yesterday
          </div>
        </div>

        {/* Orders At Risk */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Orders At Risk</div>
          <div className="text-2xl font-black font-mono mt-1 text-rose-600">
            {metrics.ordersAtRisk}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            Critical SLA: {orders.filter(o => o.priority === 'CRITICAL' && o.stage !== 'COMPLETED').length}
          </div>
        </div>

        {/* SLA Success */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">SLA Success Rate</div>
          <div className="text-2xl font-black font-mono mt-1 text-slate-900">
            {metrics.slaSuccessPct}%
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
            Target: 98.0%
          </div>
        </div>

        {/* Inventory Accuracy */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Inventory Accuracy</div>
          <div className="text-2xl font-black font-mono mt-1 text-slate-900">
            {metrics.inventoryAccuracyPct}%
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            Reconciled daily
          </div>
        </div>

        {/* Open Exceptions */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Open Exceptions</div>
          <div className="text-2xl font-black font-mono mt-1 text-amber-600">
            {metrics.openExceptionsCount}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            {criticalExceptions.length} critical priority
          </div>
        </div>

        {/* Current Bottleneck */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Bottleneck</div>
          <div className="text-base font-bold text-indigo-700 truncate mt-1.5">
            {metrics.currentBottleneck.stageName}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-1">
            {metrics.currentBottleneck.multiplier}× baseline
          </div>
        </div>
      </div>

      {/* Main Grid: What should I do next? & System Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: TOP ACTIONS ("WHAT SHOULD I DO NEXT?") */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">WHAT SHOULD I DO NEXT?</h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Ranked by Action Priority Score (0–100)
            </span>
          </div>

          {topActions.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
              <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <h3 className="text-sm font-bold text-slate-900">No Pending Critical Decisions</h3>
              <p className="text-xs text-slate-500 mt-1">
                All high-priority operational exceptions have been resolved.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {topActions.map(decision => (
                <DecisionCard key={decision.id} decision={decision} />
              ))}
            </div>
          )}
        </div>

        {/* Right 1 Col: System Intelligence & Fast Stats */}
        <div className="space-y-6">
          {/* SYSTEM INTELLIGENCE PANEL */}
          <div className="bg-[#0F172A] text-slate-200 rounded-2xl p-5 border border-slate-800 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  SYSTEM INTELLIGENCE
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                Live Analysis
              </span>
            </div>

            <p className="text-xs text-slate-300 font-medium mb-4 leading-relaxed">
              I detected <strong className="text-white">{activeDecisions.length} operational risks</strong> that may affect today's SLA benchmarks.
            </p>

            <div className="space-y-3">
              {/* Risk 01 */}
              <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
                <div className="flex items-center justify-between text-[11px] font-semibold text-rose-400 mb-1">
                  <span>Risk 01 · Critical Shortage</span>
                  <span className="font-mono text-xs">Score 96</span>
                </div>
                <div className="text-xs font-bold text-white mb-0.5">ORD-1048 Inventory Shortage</div>
                <p className="text-[11px] text-slate-400 leading-snug mb-2">
                  Recommended: Protect 7 available units and flag 3 backorder.
                </p>
                <button
                  onClick={() => acceptDecision('DEC-01')}
                  className="w-full py-1 text-[11px] font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors"
                >
                  Quick Accept
                </button>
              </div>

              {/* Risk 02 */}
              <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
                <div className="flex items-center justify-between text-[11px] font-semibold text-amber-400 mb-1">
                  <span>Risk 02 · Picking Bottleneck</span>
                  <span className="font-mono text-xs">Score 89</span>
                </div>
                <div className="text-xs font-bold text-white mb-0.5">Zone B Queue Congestion (94%)</div>
                <p className="text-[11px] text-slate-400 leading-snug mb-2">
                  Recommended: Reassign 1 picker from Zone D to Zone B.
                </p>
                <button
                  onClick={() => acceptDecision('DEC-02')}
                  className="w-full py-1 text-[11px] font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors"
                >
                  Quick Accept
                </button>
              </div>

              {/* Risk 03 */}
              <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
                <div className="flex items-center justify-between text-[11px] font-semibold text-amber-400 mb-1">
                  <span>Risk 03 · Packing Congestion</span>
                  <span className="font-mono text-xs">Score 82</span>
                </div>
                <div className="text-xs font-bold text-white mb-0.5">Station P-03 Overloaded (128%)</div>
                <p className="text-[11px] text-slate-400 leading-snug mb-2">
                  Recommended: Redirect 5 orders to Station P-01.
                </p>
                <button
                  onClick={() => acceptDecision('DEC-03')}
                  className="w-full py-1 text-[11px] font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors"
                >
                  Quick Accept
                </button>
              </div>
            </div>
          </div>

          {/* Quick Zones & Packing Status */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Zone & Packing Workload
              </h3>
              <button
                onClick={() => setActiveTab('picking')}
                className="text-[11px] text-indigo-600 hover:underline font-semibold"
              >
                View Heatmap
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {zones.map(z => (
                <div key={z.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${z.congestion === 'CRITICAL' ? 'bg-rose-500 animate-pulse' : z.congestion === 'MEDIUM' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <span className="font-bold text-slate-800">{z.id}</span>
                    <span className="text-[11px] text-slate-500 truncate max-w-[110px]">{z.name}</span>
                  </div>
                  <div className="font-mono text-slate-700 font-semibold">
                    {z.pendingPicks} picks · {z.activePickers} pickers
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Audit Trail */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Decision Audit Stream
              </h3>
              <button
                onClick={() => setActiveTab('history')}
                className="text-[11px] text-indigo-600 hover:underline font-semibold"
              >
                View Log
              </button>
            </div>

            <div className="space-y-2.5 text-xs divide-y divide-slate-100">
              {auditEvents.slice(0, 3).map(ev => (
                <div key={ev.id} className="pt-2 first:pt-0">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                    <span className="font-mono">{ev.timestamp}</span>
                    <span className="font-medium text-slate-600">{ev.actor}</span>
                  </div>
                  <div className="font-semibold text-slate-800">{ev.action}</div>
                  <div className="text-[11px] text-slate-500 leading-snug">{ev.impactResult}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
