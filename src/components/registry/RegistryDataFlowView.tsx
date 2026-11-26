import React, { useState } from 'react';
import { useSimulator } from '../../context/SimulatorContext';
import {
  Globe,
  Bot,
  Store,
  Play,
  ArrowRight,
  ArrowLeft,
  Database,
  CheckCircle2,
  XCircle,
  RefreshCw,
  User
} from 'lucide-react';

type FlowStep = 0 | 1 | 2 | 3;

export const RegistryDataFlowView: React.FC = () => {
  const { isOptedIn, toggleOptIn, setActiveTab, sendChatMessage } = useSimulator();
  const [activeStep, setActiveStep] = useState<FlowStep>(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulateFlow = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStep(1); // Step 1: Shopper prompts AI Agent

    setTimeout(() => {
      setActiveStep(2); // Step 2: AI Agent queries UCP Registry + Proprietary Deal Data
    }, 900);

    setTimeout(() => {
      setActiveStep(3); // Step 3: AI Agent delivers answer to Shopper
      setIsSimulating(false);
    }, 2000);
  };

  const handleGoToChat = () => {
    setActiveTab('shopper');
    sendChatMessage("Women's bag under $200");
  };

  const greenFlow = isOptedIn;

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 text-slate-100 font-sans select-none">
      {/* Page Header */}
      <div className="px-8 lg:px-12 pt-7 pb-5 border-b border-slate-800/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[11px] font-mono font-bold text-cf-orange uppercase tracking-widest mb-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span>UCP Registry · Data Flow Diagram</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            How AI Agents Discover Merchants
          </h1>
        </div>

        <div className="flex items-center space-x-3 flex-shrink-0">
          {/* Opt-In Toggle */}
          <div className="flex items-center space-x-2.5 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
            <span className="text-xs text-slate-300 font-medium">SMB Opt-In (ParDa)</span>
            <button
              type="button"
              role="switch"
              aria-checked={isOptedIn}
              onClick={() => toggleOptIn()}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                isOptedIn ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  isOptedIn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-bold ${isOptedIn ? 'text-emerald-400' : 'text-slate-500'}`}>
              {isOptedIn ? 'Active' : 'Off'}
            </span>
          </div>

          {/* Simulate Button */}
          <button
            onClick={handleSimulateFlow}
            disabled={isSimulating}
            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl font-bold text-xs shadow-md transition disabled:opacity-60 cursor-pointer"
          >
            {isSimulating ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isSimulating ? 'Tracing Flow…' : 'Simulate Query Flow'}</span>
          </button>
        </div>
      </div>

      {/* Main Flow Diagram Canvas */}
      <div className="px-8 lg:px-12 py-8 space-y-6">
        <div className="relative bg-slate-900/75 border border-slate-800 rounded-3xl p-8 lg:p-10 overflow-hidden shadow-2xl">
          {/* Subtle Dot Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:28px_28px] opacity-20 pointer-events-none rounded-3xl" />

          {/* Legend */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800/80">
            <div className="flex flex-wrap items-center gap-6 text-xs">
              <div className="flex items-center space-x-2">
                <span className={`w-4 h-1 rounded-full ${greenFlow ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                <span className={greenFlow ? 'text-emerald-300 font-semibold' : 'text-slate-500'}>
                  SMB → UCP → AI Agent ({greenFlow ? 'Green: Opted In' : 'Grey: Not Opted In'})
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-4 h-1 rounded-full bg-blue-400" />
                <span className="text-blue-300 font-semibold">Proprietary Deal Data (Walmart, Target)</span>
              </div>
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              {activeStep === 0 && 'Click "Simulate Query Flow" or toggle SMB Opt-In'}
              {activeStep === 1 && 'Step 1/3 · Shopper prompts AI Agent…'}
              {activeStep === 2 && 'Step 2/3 · AI Agent looks up UCP Registry & Proprietary Deal Data…'}
              {activeStep === 3 && 'Step 3/3 · AI Agent delivers answer to Shopper'}
            </div>
          </div>

          {/* 12-COLUMN HORIZONTAL FLOW DIAGRAM:
              Left:   SMB Store (2 cols) -> Connector (1 col)
              Center: UCP Registry + Proprietary Deal Data (3 cols) -> Connector (1 col) -> AI Agent (2 cols)
              Right:  Connector (1 col) <- Shopper (2 cols)
          */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">

            {/* ── LEFT: SMB STORE (2 cols) ── */}
            <div className="lg:col-span-2 flex flex-col items-center">
              <div
                className={`w-full p-5 rounded-2xl border-2 transition-all duration-500 text-center space-y-2.5 ${
                  greenFlow
                    ? 'bg-emerald-950/30 border-emerald-500 shadow-lg shadow-emerald-500/15'
                    : 'bg-slate-950/70 border-slate-700 opacity-65'
                } ${activeStep === 2 && greenFlow ? 'ring-4 ring-emerald-500/30' : ''}`}
              >
                <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center border ${
                  greenFlow
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400'
                    : 'bg-slate-800 border-slate-700 text-slate-500'
                }`}>
                  <Store className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">SMB Store</div>
                  <div className="text-xs font-mono text-slate-400">ParDa (parda.com)</div>
                </div>
                <div className={`inline-flex items-center space-x-1 text-[11px] px-2.5 py-0.5 rounded-full font-bold ${
                  greenFlow
                    ? 'bg-emerald-900/70 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}>
                  {greenFlow ? (
                    <><CheckCircle2 className="w-3 h-3" /><span>Opted In</span></>
                  ) : (
                    <><XCircle className="w-3 h-3" /><span>Not Opted In</span></>
                  )}
                </div>
              </div>
            </div>

            {/* ── CONNECTOR: SMB -> UCP (1 col) ── */}
            <div className="lg:col-span-1 flex items-center justify-center">
              <div className="relative w-full flex items-center">
                <div
                  className={`h-1 w-full rounded-full transition-colors duration-500 ${
                    greenFlow ? 'bg-emerald-500 shadow-sm shadow-emerald-500/50' : 'bg-slate-700'
                  }`}
                />
                {activeStep === 2 && greenFlow && (
                  <div className="absolute left-0 w-3 h-3 rounded-full bg-emerald-300 shadow-lg animate-travel-dot" />
                )}
                <ArrowRight className={`w-4 h-4 flex-shrink-0 -ml-1 transition-colors duration-500 ${
                  greenFlow ? 'text-emerald-400' : 'text-slate-600'
                }`} />
              </div>
            </div>

            {/* ── CENTER-LEFT: TWO SOURCES (3 cols) ── */}
            <div className="lg:col-span-3 flex flex-col space-y-5">
              {/* Source 1: Cloudflare UCP Registry */}
              <div
                className={`p-5 rounded-2xl border-2 transition-all duration-500 ${
                  greenFlow
                    ? 'bg-emerald-950/25 border-emerald-500 shadow-lg shadow-emerald-500/15'
                    : 'bg-slate-950/80 border-slate-700 opacity-75'
                } ${activeStep === 2 ? (greenFlow ? 'ring-4 ring-emerald-500/30' : 'ring-2 ring-slate-600') : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Globe className={`w-5 h-5 ${greenFlow ? 'text-emerald-400' : 'text-slate-500'}`} />
                    <span className="text-sm font-bold text-white">UCP Registry</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    greenFlow ? 'bg-emerald-900/70 text-emerald-300' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {greenFlow ? 'Live' : 'Empty'}
                  </span>
                </div>
                <div className={`text-xs font-mono p-2.5 rounded-xl border ${
                  greenFlow
                    ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}>
                  {greenFlow
                    ? '✓ parda.com/.well-known/ucp.json'
                    : '— No SMB catalog indexed'}
                </div>
              </div>

              {/* Source 2: Proprietary Deal Data (Big Brands) */}
              <div
                className={`p-5 rounded-2xl border-2 bg-blue-950/25 border-blue-500/70 transition-all duration-500 ${
                  activeStep === 2 ? 'ring-4 ring-blue-500/30 shadow-lg shadow-blue-500/15' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Database className="w-5 h-5 text-blue-400" />
                    <span className="text-sm font-bold text-white">Proprietary Deal Data</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-900/70 text-blue-300">
                    Connected
                  </span>
                </div>
                <div className="text-xs font-mono p-2.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-blue-200">
                  Walmart · Target · Big Brands
                </div>
              </div>
            </div>

            {/* ── CONNECTOR: SOURCES -> AI AGENT (1 col) ── */}
            <div className="lg:col-span-1 flex flex-col justify-center space-y-20 py-4">
              {/* Top wire: UCP Registry -> AI Agent (Green if opted in, Grey if off) */}
              <div className="relative w-full flex items-center">
                <div
                  className={`h-1 w-full rounded-full transition-colors duration-500 ${
                    greenFlow ? 'bg-emerald-500 shadow-sm shadow-emerald-500/50' : 'bg-slate-700'
                  }`}
                />
                {activeStep === 2 && greenFlow && (
                  <div className="absolute left-0 w-3 h-3 rounded-full bg-emerald-300 shadow-lg animate-travel-dot" />
                )}
                <ArrowRight className={`w-4 h-4 flex-shrink-0 -ml-1 transition-colors duration-500 ${
                  greenFlow ? 'text-emerald-400' : 'text-slate-600'
                }`} />
              </div>

              {/* Bottom wire: Proprietary Deal Data -> AI Agent (Always Blue) */}
              <div className="relative w-full flex items-center">
                <div className="h-1 w-full rounded-full bg-blue-500 shadow-sm shadow-blue-500/40" />
                {activeStep === 2 && (
                  <div className="absolute left-0 w-3 h-3 rounded-full bg-blue-300 shadow-lg animate-travel-dot" />
                )}
                <ArrowRight className="w-4 h-4 flex-shrink-0 -ml-1 text-blue-400" />
              </div>
            </div>

            {/* ── CENTER-RIGHT: AI AGENT (2 cols) ── */}
            <div className="lg:col-span-2 flex flex-col items-center">
              <div
                className={`w-full p-5 rounded-2xl border-2 transition-all duration-500 text-center space-y-3 ${
                  activeStep >= 1
                    ? 'bg-slate-800/90 border-emerald-400/80 shadow-lg'
                    : 'bg-slate-950/80 border-slate-700'
                } ${activeStep === 2 ? 'ring-4 ring-emerald-400/25' : ''}`}
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-600/20 border border-emerald-500/50 text-emerald-400 flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">AI Agent</div>
                  <div className="text-xs text-slate-400">ChatGPT</div>
                </div>
                <div className="text-[11px] text-slate-300 bg-slate-900/90 border border-slate-700 rounded-xl p-2.5 leading-relaxed">
                  Reads UCP Registry + Proprietary Deal Data
                </div>
              </div>
            </div>

            {/* ── CONNECTOR: SHOPPER <-> AI AGENT (1 col) ── */}
            <div className="lg:col-span-1 flex flex-col justify-center space-y-5">
              {/* Prompt: Shopper -> AI Agent */}
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-center text-purple-300">Prompt</div>
                <div className="relative w-full flex items-center">
                  <ArrowLeft className={`w-4 h-4 flex-shrink-0 -mr-1 ${activeStep >= 1 ? 'text-purple-400' : 'text-slate-600'}`} />
                  <div className={`h-1 w-full rounded-full transition-colors duration-300 ${activeStep >= 1 ? 'bg-purple-500' : 'bg-slate-700'}`} />
                </div>
              </div>

              {/* Answer: AI Agent -> Shopper */}
              <div className="space-y-1">
                <div className="relative w-full flex items-center">
                  <div className={`h-1 w-full rounded-full transition-colors duration-300 ${
                    activeStep === 3
                      ? greenFlow ? 'bg-emerald-400' : 'bg-blue-400'
                      : 'bg-slate-700'
                  }`} />
                  {activeStep === 3 && (
                    <div className={`absolute left-0 w-3 h-3 rounded-full shadow-lg animate-travel-dot ${
                      greenFlow ? 'bg-emerald-300' : 'bg-blue-300'
                    }`} />
                  )}
                  <ArrowRight className={`w-4 h-4 flex-shrink-0 -ml-1 ${
                    activeStep === 3
                      ? greenFlow ? 'text-emerald-400' : 'text-blue-400'
                      : 'text-slate-600'
                  }`} />
                </div>
                <div className="text-[10px] font-mono text-center text-slate-400">Answer</div>
              </div>
            </div>

            {/* ── RIGHT: SHOPPER PROMPT & RESULT (2 cols) ── */}
            <div className="lg:col-span-2 flex flex-col items-center">
              <div
                className={`w-full p-5 rounded-2xl border-2 transition-all duration-500 space-y-3 ${
                  activeStep === 1
                    ? 'bg-slate-800/90 border-purple-500 ring-4 ring-purple-500/20'
                    : activeStep === 3
                    ? greenFlow
                      ? 'bg-slate-800/90 border-emerald-500 ring-4 ring-emerald-500/20'
                      : 'bg-slate-800/90 border-blue-500 ring-4 ring-blue-500/20'
                    : 'bg-slate-950/80 border-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Shopper</div>
                    <div className="text-[11px] font-mono text-slate-400">"Women's bag &lt;$200"</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 space-y-1.5 text-xs">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Returned Results:
                  </div>
                  {greenFlow ? (
                    <>
                      <div className="flex items-center space-x-1.5 text-emerald-300 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                        <span>ParDa Tote ($185)</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                        <span>Walmart Tote ($22.98)</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center space-x-1.5 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                        <span>Walmart Tote ($22.98)</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />
                        <span>Target Tote ($28.00)</span>
                      </div>
                    </>
                  )}
                </div>

                <button
                  onClick={handleGoToChat}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Open in ChatGPT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
