import React from 'react';

interface StatusBadgeProps {
  status: string;
  variant?: 'solid' | 'soft' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  variant = 'soft',
  size = 'md',
  className = ''
}) => {
  const normalized = status.toUpperCase().replace(/\s+/g, '_');

  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';

  if (['CRITICAL', 'OUT_OF_STOCK', 'DAMAGED', 'OVERLOADED', 'ESCALATED'].includes(normalized)) {
    colorClasses = variant === 'solid'
      ? 'bg-[#DC2626] text-white border-transparent'
      : 'bg-[#FEF2F2] text-[#DC2626] border-[#FCA5A5]/40';
  } else if (['HIGH', 'LOW_STOCK', 'ACTION_REQUIRED', 'CONGESTED', 'AT_RISK', 'WATCH'].includes(normalized)) {
    colorClasses = variant === 'solid'
      ? 'bg-[#D97706] text-white border-transparent'
      : 'bg-[#FFFBEB] text-[#D97706] border-[#FCD34D]/40';
  } else if (['HEALTHY', 'COMPLETED', 'RESOLVED', 'OPTIMAL', 'OPERATIONAL', 'ACCEPTED', 'PASSED'].includes(normalized)) {
    colorClasses = variant === 'solid'
      ? 'bg-[#059669] text-white border-transparent'
      : 'bg-[#ECFDF5] text-[#059669] border-[#6EE7B7]/40';
  } else if (['MEDIUM', 'ANALYZING', 'PICKING', 'PACKING', 'QUALITY_CHECK', 'DISPATCH', 'REPLENISHING'].includes(normalized)) {
    colorClasses = variant === 'solid'
      ? 'bg-[#2563EB] text-white border-transparent'
      : 'bg-[#EFF6FF] text-[#2563EB] border-[#93C5FD]/40';
  } else if (['LOW', 'CREATED', 'PRIORITIZED', 'INVENTORY_CHECKED', 'ALLOCATED', 'OPEN', 'IDLE'].includes(normalized)) {
    colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';
  }

  const sizeClasses = size === 'sm'
    ? 'text-[11px] px-2 py-0.5 font-medium'
    : size === 'lg'
    ? 'text-sm px-3.5 py-1 font-semibold'
    : 'text-xs px-2.5 py-0.5 font-semibold';

  return (
    <span
      id={`badge-${normalized.toLowerCase()}`}
      className={`inline-flex items-center gap-1.5 rounded-full border whitespace-nowrap tracking-wide uppercase ${colorClasses} ${sizeClasses} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status.replace(/_/g, ' ')}
    </span>
  );
};
