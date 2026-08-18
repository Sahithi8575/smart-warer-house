import React from 'react';
import { 
  Truck, 
  Clock, 
  ArrowRight, 
  Check, 
  AlertTriangle, 
  CheckCircle2, 
  Zap 
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { StatusBadge } from '../components/common/StatusBadge';

export const DispatchPage: React.FC = () => {
  const { orders, dispatchOrder, decisions, acceptDecision, setSelectedOrderId } = useWarehouse();

  const dispatchQueue = orders.filter(o => o.stage === 'DISPATCH');
  const completedOrders = orders.filter(o => o.stage === 'COMPLETED');

  const dispatchDecision = decisions.find(d => d.id === 'DEC-05' && d.status === 'PENDING');

  return (
    <div id="dispatch-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <Truck className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Dispatch Control & Courier Logistics
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Outbound staging bay management, courier pickup SLAs, and cold-chain priority lanes.
          </p>
        </div>
      </div>

      {/* WHAT SHOULD I DO NEXT? */}
      {dispatchDecision && (
        <div className="bg-white rounded-xl border border-indigo-200 p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                WHAT SHOULD I DO NEXT?
              </span>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                URGENT COURIER CUTOFF
              </span>
            </div>
            <p className="text-slate-700">
              <strong>ORD-1082</strong> has been staged for 34 minutes in standard lane. Transfer directly to Priority Express Bay D-01 for immediate DHL courier handover before dry-ice safety timer expires.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => acceptDecision('DEC-05')}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              Move to Priority Dispatch Bay
            </button>
          </div>
        </div>
      )}

      {/* Staging Bays Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Ready for Dispatch Queue */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Staged at Outbound Docks ({dispatchQueue.length} orders)
            </h3>
            <span className="text-xs text-slate-500 font-medium font-mono">
              Awaiting Courier Scan
            </span>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {dispatchQueue.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                No orders currently waiting on dispatch docks.
              </div>
            ) : (
              dispatchQueue.map(order => (
                <div key={order.id} className="p-4 hover:bg-slate-50/70 transition-colors flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedOrderId(order.id)}
                        className="font-mono font-bold text-indigo-600 hover:underline"
                      >
                        {order.id}
                      </button>
                      <span className="font-semibold text-slate-800">{order.customer}</span>
                      {order.isPriorityDispatch && (
                        <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-1.5 py-0.2 rounded border border-rose-200">
                          PRIORITY BAY
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      Carrier: <strong className="text-slate-700">{order.carrier}</strong> · SLA: <strong className="text-slate-700">{order.slaMinutesRemaining}m left</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dispatchOrder(order.id, true)}
                      className="text-xs font-semibold px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-2xs cursor-pointer"
                    >
                      Confirm Handoff
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Recently Dispatched Orders */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Carrier Manifest Completed ({completedOrders.length} orders)
            </h3>
            <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Live Line-Haul Feed
            </span>
          </div>

          <div className="divide-y divide-slate-100 text-xs max-h-96 overflow-y-auto">
            {completedOrders.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                No orders dispatched yet today.
              </div>
            ) : (
              completedOrders.map(order => (
                <div key={order.id} className="p-3.5 flex items-center justify-between">
                  <div>
                    <div className="font-mono font-bold text-slate-800">{order.id} · {order.customer}</div>
                    <div className="text-[11px] text-slate-400">{order.carrier} · Dispatched at {order.stageTimestamps.dispatched || '07:15 AM'}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ON TIME
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
