import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Filter, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  User, 
  ShieldAlert,
  Layers
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { ExceptionItem } from '../types';

export const ExceptionsPage: React.FC = () => {
  const { exceptions, resolveException, acceptDecision, decisions, setSelectedOrderId } = useWarehouse();
  const [filterSeverity, setFilterSeverity] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selectedException, setSelectedException] = useState<ExceptionItem | null>(exceptions[0] || null);

  const workflowSteps = [
    { key: 'DETECT', label: '1. Detect' },
    { key: 'ANALYZE', label: '2. Analyze' },
    { key: 'RECOMMEND', label: '3. Recommend' },
    { key: 'APPROVE', label: '4. Approve' },
    { key: 'RESOLVE', label: '5. Resolve' },
    { key: 'AUDIT', label: '6. Audit' },
  ];

  const filteredExceptions = exceptions.filter(e => {
    const matchesSev = filterSeverity === 'ALL' || e.severity === filterSeverity;
    const matchesStat = filterStatus === 'ALL' || e.status === filterStatus;
    return matchesSev && matchesStat;
  });

  const getStepIndex = (status: string) => {
    if (status === 'OPEN') return 1;
    if (status === 'ANALYZING') return 2;
    if (status === 'ACTION_REQUIRED') return 3;
    if (status === 'RESOLVED') return 5;
    return 3;
  };

  return (
    <div id="exceptions-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <AlertTriangle className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Exception Control Tower
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enterprise incident command: automated non-conformance triage and resolution tracking.
          </p>
        </div>
      </div>

      {/* Visual Exception Workflow Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          SmartWarehouse Autonomous Exception Resolution Cycle
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
          {workflowSteps.map((step, idx) => (
            <div
              key={step.key}
              className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-center font-bold text-slate-700 flex flex-col items-center justify-center relative"
            >
              <span className="text-[10px] text-indigo-600 font-mono">Stage 0{idx + 1}</span>
              <span className="text-xs text-slate-900">{step.label.split('. ')[1]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Split Matrix: Exception List & Deep Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 1 Col: Exception Queue List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden flex flex-col">
          <div className="p-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">
              Active Incident Queue ({filteredExceptions.length})
            </span>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="text-[11px] p-1 border border-slate-300 rounded bg-white"
            >
              <option value="ALL">All Severities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
            </select>
          </div>

          <div className="divide-y divide-slate-100 overflow-y-auto max-h-[600px] text-xs">
            {filteredExceptions.map(exc => {
              const isSelected = selectedException?.id === exc.id;
              return (
                <div
                  key={exc.id}
                  onClick={() => setSelectedException(exc)}
                  className={`p-3.5 cursor-pointer transition-colors ${
                    isSelected ? 'bg-indigo-50/70 border-l-4 border-indigo-600' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <StatusBadge status={exc.severity} size="sm" />
                      <span className="font-mono font-bold text-slate-900">{exc.id}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">{exc.createdAt}</span>
                  </div>
                  <div className="font-semibold text-slate-800 line-clamp-1 mb-1">{exc.title}</div>
                  <div className="text-[11px] text-slate-500 flex items-center justify-between">
                    <span>{exc.type.replace(/_/g, ' ')}</span>
                    <span className={`font-semibold ${exc.status === 'RESOLVED' ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {exc.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Cols: Deep Exception Inspector & Workflow */}
        <div className="lg:col-span-2 space-y-4">
          {selectedException ? (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-lg font-bold text-slate-900">{selectedException.id}</span>
                    <StatusBadge status={selectedException.severity} size="sm" />
                    <StatusBadge status={selectedException.status} size="sm" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">{selectedException.title}</h2>
                </div>

                <div className="text-right text-xs text-slate-400 font-mono">
                  Logged: {selectedException.createdAt}
                </div>
              </div>

              {/* Progress Flow for this Exception */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Incident Resolution Progress
                </div>
                <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                  {workflowSteps.map((s, idx) => {
                    const activeIdx = getStepIndex(selectedException.status);
                    const isDone = idx <= activeIdx;
                    return (
                      <div key={s.key} className="flex items-center gap-1.5">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isDone ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {idx + 1}
                        </span>
                        <span className={`hidden sm:inline ${isDone ? 'font-bold text-slate-900' : 'text-slate-400'}`}>
                          {s.label.split('. ')[1]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Core Pillars: What Happened? Impact? Recommendation? Why? */}
              <div className="space-y-3 text-xs">
                {/* 1. What Happened */}
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    1. WHAT HAPPENED?
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">
                    {selectedException.whatHappened}
                  </p>
                </div>

                {/* 2. Impact */}
                <div className="p-3.5 bg-rose-50/70 rounded-lg border border-rose-200 text-rose-950">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-1">
                    2. OPERATIONAL IMPACT
                  </div>
                  <p className="leading-relaxed font-medium">
                    {selectedException.impact}
                  </p>
                </div>

                {/* 3. Recommendation */}
                <div className="p-3.5 bg-indigo-50/70 rounded-lg border border-indigo-200 text-indigo-950">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 mb-1">
                    3. RECOMMENDED ACTION
                  </div>
                  <p className="leading-relaxed font-semibold">
                    {selectedException.recommendation}
                  </p>
                </div>

                {/* 4. Why this decision */}
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    4. DETERMINISTIC REASONING
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {selectedException.whyReason}
                  </p>
                </div>

                {/* Resolution result if resolved */}
                {selectedException.status === 'RESOLVED' && selectedException.resolution && (
                  <div className="p-3.5 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-950">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                      5. RESOLUTION APPLIED
                    </div>
                    <p className="font-semibold">{selectedException.resolution}</p>
                    <div className="text-[10px] text-emerald-700 mt-1 font-mono">
                      Resolved by {selectedException.resolvedBy} at {selectedException.resolvedAt}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              {selectedException.status !== 'RESOLVED' && (
                <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                  <button
                    onClick={() => resolveException(selectedException.id, 'Exception verified and resolved by supervisor.')}
                    className="text-xs px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold shadow-sm cursor-pointer"
                  >
                    Mark Exception Resolved
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400 text-xs">
              Select an incident from the queue to inspect details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
