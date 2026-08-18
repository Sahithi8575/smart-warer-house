import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Check, 
  AlertTriangle, 
  Clock, 
  ExternalLink, 
  X, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { StatusBadge } from '../components/common/StatusBadge';

export const QualityCheckPage: React.FC = () => {
  const { orders, flagQualityIssue, advanceOrderStage, setSelectedOrderId, decisions, acceptDecision } = useWarehouse();
  const [selectedOrderForFlag, setSelectedOrderForFlag] = useState<string | null>(null);
  const [issueType, setIssueType] = useState('Damaged Item');
  const [issueNotes, setIssueNotes] = useState('Item failed packaging seal integrity bench check.');

  const qcOrders = orders.filter(o => o.stage === 'QUALITY_CHECK');
  const qcDecision = decisions.find(d => d.id === 'DEC-04' && d.status === 'PENDING');

  const handleFlagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderForFlag) return;
    flagQualityIssue(selectedOrderForFlag, issueType, issueNotes);
    setSelectedOrderForFlag(null);
  };

  return (
    <div id="quality-check-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Quality Check Gate
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Visual inspection bench, item verification, seal integrity test, and exception creation.
          </p>
        </div>
      </div>

      {/* WHAT SHOULD I DO NEXT? */}
      {qcDecision && (
        <div className="bg-white rounded-xl border border-indigo-200 p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                WHAT SHOULD I DO NEXT?
              </span>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                CRITICAL QC HOLD
              </span>
            </div>
            <p className="text-slate-700">
              <strong>ORD-1092</strong> holds 2 damaged units of Cryo-Vaccine Sensor Pack V4. System recommends allocating 2 replacement units from Reserve Bin D-04-11 immediately.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => acceptDecision('DEC-04')}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Accept Replacement ({qcDecision.expectedImpact.metricChange})
            </button>
          </div>
        </div>
      )}

      {/* QC Bench Queue Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Active Inspection Bench Queue ({qcOrders.length} orders)
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Inspect items before dispatch clearance
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Items & SKUs</th>
                <th className="p-3 text-center">SLA Clock</th>
                <th className="p-3 text-center">QC Bench Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {qcOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    No orders currently staged at Quality Check bench.
                  </td>
                </tr>
              ) : (
                qcOrders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50/80">
                    <td className="p-3 font-mono font-bold text-slate-900">
                      <button
                        onClick={() => setSelectedOrderId(order.id)}
                        className="text-indigo-600 hover:underline"
                      >
                        {order.id}
                      </button>
                    </td>
                    <td className="p-3">
                      <div className="font-semibold text-slate-800">{order.customer}</div>
                      <div className="text-[11px] text-slate-400">{order.carrier}</div>
                    </td>
                    <td className="p-3 text-slate-700">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="truncate max-w-xs font-medium">
                          {i.quantity}x {i.productName} ({i.sku})
                        </div>
                      ))}
                    </td>
                    <td className="p-3 text-center font-mono font-semibold text-rose-600">
                      {order.slaMinutesRemaining}m remaining
                    </td>
                    <td className="p-3 text-center">
                      <StatusBadge status="QUALITY_CHECK" size="sm" />
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => advanceOrderStage(order.id, 'DISPATCH')}
                        className="text-xs font-semibold px-3 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition-colors cursor-pointer"
                      >
                        Pass & Clear
                      </button>
                      <button
                        onClick={() => setSelectedOrderForFlag(order.id)}
                        className="text-xs font-semibold px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded hover:bg-rose-100 transition-colors cursor-pointer"
                      >
                        Flag Issue
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Flag Issue Modal */}
      {selectedOrderForFlag && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <form onSubmit={handleFlagSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Flag Quality Non-Conformance: {selectedOrderForFlag}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedOrderForFlag(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Issue Category:</label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="Damaged Item">Damaged Item (Packaging / Seal broken)</option>
                  <option value="Missing Item">Missing Item in tote</option>
                  <option value="Wrong Item">Wrong SKU picked</option>
                  <option value="Quantity Mismatch">Quantity Mismatch</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Inspector Notes & Description:</label>
                <textarea
                  value={issueNotes}
                  onChange={(e) => setIssueNotes(e.target.value)}
                  rows={3}
                  className="w-full p-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedOrderForFlag(null)}
                className="text-xs px-3 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-xs px-4 py-1.5 bg-rose-600 text-white rounded font-semibold hover:bg-rose-700"
              >
                Create Quality Exception
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
