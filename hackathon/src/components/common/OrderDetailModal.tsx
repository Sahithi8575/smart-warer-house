import React from 'react';
import { 
  X, 
  Clock, 
  User, 
  MapPin, 
  Truck, 
  AlertTriangle, 
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useWarehouse } from '../../store/WarehouseContext';
import { StatusBadge } from './StatusBadge';
import { ActionPriorityBadge } from './ActionPriorityBadge';
import { OrderStage } from '../../types';

export const OrderDetailModal: React.FC = () => {
  const { orders, selectedOrderId, setSelectedOrderId, advanceOrderStage } = useWarehouse();

  if (!selectedOrderId) return null;

  const order = orders.find(o => o.id === selectedOrderId);
  if (!order) return null;

  const stages: { key: OrderStage; label: string; ts?: string }[] = [
    { key: 'CREATED', label: 'Created', ts: order.stageTimestamps.created },
    { key: 'ALLOCATED', label: 'Allocated', ts: order.stageTimestamps.allocated },
    { key: 'PICKING', label: 'Picking', ts: order.stageTimestamps.pickingStarted },
    { key: 'PACKING', label: 'Packing', ts: order.stageTimestamps.packingStarted },
    { key: 'QUALITY_CHECK', label: 'Quality Check', ts: order.stageTimestamps.qualityPassed },
    { key: 'DISPATCH', label: 'Dispatch', ts: order.stageTimestamps.dispatched },
    { key: 'COMPLETED', label: 'Completed' }
  ];

  const currentStageIndex = stages.findIndex(s => s.key === order.stage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-start justify-between bg-slate-50/70">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl font-bold font-mono text-slate-900">{order.id}</span>
              <StatusBadge status={order.priority} size="sm" />
              {order.isVip && (
                <span className="text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold border border-amber-200">
                  VIP CLIENT
                </span>
              )}
            </div>
            <div className="text-xs text-slate-600 flex items-center gap-2">
              <span>{order.customer}</span>
              <span>•</span>
              <span>Total: <strong className="text-slate-800 font-mono">${order.value.toLocaleString()}</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ActionPriorityBadge score={order.priorityScore} />
            <button
              onClick={() => setSelectedOrderId(null)}
              className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200/50 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* SLA & Staging Status */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-400">SLA Window</div>
              <div className="text-sm font-bold font-mono text-slate-900 flex items-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-indigo-600" />
                {order.slaMinutesRemaining > 0 ? `${order.slaMinutesRemaining} mins left` : 'Completed'}
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-400">Delay Risk</div>
              <div className="text-sm font-bold mt-0.5">
                <StatusBadge status={order.delayRisk} size="sm" />
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-400">Zone / Carrier</div>
              <div className="text-xs font-semibold text-slate-800 truncate mt-1">
                {order.zone} · {order.carrier}
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-400">Current Stage</div>
              <div className="text-xs font-bold text-indigo-600 mt-1">
                {order.stage.replace(/_/g, ' ')}
              </div>
            </div>
          </div>

          {/* Operational Notes */}
          {order.notes && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold">Operational Status: </strong>
                {order.notes}
              </div>
            </div>
          )}

          {/* Fulfillment Stage Timeline */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Fulfillment Stage Timeline
            </h4>
            <div className="relative flex items-center justify-between">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-slate-200 w-full z-0" />
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 z-0 transition-all duration-500"
                style={{ width: `${(Math.max(0, currentStageIndex) / (stages.length - 1)) * 100}%` }}
              />

              {stages.map((stage, idx) => {
                const isPassed = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;

                return (
                  <div key={stage.key} className="relative z-10 flex flex-col items-center">
                    <div 
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                        isCurrent
                          ? 'bg-indigo-600 text-white ring-4 ring-indigo-100'
                          : isPassed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border-2 border-slate-300 text-slate-400'
                      }`}
                    >
                      {isPassed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </div>
                    <span className={`text-[10px] mt-1.5 font-medium text-center whitespace-nowrap ${isCurrent ? 'font-bold text-indigo-700' : 'text-slate-600'}`}>
                      {stage.label}
                    </span>
                    {stage.ts && (
                      <span className="text-[9px] font-mono text-slate-400">
                        {stage.ts}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Items Table */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Order Line Items ({order.items.length})
            </h4>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="p-2.5 font-semibold">SKU / Product</th>
                    <th className="p-2.5 font-semibold">Location</th>
                    <th className="p-2.5 font-semibold text-center">Req</th>
                    <th className="p-2.5 font-semibold text-center">Allocated</th>
                    <th className="p-2.5 font-semibold text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {order.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="p-2.5">
                        <div className="font-semibold text-slate-800">{item.productName}</div>
                        <div className="font-mono text-[11px] text-slate-400">{item.sku}</div>
                      </td>
                      <td className="p-2.5 font-mono text-slate-600">
                        <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                          {item.location}
                        </span>
                      </td>
                      <td className="p-2.5 text-center font-mono font-bold text-slate-800">{item.quantity}</td>
                      <td className="p-2.5 text-center font-mono font-bold">
                        <span className={item.allocated < item.quantity ? 'text-rose-600 font-extrabold' : 'text-emerald-700'}>
                          {item.allocated}
                        </span>
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-700">${item.unitPrice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <button
            onClick={() => setSelectedOrderId(null)}
            className="text-xs px-3.5 py-2 border border-slate-200 bg-white rounded-lg text-slate-700 hover:bg-slate-100 font-medium cursor-pointer"
          >
            Close
          </button>

          {order.stage !== 'COMPLETED' && (
            <button
              onClick={() => {
                advanceOrderStage(order.id);
              }}
              className="text-xs px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              Advance to Next Stage
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
