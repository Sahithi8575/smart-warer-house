import React from 'react';
import { 
  LayoutDashboard, 
  Sparkles, 
  Package, 
  Boxes, 
  Workflow, 
  CheckSquare, 
  ShieldCheck, 
  Truck, 
  AlertTriangle, 
  BarChart3, 
  SlidersHorizontal, 
  Bot, 
  History, 
  Settings,
  Play,
  RotateCcw,
  User,
  Activity,
  Layers
} from 'lucide-react';
import { useWarehouse } from '../../store/WarehouseContext';
import { UserRole } from '../../types';

export const Sidebar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    currentRole, 
    setCurrentRole,
    runFullDemoScenario,
    isDemoRunning,
    demoProgressMessage,
    resetToInitialState,
    exceptions,
    decisions,
    metrics
  } = useWarehouse();

  const pendingDecisionsCount = decisions.filter(d => d.status === 'PENDING').length;
  const activeExceptionsCount = exceptions.filter(e => e.status !== 'RESOLVED').length;

  const navGroups = [
    {
      group: 'OPERATIONS',
      items: [
        { id: 'command-center', label: 'Command Center', icon: LayoutDashboard },
        { id: 'decisions', label: 'Decision Center', icon: Sparkles, badge: pendingDecisionsCount, badgeColor: 'bg-rose-500 text-white' },
        { id: 'orders', label: 'Orders Matrix', icon: Package },
        { id: 'inventory', label: 'Inventory', icon: Boxes },
        { id: 'picking', label: 'Picking Operations', icon: Workflow },
        { id: 'packing', label: 'Packing Stations', icon: CheckSquare },
        { id: 'quality', label: 'Quality Check', icon: ShieldCheck },
        { id: 'dispatch', label: 'Dispatch Control', icon: Truck },
      ]
    },
    {
      group: 'INTELLIGENCE',
      items: [
        { id: 'exceptions', label: 'Exceptions Tower', icon: AlertTriangle, badge: activeExceptionsCount, badgeColor: 'bg-amber-500 text-white' },
        { id: 'analytics', label: 'Analytics & Bottlenecks', icon: BarChart3 },
        { id: 'simulator', label: 'Warehouse Simulator', icon: SlidersHorizontal },
        { id: 'copilot', label: 'Decision Copilot', icon: Bot },
      ]
    },
    {
      group: 'GOVERNANCE',
      items: [
        { id: 'history', label: 'Decision History', icon: History },
        { id: 'settings', label: 'Settings', icon: Settings },
      ]
    }
  ];

  return (
    <aside
      id="app-sidebar"
      className="w-60 bg-[#0F172A] text-slate-300 flex flex-col h-screen shrink-0 border-r border-slate-800 select-none z-30"
    >
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
          <Layers className="w-5 h-5" />
        </div>
        <div>
          <div className="text-sm font-black tracking-wider text-white flex items-center gap-1.5">
            SMARTWAREHOUSE
          </div>
          <div className="text-[10px] uppercase font-semibold tracking-wider text-indigo-400">
            Decision Intelligence
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx}>
            <div className="px-2 mb-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              {group.group}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-${item.id}`}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600/20 text-white font-semibold border-l-2 border-indigo-500'
                        : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full font-mono ${item.badgeColor || 'bg-slate-700 text-slate-300'}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Demo Scenario & Role Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/60 space-y-2.5">
        {/* Scenario Runner */}
        <div className="bg-indigo-950/40 border border-indigo-800/50 rounded-lg p-2.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-indigo-300 mb-1.5">
            <span className="flex items-center gap-1">
              <Play className="w-3.5 h-3.5 text-indigo-400" />
              Demo Scenario
            </span>
            <button
              onClick={resetToInitialState}
              className="text-[10px] text-slate-400 hover:text-slate-200 flex items-center gap-0.5 cursor-pointer"
              title="Reset Demo to Initial State"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <button
            id="sidebar-run-scenario-btn"
            onClick={runFullDemoScenario}
            disabled={isDemoRunning}
            className={`w-full py-1.5 px-2 rounded text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              isDemoRunning
                ? 'bg-amber-600 text-white animate-pulse'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            {isDemoRunning ? 'Executing...' : 'Run Full Scenario'}
          </button>

          {isDemoRunning && demoProgressMessage && (
            <div className="mt-1.5 text-[10px] text-amber-300 truncate font-mono text-center">
              {demoProgressMessage}
            </div>
          )}
        </div>

        {/* Role Selector */}
        <div className="flex items-center justify-between bg-slate-800/60 rounded-lg px-2.5 py-1.5 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 truncate">
            <User className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-[11px] font-medium truncate text-slate-300">{currentRole}</span>
          </div>
          <select
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value as UserRole)}
            className="bg-transparent text-[11px] text-indigo-400 font-semibold cursor-pointer focus:outline-none"
          >
            <option value="Warehouse Manager" className="bg-slate-900 text-white">Manager</option>
            <option value="Picker" className="bg-slate-900 text-white">Picker</option>
            <option value="Packer" className="bg-slate-900 text-white">Packer</option>
            <option value="Operations Analyst" className="bg-slate-900 text-white">Analyst</option>
          </select>
        </div>
      </div>
    </aside>
  );
};
