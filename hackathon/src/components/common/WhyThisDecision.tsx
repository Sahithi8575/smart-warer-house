import React from 'react';
import { CheckCircle2, TrendingDown, TrendingUp } from 'lucide-react';

interface WhyThisDecisionProps {
  reasons: string[];
  expectedImpact?: {
    slaRiskChange?: string;
    metricLabel?: string;
    metricChange?: string;
    affectedCount?: number;
  };
  className?: string;
}

export const WhyThisDecision: React.FC<WhyThisDecisionProps> = ({
  reasons,
  expectedImpact,
  className = ''
}) => {
  return (
    <div id="why-this-decision-block" className={`bg-slate-50/80 rounded-lg p-3.5 border border-slate-200/80 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
          Why This Decision?
        </h4>
        <span className="text-[10px] text-slate-400 font-mono">Deterministic Rules Engine</span>
      </div>

      <ul className="space-y-1.5 mb-3 text-xs text-slate-700">
        {reasons.map((reason, index) => (
          <li key={index} className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span className="leading-snug">{reason}</span>
          </li>
        ))}
      </ul>

      {expectedImpact && (
        <div className="pt-2.5 border-t border-slate-200 grid grid-cols-3 gap-2 text-center bg-white/70 rounded p-2">
          {expectedImpact.slaRiskChange && (
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-medium">SLA Risk</div>
              <div className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-0.5">
                <TrendingDown className="w-3 h-3" />
                {expectedImpact.slaRiskChange}
              </div>
            </div>
          )}
          {expectedImpact.metricLabel && (
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-medium truncate">{expectedImpact.metricLabel}</div>
              <div className="text-xs font-bold text-indigo-600 flex items-center justify-center gap-0.5">
                <TrendingUp className="w-3 h-3" />
                {expectedImpact.metricChange}
              </div>
            </div>
          )}
          {expectedImpact.affectedCount !== undefined && (
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-medium">Affected Orders</div>
              <div className="text-xs font-bold text-slate-800 font-mono">
                {expectedImpact.affectedCount}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
