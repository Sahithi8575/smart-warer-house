import React, { useState } from 'react';
import { 
  Check, 
  X, 
  ArrowRight, 
  AlertTriangle, 
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  ExternalLink
} from 'lucide-react';
import { DecisionItem } from '../../types';
import { StatusBadge } from './StatusBadge';
import { ActionPriorityBadge } from './ActionPriorityBadge';
import { WhyThisDecision } from './WhyThisDecision';
import { useWarehouse } from '../../store/WarehouseContext';

interface DecisionCardProps {
  decision: DecisionItem;
  onSimulate?: (decision: DecisionItem) => void;
  compact?: boolean;
}

export const DecisionCard: React.FC<DecisionCardProps> = ({
  decision,
  onSimulate,
  compact = false
}) => {
  const { acceptDecision, overrideDecision, setSelectedOrderId, setActiveTab } = useWarehouse();
  const [showOverrideInput, setShowOverrideInput] = useState(false);
  const [overrideText, setOverrideText] = useState('');
  const [expandedBreakdown, setExpandedBreakdown] = useState(false);

  const isResolved = decision.status === 'ACCEPTED' || decision.status === 'OVERRIDDEN';

  const handleAccept = () => {
    acceptDecision(decision.id);
  };

  const handleOverrideSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!overrideText.trim()) return;
    overrideDecision(decision.id, overrideText);
    setShowOverrideInput(false);
  };

  const handleViewRelated = () => {
    if (decision.payload.orderId) {
      setSelectedOrderId(decision.payload.orderId);
      setActiveTab('orders');
    } else if (decision.payload.fromZone || decision.payload.toZone) {
      setActiveTab('picking');
    } else if (decision.payload.fromStation || decision.payload.toStation) {
      setActiveTab('packing');
    } else {
      setActiveTab('inventory');
    }
  };

  return (
    <div
      id={`decision-card-${decision.id}`}
      className={`bg-white rounded-xl border transition-all duration-200 ${
        isResolved 
          ? 'border-slate-200/60 opacity-80 bg-slate-50/50' 
          : decision.severity === 'CRITICAL'
          ? 'border-rose-200 shadow-sm hover:border-rose-300'
          : 'border-slate-200 shadow-sm hover:border-slate-300'
      } p-4 sm:p-5`}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <StatusBadge status={decision.severity} size="sm" />
          <span className="text-[11px] font-mono font-medium text-slate-400">
            {decision.id}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
            {decision.category}
          </span>
          {isResolved && (
            <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
              <Check className="w-3 h-3" /> {decision.status}
            </span>
          )}
        </div>
        <ActionPriorityBadge score={decision.priorityScore} />
      </div>

      {/* Title & Problem */}
      <div className="mb-3">
        <h3 className="text-base font-semibold text-slate-900 mb-1 flex items-center gap-2">
          {decision.title}
          {decision.payload.orderId && (
            <button
              onClick={handleViewRelated}
              className="text-xs font-mono font-normal text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-0.5 ml-1"
            >
              ({decision.payload.orderId}) <ExternalLink className="w-3 h-3" />
            </button>
          )}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          <strong className="text-slate-800 font-medium">Problem: </strong>
          {decision.problem}
        </p>
      </div>

      {/* Impact Statement */}
      <div className="mb-3 bg-amber-50/70 border border-amber-200/60 rounded-md p-2.5 text-xs text-amber-900 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold">Business Impact: </strong>
          {decision.impact}
        </div>
      </div>

      {/* Recommendation Block */}
      <div className="mb-4 bg-indigo-50/50 border border-indigo-100 rounded-lg p-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 mb-1 flex items-center gap-1">
          <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
          Recommended Action
        </div>
        <p className="text-xs font-medium text-slate-900 leading-snug">
          {decision.recommendedAction}
        </p>
      </div>

      {/* Explainable Why Rules */}
      {!compact && (
        <WhyThisDecision
          reasons={decision.ruleFactors}
          expectedImpact={decision.expectedImpact}
          className="mb-4"
        />
      )}

      {/* Score Breakdown Toggle */}
      {decision.scoreBreakdown && decision.scoreBreakdown.length > 0 && !compact && (
        <div className="mb-4">
          <button
            onClick={() => setExpandedBreakdown(!expandedBreakdown)}
            className="text-[11px] font-medium text-slate-500 hover:text-slate-700 flex items-center gap-1"
          >
            {expandedBreakdown ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {expandedBreakdown ? 'Hide Priority Score Weight Calculation' : 'View Priority Score Weight Calculation'}
          </button>

          {expandedBreakdown && (
            <div className="mt-2 p-3 bg-slate-50 rounded border border-slate-200 space-y-2 text-xs">
              {decision.scoreBreakdown.map((factor, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div>
                    <span className="font-medium text-slate-700">{factor.label}</span>
                    <span className="text-[10px] text-slate-400 ml-1.5 font-mono">({factor.description})</span>
                  </div>
                  <div className="font-mono text-slate-800 font-semibold">
                    {factor.score}/{factor.maxScore} pts
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Override Input Form */}
      {showOverrideInput && !isResolved && (
        <form onSubmit={handleOverrideSubmit} className="mb-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Manual Override Reason & Instructions:
          </label>
          <textarea
            value={overrideText}
            onChange={(e) => setOverrideText(e.target.value)}
            placeholder="Specify why you are overriding this recommendation..."
            rows={2}
            className="w-full text-xs p-2 border border-slate-300 rounded bg-white focus:ring-1 focus:ring-indigo-500 focus:outline-none mb-2"
            required
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowOverrideInput(false)}
              className="text-xs px-2.5 py-1 text-slate-600 hover:text-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-xs px-3 py-1 bg-slate-800 text-white rounded font-medium hover:bg-slate-900"
            >
              Submit Override
            </button>
          </div>
        </form>
      )}

      {/* Card Actions */}
      {!isResolved ? (
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              id={`accept-decision-${decision.id}`}
              onClick={handleAccept}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              Accept Recommendation
            </button>
            <button
              id={`override-decision-${decision.id}`}
              onClick={() => setShowOverrideInput(!showOverrideInput)}
              className="inline-flex items-center gap-1 text-xs font-medium px-3 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-slate-400" />
              Override
            </button>
          </div>

          <div className="flex items-center gap-2">
            {onSimulate && (
              <button
                onClick={() => onSimulate(decision)}
                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                title="Simulate this outcome in the sandbox"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Simulate
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Status: <strong className="text-slate-700">{decision.status}</strong></span>
          <button
            onClick={handleViewRelated}
            className="text-indigo-600 hover:underline inline-flex items-center gap-1"
          >
            View impacted workflow <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};
