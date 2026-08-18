import React from 'react';

interface ActionPriorityBadgeProps {
  score: number;
  showBreakdown?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const ActionPriorityBadge: React.FC<ActionPriorityBadgeProps> = ({
  score,
  size = 'md'
}) => {
  let color = 'text-slate-700 bg-slate-100 border-slate-200';
  let barColor = 'bg-slate-500';

  if (score >= 88) {
    color = 'text-[#DC2626] bg-[#FEF2F2] border-[#FCA5A5]/60';
    barColor = 'bg-[#DC2626]';
  } else if (score >= 70) {
    color = 'text-[#D97706] bg-[#FFFBEB] border-[#FCD34D]/60';
    barColor = 'bg-[#D97706]';
  } else if (score >= 50) {
    color = 'text-[#2563EB] bg-[#EFF6FF] border-[#93C5FD]/60';
    barColor = 'bg-[#2563EB]';
  }

  if (size === 'sm') {
    return (
      <div id={`priority-score-${score}`} className="inline-flex items-center gap-1.5 font-mono">
        <span className={`text-xs font-bold px-1.5 py-0.5 rounded border ${color}`}>
          {score}
        </span>
      </div>
    );
  }

  return (
    <div id={`priority-score-box-${score}`} className="flex items-center gap-2">
      <div className={`px-2.5 py-1 rounded-md border font-mono font-bold text-sm ${color}`}>
        {score} <span className="text-[10px] uppercase font-sans tracking-wider opacity-75 font-normal">Score</span>
      </div>
      <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-500 ${barColor}`} 
          style={{ width: `${Math.min(100, Math.max(5, score))}%` }}
        />
      </div>
    </div>
  );
};
