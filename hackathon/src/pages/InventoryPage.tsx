import React, { useState } from 'react';
import { 
  Boxes, 
  Search, 
  Filter, 
  AlertTriangle, 
  TrendingDown, 
  PlusCircle, 
  RotateCcw, 
  ArrowRight, 
  Check, 
  SlidersHorizontal,
  Clock,
  Layers
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Product } from '../types';
import { calculateInventoryRisk } from '../logic/decisionEngine';

export const InventoryPage: React.FC = () => {
  const { products, replenishProduct, adjustInventory, currentRole } = useWarehouse();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [zoneFilter, setZoneFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedProductForRecon, setSelectedProductForRecon] = useState<Product | null>(null);
  const [reconCount, setReconCount] = useState<number>(0);
  const [reconReason, setReconReason] = useState('Morning Physical Cycle Count Reconciliation');

  // Find highest risk replenishment candidate
  const lowStockProducts = products.filter(p => p.available <= p.reorderPoint && p.status !== 'REPLENISHING');
  const highestRiskProduct = lowStockProducts.find(p => p.sku === 'SKU-2048-RF') || lowStockProducts[0] || products[0];

  const highestRiskCalc = calculateInventoryRisk(highestRiskProduct);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.bin.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || p.category === categoryFilter;
    const matchesZone = zoneFilter === 'ALL' || p.zone === zoneFilter;
    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesSearch && matchesCategory && matchesZone && matchesStatus;
  });

  const categories = Array.from(new Set(products.map(p => p.category)));
  const zonesList = Array.from(new Set(products.map(p => p.zone)));

  const handleOpenReconcile = (product: Product) => {
    setSelectedProductForRecon(product);
    setReconCount(product.physicalCount ?? product.available);
  };

  const handleReconcileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductForRecon) return;
    adjustInventory(selectedProductForRecon.sku, reconCount, reconReason);
    setSelectedProductForRecon(null);
  };

  return (
    <div id="inventory-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
              <Boxes className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Inventory Intelligence
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Deterministic stockout forecasting, safety stock thresholds, and physical count reconciliation.
          </p>
        </div>
      </div>

      {/* Top Section: WHAT SHOULD I DO NEXT? */}
      {highestRiskProduct && (
        <div className="bg-white rounded-xl border border-indigo-200 p-5 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              WHAT SHOULD I DO NEXT?
            </h3>
            <span className="text-xs text-slate-500 font-medium ml-auto">
              Deterministic Demand Risk Model
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
            <div className="lg:col-span-2 space-y-2 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                  {highestRiskCalc.riskLevel.replace('_', ' ')}
                </span>
                <span className="font-bold text-slate-900 text-sm">{highestRiskProduct.name}</span>
                <span className="font-mono text-slate-400">({highestRiskProduct.sku})</span>
              </div>

              <p className="text-slate-600 leading-relaxed">
                Stock balance is <strong>{highestRiskProduct.available} units</strong> against a reorder threshold of {highestRiskProduct.reorderPoint}. With daily demand velocity of <strong>{highestRiskProduct.dailyDemand} units/day</strong>, projected stockout is within <strong>{highestRiskCalc.daysRemaining} days</strong> ({highestRiskCalc.projectedStockoutDate}).
              </p>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 inline-block font-medium text-slate-800">
                <strong className="text-indigo-600">RECOMMENDATION: </strong>
                Generate supplier replenishment PO for <strong>{highestRiskCalc.recommendedReplenishment} units</strong>.
              </div>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              <button
                onClick={() => replenishProduct(highestRiskProduct.sku, highestRiskCalc.recommendedReplenishment)}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                Create Replenishment ({highestRiskCalc.recommendedReplenishment} units)
              </button>
              <button
                onClick={() => handleOpenReconcile(highestRiskProduct)}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3.5 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reconcile Physical Count
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          {/* Search */}
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search SKU, Product, or Bin..."
              className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs text-slate-700 bg-white"
            >
              <option value="ALL">All Categories ({categories.length})</option>
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Zone Filter */}
          <div>
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs text-slate-700 bg-white"
            >
              <option value="ALL">All Zones ({zonesList.length})</option>
              {zonesList.map(z => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs text-slate-700 bg-white"
            >
              <option value="ALL">All Stock Statuses</option>
              <option value="HEALTHY">Healthy</option>
              <option value="LOW_STOCK">Low Stock</option>
              <option value="REPLENISHING">Replenishing</option>
              <option value="DAMAGED">Damaged</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inventory Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="p-3">SKU & Product</th>
                <th className="p-3">Category</th>
                <th className="p-3">Location</th>
                <th className="p-3 text-center">Avail</th>
                <th className="p-3 text-center">Reserved</th>
                <th className="p-3 text-center">Incoming</th>
                <th className="p-3 text-center">Reorder Pt</th>
                <th className="p-3 text-center">Daily Demand</th>
                <th className="p-3 text-center">Days Left</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={11} className="p-8 text-center text-slate-400">
                    No products matched current filters.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const risk = calculateInventoryRisk(p);
                  return (
                    <tr key={p.sku} className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{p.name}</div>
                        <div className="font-mono text-[11px] text-slate-400">{p.sku}</div>
                      </td>
                      <td className="p-3 text-slate-600">{p.category}</td>
                      <td className="p-3 font-mono">
                        <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200 text-[11px]">
                          {p.zone} · {p.bin}
                        </span>
                      </td>
                      <td className="p-3 text-center font-mono font-bold">
                        <span className={p.available <= p.reorderPoint ? 'text-rose-600 font-extrabold' : 'text-slate-800'}>
                          {p.available}
                        </span>
                      </td>
                      <td className="p-3 text-center font-mono text-slate-600">{p.reserved}</td>
                      <td className="p-3 text-center font-mono text-indigo-600 font-semibold">
                        {p.incoming > 0 ? `+${p.incoming}` : '—'}
                      </td>
                      <td className="p-3 text-center font-mono text-slate-500">{p.reorderPoint}</td>
                      <td className="p-3 text-center font-mono text-slate-700">{p.dailyDemand}/d</td>
                      <td className="p-3 text-center font-mono">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          risk.daysRemaining < 2 ? 'bg-rose-100 text-rose-800' :
                          risk.daysRemaining < 5 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {risk.daysRemaining}d
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <StatusBadge status={p.status} size="sm" />
                      </td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {p.available <= p.reorderPoint && p.status !== 'REPLENISHING' && (
                            <button
                              onClick={() => replenishProduct(p.sku, risk.recommendedReplenishment)}
                              className="text-[11px] font-semibold px-2 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors cursor-pointer"
                              title="Order replenishment"
                            >
                              PO
                            </button>
                          )}
                          <button
                            onClick={() => handleOpenReconcile(p)}
                            className="text-[11px] font-semibold px-2 py-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded border border-slate-200 transition-colors cursor-pointer"
                            title="Reconcile count"
                          >
                            Recon
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inventory Reconciliation Modal */}
      {selectedProductForRecon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <form onSubmit={handleReconcileSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-indigo-600" />
                Reconcile Inventory: {selectedProductForRecon.sku}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedProductForRecon(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="text-xs text-slate-600">
              <div className="font-semibold text-slate-800 mb-1">{selectedProductForRecon.name}</div>
              <div>Current System Balance: <strong className="font-mono text-slate-900">{selectedProductForRecon.available} units</strong></div>
              <div>Bin Location: <strong className="font-mono text-slate-900">{selectedProductForRecon.bin}</strong></div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Physical Count Observed:</label>
                <input
                  type="number"
                  min="0"
                  value={reconCount}
                  onChange={(e) => setReconCount(parseInt(e.target.value) || 0)}
                  className="w-full p-2 border border-slate-300 rounded font-mono font-bold text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Discrepancy Difference:</label>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded font-mono font-bold">
                  {reconCount - selectedProductForRecon.available > 0 ? `+${reconCount - selectedProductForRecon.available}` : reconCount - selectedProductForRecon.available} units
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Reason / Notes:</label>
                <input
                  type="text"
                  value={reconReason}
                  onChange={(e) => setReconReason(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedProductForRecon(null)}
                className="text-xs px-3 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-xs px-4 py-1.5 bg-indigo-600 text-white rounded font-semibold hover:bg-indigo-700"
              >
                Confirm Inventory Adjustment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
