import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  Clock, 
  Building2, 
  Play, 
  Sparkles, 
  RotateCcw, 
  Check, 
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { useWarehouse } from '../../store/WarehouseContext';
import { StatusBadge } from '../common/StatusBadge';

export const Header: React.FC = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    notifications, 
    markNotificationRead, 
    clearAllNotifications,
    setCommandPaletteOpen,
    runFullDemoScenario,
    isDemoRunning,
    resetToInitialState,
    setActiveTab,
    metrics
  } = useWarehouse();

  const [time, setTime] = useState<string>('');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header
      id="app-header"
      className="h-14 bg-white border-b border-slate-200 sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 shadow-xs select-none"
    >
      {/* Left: Location & Time */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
          <Building2 className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="hidden sm:inline">Central Distribution Center</span>
          <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono text-[10px]">
            CDC-EAST-01
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 font-mono border-l border-slate-200 pl-4">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>{time || '08:23:04 AM'}</span>
        </div>
      </div>

      {/* Center: Search & Command Palette Trigger */}
      <div className="flex-1 max-w-xs mx-4 hidden lg:block">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-400 text-xs hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            <span>Search or trigger action...</span>
          </span>
          <kbd className="font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-2xs text-slate-500">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right: Demo Actions, Notifications, & User Profile */}
      <div className="flex items-center gap-2.5">
        {/* Quick Demo Scenario Trigger */}
        <button
          id="header-run-scenario-btn"
          onClick={runFullDemoScenario}
          disabled={isDemoRunning}
          className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
            isDemoRunning 
              ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
              : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200'
          }`}
        >
          <Play className="w-3 h-3 text-indigo-600" />
          <span>{isDemoRunning ? 'Running Demo...' : 'Demo Scenario'}</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            id="notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 relative cursor-pointer"
            title="Operational Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-600 rounded-full ring-2 ring-white" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl border border-slate-200 shadow-xl py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                <div className="text-xs font-bold text-slate-900">
                  Operational Alerts ({unreadCount} unread)
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="text-[11px] text-indigo-600 hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No active notifications
                  </div>
                ) : (
                  notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationRead(n.id);
                        if (n.actionPath) {
                          setActiveTab(n.actionPath.replace('/', ''));
                        }
                        setShowNotifications(false);
                      }}
                      className={`p-3 text-xs hover:bg-slate-50 cursor-pointer transition-colors ${
                        !n.read ? 'bg-indigo-50/30' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-slate-900 leading-snug">{n.title}</span>
                        <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                      </div>
                      <p className="text-slate-600 mt-1 text-[11px] leading-relaxed">{n.message}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="px-4 py-2 border-t border-slate-100 text-center">
                <button
                  onClick={() => {
                    setActiveTab('exceptions');
                    setShowNotifications(false);
                  }}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  Open Exception Control Tower <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Role Pill */}
        <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-slate-200 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="font-medium text-slate-700">{currentRole}</span>
        </div>
      </div>
    </header>
  );
};
