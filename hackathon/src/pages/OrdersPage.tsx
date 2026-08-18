import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  Clock, 
  ArrowRight, 
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { ActionPriorityBadge } from '../components/common/ActionPriorityBadge';
import { OrderStage } from '../types';

export const OrdersPage: React.FC = () => {
  const { orders, setSelectedOrderId, advanceOrderStage } = useWarehouse();
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.items.some(i => i.productName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStage = stageFilter === 'ALL' || o.stage === stageFilter;
    const matchesPriority = priorityFilter === 'ALL' || o.priority === priorityFilter;
    return matchesSearch && matchesStage && matchesPriority;
  }).sort((a, b) => b.priorityScore - a.priorityScore);

  const urgentOrder = orders.find(o => o.priority === 'CRITICAL' && o.stage !== 'COMPLETED') || orders[0];

  return (
    <div id="orders-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <Package className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Orders Matrix
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time fulfillment stages, SLA risk tracking, and priority score rankings.
          </p>
        </div>
      </div>

      {/* WHAT SHOULD I DO NEXT? */}
      {urgentOrder && (
        <div className="bg-white rounded-xl border border-indigo-200 p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                WHAT SHOULD I DO NEXT?
              </span>
              <StatusBadge status={urgentOrder.priority} size="sm" />
            </div>
            <p className="text-slate-700">
              Prioritize <strong>{urgentOrder.id} ({urgentOrder.customer})</strong>. SLA expires in <strong>{urgentOrder.slaMinutesRemaining} minutes</strong>. Currently at <strong className="text-indigo-600">{urgentOrder.stage.replace(/_/g, ' ')}</strong> stage.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedOrderId(urgentOrder.id)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
            >
              Open Order Detail
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Filter Tabs & Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Order ID, Customer, SKU..."
              className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
            />
          </div>

          <div>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs text-slate-700 bg-white"
            >
              <option value="ALL">All Stages ({orders.length})</option>
              <option value="CREATED">Created</option>
              <option value="ALLOCATED">Allocated</option>
              <option value="PICKING">Picking</option>
              <option value="PACKING">Packing</option>
              <option value="QUALITY_CHECK">Quality Check</option>
              <option value="DISPATCH">Dispatch</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs text-slate-700 bg-white"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer & Tier</th>
                <th className="p-3 text-right">Value</th>
                <th className="p-3 text-center">Score</th>
                <th className="p-3 text-center">Priority</th>
                <th className="p-3 text-center">Items</th>
                <th className="p-3 text-center">SLA Remaining</th>
                <th className="p-3 text-center">Stage</th>
                <th className="p-3 text-center">Delay Risk</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={10} className="p-8 text-center text-slate-400">
                    No orders matched filters.
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => (
                  <tr
                    key={order.id}
                    onClick={() => setSelectedOrderId(order.id)}
                    className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                  >
                    <td className="p-3 font-mono font-bold text-slate-900 flex items-center gap-1.5">
                      {order.id}
                      <ExternalLink className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100" />
                    </td>
                    <td className="p-3">
                      <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                        {order.customer}
                        {order.isVip && (
                          <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded border border-amber-200">
                            VIP
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{order.carrier}</div>
                    </td>
                    <td className="p-3 text-right font-mono font-semibold text-slate-900">
                      ${order.value.toLocaleString()}
                    </td>
                    <td className="p-3 text-center">
                      <ActionPriorityBadge score={order.priorityScore} size="sm" />
                    </td>
                    <td className="p-3 text-center">
                      <StatusBadge status={order.priority} size="sm" />
                    </td>
                    <td className="p-3 text-center font-mono text-slate-600">
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)} units ({order.items.length} SKUs)
                    </td>
                    <td className="p-3 text-center font-mono font-semibold">
                      <span className={order.slaMinutesRemaining < 60 && order.stage !== 'COMPLETED' ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                        {order.slaMinutesRemaining > 0 ? `${order.slaMinutesRemaining}m` : 'Done'}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-semibold border border-slate-200">
                        {order.stage.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <StatusBadge status={order.delayRisk} size="sm" />
                    </td>
                    <td className="p-3 text-right" onClick={(e) => e.stopPropagation()}>
                      {order.stage !== 'COMPLETED' ? (
                        <button
                          onClick={() => advanceOrderStage(order.id)}
                          className="text-[11px] font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded border border-indigo-200 cursor-pointer"
                        >
                          Advance →
                        </button>
                      ) : (
                        <span className="text-[11px] text-emerald-600 font-semibold flex items-center justify-end gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Dispatched
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
