import React from 'react';
import { AlertCircle, CheckCircle, Flame, ArrowRight, Activity } from 'lucide-react';
import { useWarehouse } from '../../store/WarehouseContext';

export const WarehouseStatusStrip: React.FC = () => {
  const { metrics, exceptions, setActiveTab, orders } = useWarehouse();
  const { status, ordersAtRisk, openExceptionsCount, currentBottleneck } = metrics;

  const criticalExceptions = exceptions.filter(e => e.status !== 'RESOLVED' && e.severity === 'CRITICAL').length;
  const stockoutRisks = 3; // products near zero buffer

  let statusConfig = {
    bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    badgeBg: 'bg-emerald-600 text-white',
    title: 'OPERATIONAL',
    desc: 'All fulfillment stages operating within nominal SLA benchmarks.',
    icon: CheckCircle,
    pulseColor: 'bg-emerald-500'
  };

  if (status === 'CRITICAL') {
    statusConfig = {
      bg: 'bg-rose-50/90 border-rose-200 text-rose-950',
      badgeBg: 'bg-rose-600 text-white',
      title: 'CRITICAL ATTENTION REQUIRED',
      desc: `${ordersAtRisk} orders at risk · ${criticalExceptions} critical exceptions · Active bottleneck in ${currentBottleneck.stageName}`,
      icon: Flame,
      pulseColor: 'bg-rose-500'
    };
  } else if (status === 'AT_RISK') {
    statusConfig = {
      bg: 'bg-amber-50/90 border-amber-200 text-amber-950',
      badgeBg: 'bg-amber-600 text-white',
      title: 'WAREHOUSE AT RISK',
      desc: `${ordersAtRisk} orders at risk · ${openExceptionsCount} open exceptions · Queue pressure detected`,
      icon: AlertCircle,
      pulseColor: 'bg-amber-500'
    };
  }

  const IconComponent = statusConfig.icon;

  return (
    <div
      id="warehouse-status-strip"
      className={`rounded-xl border p-4 transition-all duration-300 ${statusConfig.bg} shadow-sm`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="relative shrink-0 mt-0.5 sm:mt-0">
            <span className={`flex h-3.5 w-3.5 relative`}>
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${statusConfig.pulseColor}`} />
              <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${statusConfig.pulseColor}`} />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${statusConfig.badgeBg}`}>
                {statusConfig.title}
              </span>
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-slate-500" />
                Live Control Room Feed
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              <strong className="text-slate-800 font-medium">{ordersAtRisk}</strong> orders at risk &nbsp;•&nbsp;
              <strong className="text-slate-800 font-medium">{stockoutRisks}</strong> stockout risks &nbsp;•&nbsp;
              <strong className="text-slate-800 font-medium">{criticalExceptions}</strong> critical exceptions &nbsp;•&nbsp;
              Current bottleneck: <span className="font-semibold text-indigo-700">{currentBottleneck.stageName}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="strip-view-decisions-btn"
            onClick={() => setActiveTab('decisions')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3.5 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
          >
            Review Decisions
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
