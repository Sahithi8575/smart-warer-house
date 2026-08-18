import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  LayoutDashboard, 
  Sparkles, 
  Boxes, 
  Package, 
  Truck, 
  AlertTriangle, 
  BarChart3, 
  Play, 
  RotateCcw, 
  UserCheck, 
  CheckSquare, 
  Workflow, 
  Bot, 
  History,
  X
} from 'lucide-react';
import { useWarehouse } from '../../store/WarehouseContext';
import { UserRole } from '../../types';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActiveTab,
    setCurrentRole,
    runFullDemoScenario,
    resetToInitialState,
    acceptDecision
  } = useWarehouse();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [commandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const actions = [
    {
      group: 'Navigation',
      items: [
        { label: 'Command Center (Control Room)', icon: LayoutDashboard, action: () => { setActiveTab('command-center'); setCommandPaletteOpen(false); } },
        { label: 'Decision Center (Signature)', icon: Sparkles, action: () => { setActiveTab('decisions'); setCommandPaletteOpen(false); } },
        { label: 'Orders Fulfillment Matrix', icon: Package, action: () => { setActiveTab('orders'); setCommandPaletteOpen(false); } },
        { label: 'Inventory Intelligence & Risk', icon: Boxes, action: () => { setActiveTab('inventory'); setCommandPaletteOpen(false); } },
        { label: 'Picking Operations & Heatmap', icon: Workflow, action: () => { setActiveTab('picking'); setCommandPaletteOpen(false); } },
        { label: 'Packing Stations & Balancing', icon: CheckSquare, action: () => { setActiveTab('packing'); setCommandPaletteOpen(false); } },
        { label: 'Quality Check Gate', icon: CheckSquare, action: () => { setActiveTab('quality'); setCommandPaletteOpen(false); } },
        { label: 'Dispatch & Carrier Logistics', icon: Truck, action: () => { setActiveTab('dispatch'); setCommandPaletteOpen(false); } },
        { label: 'Exception Control Tower', icon: AlertTriangle, action: () => { setActiveTab('exceptions'); setCommandPaletteOpen(false); } },
        { label: 'Operations Analytics & Bottlenecks', icon: BarChart3, action: () => { setActiveTab('analytics'); setCommandPaletteOpen(false); } },
        { label: 'Warehouse Simulator (Stress Sandbox)', icon: Play, action: () => { setActiveTab('simulator'); setCommandPaletteOpen(false); } },
        { label: 'Warehouse Decision Copilot', icon: Bot, action: () => { setActiveTab('copilot'); setCommandPaletteOpen(false); } },
        { label: 'Decision Audit History', icon: History, action: () => { setActiveTab('history'); setCommandPaletteOpen(false); } }
      ]
    },
    {
      group: 'Demo & Fast Actions',
      items: [
        { label: 'Run Full Warehouse Scenario (6-Step Demo)', icon: Play, action: () => { runFullDemoScenario(); setCommandPaletteOpen(false); } },
        { label: 'Resolve Critical Shortage (ORD-1048)', icon: Sparkles, action: () => { acceptDecision('DEC-01'); setCommandPaletteOpen(false); } },
        { label: 'Rebalance Picker to Zone B', icon: Workflow, action: () => { acceptDecision('DEC-02'); setCommandPaletteOpen(false); } },
        { label: 'Balance Packing Station P-03 Load', icon: CheckSquare, action: () => { acceptDecision('DEC-03'); setCommandPaletteOpen(false); } },
        { label: 'Reset Warehouse State to Baseline', icon: RotateCcw, action: () => { resetToInitialState(); setCommandPaletteOpen(false); } }
      ]
    },
    {
      group: 'Switch Operator Role',
      items: [
        { label: 'Switch to Warehouse Manager', icon: UserCheck, action: () => { setCurrentRole('Warehouse Manager'); setCommandPaletteOpen(false); } },
        { label: 'Switch to Picker (Picking Focus)', icon: UserCheck, action: () => { setCurrentRole('Picker'); setActiveTab('picking'); setCommandPaletteOpen(false); } },
        { label: 'Switch to Packer (Packing Focus)', icon: UserCheck, action: () => { setCurrentRole('Packer'); setActiveTab('packing'); setCommandPaletteOpen(false); } },
        { label: 'Switch to Operations Analyst', icon: UserCheck, action: () => { setCurrentRole('Operations Analyst'); setActiveTab('analytics'); setCommandPaletteOpen(false); } }
      ]
    }
  ];

  const filteredGroups = actions.map(group => ({
    ...group,
    items: group.items.filter(item => item.label.toLowerCase().includes(query.toLowerCase()))
  })).filter(group => group.items.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 mr-2.5 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, page, or action... (Esc to close)"
            className="w-full text-sm text-slate-900 placeholder-slate-400 bg-transparent focus:outline-none"
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 space-y-4 flex-1">
          {filteredGroups.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No matching commands or pages found.
            </div>
          ) : (
            filteredGroups.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1">
                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {group.group}
                </div>
                {group.items.map((item, iIdx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={iIdx}
                      onClick={item.action}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <Icon className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
          <span>Use arrows to navigate, Enter to select</span>
          <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-600">
            Esc to exit
          </span>
        </div>
      </div>
    </div>
  );
};
