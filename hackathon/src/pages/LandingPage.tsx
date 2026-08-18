import React from 'react';
import { 
  ArrowRight, 
  Play, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Activity, 
  TrendingUp, 
  Boxes, 
  CheckCircle2 
} from 'lucide-react';
import { useWarehouse } from '../store/WarehouseContext';

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const { runFullDemoScenario, isDemoRunning } = useWarehouse();

  const handleRunDemo = () => {
    onEnter();
    runFullDemoScenario();
  };

  return (
    <div id="landing-page" className="min-h-screen bg-[#F6F8FB] flex flex-col justify-between text-slate-900">
      {/* Top Bar */}
      <header className="max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-slate-900">SMARTWAREHOUSE</span>
            <span className="block text-[11px] uppercase font-bold tracking-wider text-indigo-600">
              Decision Intelligence Platform
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onEnter}
            className="text-xs font-semibold text-slate-700 hover:text-slate-900 px-3.5 py-2 rounded-lg hover:bg-slate-200/50 cursor-pointer"
          >
            Direct Access
          </button>
          <button
            onClick={onEnter}
            className="text-xs font-bold px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
          >
            Enter Warehouse
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-6 py-12 text-center flex-1 flex flex-col items-center justify-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold mb-6 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5" />
          Continuous Operations · Real-Time Decision Support
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight max-w-3xl leading-[1.1] mb-5">
          Warehouse Operations. <br />
          <span className="text-indigo-600">Powered by Decisions.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-normal leading-relaxed mb-8">
          From inventory uncertainty to intelligent fulfillment. SmartWarehouse continuously detects operational bottlenecks, explains root causes, and recommends high-impact resolutions.
        </p>

        {/* Product Statement Quote */}
        <div className="max-w-xl bg-white border border-slate-200/90 rounded-xl p-4 shadow-sm mb-10 text-xs sm:text-sm font-medium text-slate-700 italic border-l-4 border-l-indigo-600">
          "SmartWarehouse doesn't just tell warehouse teams what is happening. It tells them what to do next."
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-md">
          <button
            id="landing-enter-warehouse-btn"
            onClick={onEnter}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 text-sm font-bold px-6 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/20 cursor-pointer"
          >
            Enter Warehouse
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            id="landing-run-demo-btn"
            onClick={handleRunDemo}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 text-sm font-bold px-6 py-3.5 bg-white text-slate-800 border border-slate-300 rounded-xl hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
          >
            <Play className="w-4 h-4 text-indigo-600" />
            Run Demo Scenario
          </button>
        </div>

        {/* Three Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mt-16 text-left">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
              <Boxes className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">Inventory Intelligence</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Real-time stock risk predictions, replenishment triggers, and shortage allocation prioritization.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">Explainable Decisions</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every recommendation displays explicit rule inputs, SLA calculations, and estimated business impact.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">Operational Execution</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Approve decisions with a single click and immediately observe live updates to orders, queues, and KPIs.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto px-6 py-6 border-t border-slate-200 text-center text-xs text-slate-500">
        SmartWarehouse Operations Decision Platform · Deterministic Intelligence Engine
      </footer>
    </div>
  );
};
