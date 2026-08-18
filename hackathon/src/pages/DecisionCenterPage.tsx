import React, { useState } from 'react';
import { 
  Sparkles, 
  Filter, 
  CheckCircle2, 
  SlidersHorizontal, 
  ArrowRight,
  TrendingDown,
  Layers,
  AlertCircle
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { DecisionCard } from '../components/common/DecisionCard';
import { DecisionItem } from '../types';

export const DecisionCenterPage: React.FC = () => {
  const { decisions, setActiveTab } = useWarehouse();
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'INVENTORY' | 'PICKING' | 'PACKING' | 'QUALITY' | 'DISPATCH'>('ALL');
  const [activeSimulationDecision, setActiveSimulationDecision] = useState<DecisionItem | null>(null);

  const pendingDecisions = decisions.filter(d => d.status === 'PENDING');
  const criticalCount = pendingDecisions.filter(d => d.severity === 'CRITICAL').length;
  const highCount = pendingDecisions.filter(d => d.severity === 'HIGH').length;
  const mediumCount = pendingDecisions.filter(d => d.severity === 'MEDIUM').length;

  const filteredDecisions = decisions.filter(d => {
    if (selectedFilter === 'ALL') return true;
    if (['CRITICAL', 'HIGH', 'MEDIUM'].includes(selectedFilter)) {
      return d.severity === selectedFilter;
    }
    return d.category === selectedFilter;
  }).sort((a, b) => {
    // Pending first, then by priorityScore descending
    if (a.status === 'PENDING' && b.status !== 'PENDING') return -1;
    if (a.status !== 'PENDING' && b.status === 'PENDING') return 1;
    return b.priorityScore - a.priorityScore;
  });

  const handleSimulate = (decision: DecisionItem) => {
    setActiveSimulationDecision(decision);
  };

  return (
    <div id="decision-center-page" className="space-y-6">
      {/* Header & Tagline */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <Sparkles className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Decision Center
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Operational problems ranked strictly by business impact and deterministic rules.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('simulator')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
            Open Simulator Sandbox
          </button>
        </div>
      </div>

      {/* Top Priority Queue Summary Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Active Decisions
          </div>
          <div className="text-2xl font-black font-mono text-slate-900 mt-0.5">
            {pendingDecisions.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Ranked by Action Priority
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-rose-500">
            Critical Priority
          </div>
          <div className="text-2xl font-black font-mono text-rose-600 mt-0.5">
            {criticalCount}
          </div>
          <div className="text-[11px] text-rose-600/80 font-medium mt-0.5">
            Require immediate sign-off
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-500">
            High Priority
          </div>
          <div className="text-2xl font-black font-mono text-amber-600 mt-0.5">
            {highCount}
          </div>
          <div className="text-[11px] text-amber-600/80 font-medium mt-0.5">
            SLA buffer &lt; 90m
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
            Medium Priority
          </div>
          <div className="text-2xl font-black font-mono text-blue-600 mt-0.5">
            {mediumCount}
          </div>
          <div className="text-[11px] text-blue-600/80 font-medium mt-0.5">
            Nominal queue balancing
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs border-b border-slate-200">
        <span className="text-slate-400 font-semibold uppercase text-[10px] mr-2 flex items-center gap-1">
          <Filter className="w-3 h-3" /> Filter:
        </span>
        {[
          { key: 'ALL', label: `All Decisions (${decisions.length})` },
          { key: 'CRITICAL', label: `Critical (${criticalCount})` },
          { key: 'HIGH', label: `High (${highCount})` },
          { key: 'INVENTORY', label: 'Inventory' },
          { key: 'PICKING', label: 'Picking' },
          { key: 'PACKING', label: 'Packing' },
          { key: 'QUALITY', label: 'Quality' },
          { key: 'DISPATCH', label: 'Dispatch' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setSelectedFilter(tab.key as any)}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
              selectedFilter === tab.key
                ? 'bg-slate-900 text-white font-semibold'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Decision Cards List */}
      <div className="space-y-4">
        {filteredDecisions.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">No Decisions in this Category</h3>
            <p className="text-xs text-slate-500 mt-1">
              Select another filter or reset the demo to see pending recommendations.
            </p>
          </div>
        ) : (
          filteredDecisions.map(decision => (
            <DecisionCard 
              key={decision.id} 
              decision={decision} 
              onSimulate={handleSimulate}
            />
          ))
        )}
      </div>

      {/* Simulation Modal Drawer */}
      {activeSimulationDecision && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Simulate Outcome: {activeSimulationDecision.id}
                </h3>
              </div>
              <button
                onClick={() => setActiveSimulationDecision(null)}
                className="text-xs font-semibold text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="font-bold text-slate-800">{activeSimulationDecision.title}</div>
              <div className="text-slate-600">{activeSimulationDecision.problem}</div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Projected Impact If Executed Now:
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-center">
                  <div className="text-[10px] text-emerald-800 uppercase font-bold">SLA Risk Reduction</div>
                  <div className="text-base font-black text-emerald-700 font-mono mt-1">
                    {activeSimulationDecision.expectedImpact.slaRiskChange}
                  </div>
                </div>
                <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-lg text-center">
                  <div className="text-[10px] text-indigo-800 uppercase font-bold">
                    {activeSimulationDecision.expectedImpact.metricLabel}
                  </div>
                  <div className="text-base font-black text-indigo-700 font-mono mt-1">
                    {activeSimulationDecision.expectedImpact.metricChange}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                onClick={() => setActiveSimulationDecision(null)}
                className="text-xs px-3.5 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
              >
                Close Simulation
              </button>
              <button
                onClick={() => {
                  setActiveSimulationDecision(null);
                  setActiveTab('simulator');
                }}
                className="text-xs px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold inline-flex items-center gap-1.5"
              >
                Open Full Sandbox <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
