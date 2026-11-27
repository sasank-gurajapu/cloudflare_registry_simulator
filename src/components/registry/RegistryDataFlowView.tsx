import React, { useState, useEffect, useRef } from 'react';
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
  const canvasRef = useRef<HTMLDivElement>(null);
  const hasAutoPlayedRef = useRef(false);

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStep(1); // Step 1: Shopper query flows left-to-right to AI Agent

    setTimeout(() => {
      setActiveStep(2); // Step 2: AI Agent queries UCP Registry (fed by SMB Store) & Proprietary Deal Data
    }, 900);

    setTimeout(() => {
      setActiveStep(3); // Step 3: AI Agent delivers answer back to Shopper
      setIsSimulating(false);
    }, 2000);
  };

  // Trigger automatic 1-cycle animation when scrolled into view / mounted
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoPlayedRef.current) {
          hasAutoPlayedRef.current = true;
          setTimeout(() => {
            runSimulation();
          }, 250);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
          {/* Opt-In Toggle (Subtle glowing pulse when OFF to draw user attention) */}
          <div
            className={`flex items-center space-x-2.5 bg-slate-900 px-4 py-2 rounded-xl border transition-all duration-300 ${
              !isOptedIn
                ? 'border-cf-orange/80 ring-2 ring-cf-orange/40 shadow-[0_0_18px_rgba(243,128,32,0.35)] animate-pulse'
                : 'border-slate-800'
            }`}
          >
            <span className="text-xs text-slate-200 font-medium">SMB Opt-In (ParDa)</span>
            <button
              type="button"
              role="switch"
              aria-checked={isOptedIn}
              onClick={() => toggleOptIn()}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                isOptedIn ? 'bg-emerald-500' : 'bg-slate-600'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  isOptedIn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-bold ${isOptedIn ? 'text-emerald-400' : 'text-[#94A3B8]'}`}>
              {isOptedIn ? 'Active' : 'Off'}
            </span>
          </div>

          {/* Simulate Button */}
          <button
            onClick={runSimulation}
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
      <div className="px-8 lg:px-12 py-8">
        <div
          ref={canvasRef}
          className="relative bg-slate-900/75 border border-slate-800 rounded-3xl p-8 lg:p-10 overflow-hidden shadow-2xl"
        >
          {/* Subtle Dot Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:28px_28px] opacity-20 pointer-events-none rounded-3xl" />

          {/* Step Status Bar (Clean, no top-left color legend) */}
          <div className="relative z-10 flex items-center justify-end mb-8 pb-3 border-b border-slate-800/80">
            <div className="text-xs font-mono text-[#94A3B8]">
              {activeStep === 0 && 'Hit "Simulate Query Flow" or toggle SMB Opt-In'}
              {activeStep === 1 && 'Step 1/3 · Shopper query flowing to AI Agent…'}
              {activeStep === 2 && 'Step 2/3 · AI Agent querying UCP Index & 1:1 Deals…'}
              {activeStep === 3 && 'Step 3/3 · Answer delivered to Shopper'}
            </div>
          </div>

          {/* NATURAL LEFT-TO-RIGHT FLOW DIAGRAM:
              Far Left:  Shopper (17%)
              Connector: Query / Answer (9%)
              Center:    AI Agent (16%)
              Connector: UCP Index / 1:1 Deals SVG (13%)
              Right:     UCP Registry (top) & Proprietary Deal Data (bottom) (24%)
              Connector: SMB Store -> UCP Registry (7%)
              Far Right: SMB Store (ParDa) (14%)
          */}
          <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between w-full">

            {/* ── 1. FAR LEFT: SHOPPER ── */}
            <div className="lg:w-[17%] flex-shrink-0 flex flex-col items-center">
              <div
                className={`w-full p-4 rounded-2xl border-2 transition-all duration-500 space-y-3 ${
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
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">Shopper</div>
                    <div className="text-[11px] font-mono text-[#94A3B8] truncate">"Women's bag &lt;$200"</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 space-y-1.5 text-xs">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8]">
                    Results:
                  </div>
                  {greenFlow ? (
                    <>
                      <div className="flex items-center space-x-1.5 text-emerald-300 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                        <span className="truncate">ParDa Tote ($185)</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-200">
                        <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                        <span className="truncate">Walmart ($22.98)</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center space-x-1.5 text-slate-200">
                        <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                        <span className="truncate">Walmart ($22.98)</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-200">
                        <span className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />
                        <span className="truncate">Target ($28.00)</span>
                      </div>
                    </>
                  )}
                </div>

                <button
                  onClick={handleGoToChat}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Open in Chat</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* ── CONNECTOR: SHOPPER ───▶ AI AGENT (Query) & AI AGENT ───▶ SHOPPER (Answer) ── */}
            <div className="lg:w-[9%] flex-shrink-0 flex flex-col justify-center space-y-6 py-3 lg:py-0">
              {/* Top wire: Query (Left to Right: Shopper -> AI Agent) */}
              <div className="relative w-full flex items-center">
                <div className={`h-1 w-full transition-colors duration-300 ${
                  activeStep >= 1 ? 'bg-purple-500 shadow-sm shadow-purple-500/50' : 'bg-slate-700'
                }`} />
                {activeStep === 1 && (
                  <div className="absolute left-0 w-3 h-3 rounded-full bg-purple-300 shadow-lg shadow-purple-400/80 animate-travel-dot" />
                )}
                <ArrowRight className={`w-4 h-4 flex-shrink-0 -ml-2 z-10 ${
                  activeStep >= 1 ? 'text-purple-400' : 'text-slate-500'
                }`} />
                {/* Pill label directly on path */}
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-slate-900 border border-purple-500/40 text-[10px] font-mono font-semibold text-purple-300 whitespace-nowrap">
                  Query
                </span>
              </div>

              {/* Bottom wire: Answer (Right to Left: AI Agent -> Shopper) */}
              <div className="relative w-full flex items-center">
                <ArrowLeft className={`w-4 h-4 flex-shrink-0 -mr-2 z-10 ${
                  activeStep === 3
                    ? greenFlow ? 'text-emerald-400' : 'text-blue-400'
                    : 'text-slate-500'
                }`} />
                <div className={`h-1 w-full transition-colors duration-300 ${
                  activeStep === 3
                    ? greenFlow ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50' : 'bg-blue-400 shadow-sm shadow-blue-400/50'
                    : 'bg-slate-700'
                }`} />
                {activeStep === 3 && (
                  <div className={`absolute right-0 w-3 h-3 rounded-full shadow-lg animate-travel-dot-rtl ${
                    greenFlow ? 'bg-emerald-300' : 'bg-blue-300'
                  }`} />
                )}
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#94A3B8] font-semibold">
                  Answer
                </span>
              </div>
            </div>

            {/* ── 2. CENTER: AI AGENT ── */}
            <div className="lg:w-[16%] flex-shrink-0 flex flex-col items-center">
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
                  <div className="text-[11px] text-[#94A3B8]">Shopping Assistant</div>
                </div>
                <div className="text-[11px] text-slate-200 bg-slate-900/90 border border-slate-700 rounded-xl p-2 leading-relaxed">
                  Queries UCP & 1:1 Deals
                </div>
              </div>
            </div>

            {/* ── CONNECTOR: AI AGENT ◀───▶ TWO SOURCES (SVG + Pill Labels on Paths) ── */}
            <div className="lg:w-[13%] flex-shrink-0 flex items-center justify-center py-3 lg:py-0">
              <div className="relative w-full h-44 hidden lg:block">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 140 180" preserveAspectRatio="none">
                  {/* Top path: AI Agent center (y=90) <-> UCP Registry (y=36) */}
                  <path
                    d="M 0 90 C 65 90, 65 36, 134 36"
                    fill="none"
                    stroke={greenFlow ? '#10B981' : '#64748B'}
                    strokeWidth="3.5"
                    className="transition-colors duration-500"
                  />
                  {/* Bottom path: AI Agent center (y=90) <-> Proprietary Deal Data (y=144) */}
                  <path
                    d="M 0 90 C 65 90, 65 144, 134 144"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="3.5"
                  />
                  {/* Arrowheads pointing left into AI Agent */}
                  <polygon
                    points="6,84 0,90 6,96"
                    fill={greenFlow ? '#10B981' : '#3B82F6'}
                  />
                  {/* Arrowhead into UCP Registry */}
                  <polygon
                    points="132,30 140,36 132,42"
                    fill={greenFlow ? '#10B981' : '#64748B'}
                  />
                  {/* Arrowhead into Proprietary Deal Data */}
                  <polygon
                    points="132,138 140,144 132,150"
                    fill="#3B82F6"
                  />
                </svg>

                {/* Pill label directly on top SVG path: UCP Index */}
                <div className="absolute left-1/2 -translate-x-1/2 top-[24px] z-10">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border whitespace-nowrap shadow-sm ${
                    greenFlow
                      ? 'bg-emerald-950 border-emerald-500/60 text-emerald-300'
                      : 'bg-slate-900 border-slate-600 text-[#94A3B8]'
                  }`}>
                    UCP Index
                  </span>
                </div>

                {/* Pill label directly on bottom SVG path: 1:1 Deals */}
                <div className="absolute left-1/2 -translate-x-1/2 bottom-[22px] z-10">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-950 border border-blue-500/60 text-[10px] font-mono font-bold text-blue-300 whitespace-nowrap shadow-sm">
                    1:1 Deals
                  </span>
                </div>

                {/* Animated packets returning from sources to AI Agent during Step 2 */}
                {activeStep === 2 && greenFlow && (
                  <div
                    className="absolute w-3 h-3 rounded-full bg-emerald-300 shadow-lg shadow-emerald-400/70 animate-travel-dot-rtl"
                    style={{ top: '32px' }}
                  />
                )}
                {activeStep === 2 && (
                  <div
                    className="absolute w-3 h-3 rounded-full bg-blue-300 shadow-lg shadow-blue-400/70 animate-travel-dot-rtl"
                    style={{ top: '138px' }}
                  />
                )}
              </div>
              <div className="lg:hidden text-xs font-mono text-[#94A3B8]">▼</div>
            </div>

            {/* ── 3. RIGHT-CENTER: TWO DATA SOURCES (STACKED) ── */}
            <div className="lg:w-[24%] flex-shrink-0 flex flex-col space-y-6">
              {/* Top Source: UCP Registry */}
              <div
                className={`p-5 rounded-2xl border-2 transition-all duration-500 ${
                  greenFlow
                    ? 'bg-emerald-950/25 border-emerald-500 shadow-lg shadow-emerald-500/15'
                    : 'bg-slate-950/80 border-slate-700'
                } ${activeStep === 2 ? (greenFlow ? 'ring-4 ring-emerald-500/30' : 'ring-2 ring-slate-500') : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Globe className={`w-5 h-5 ${greenFlow ? 'text-emerald-400' : 'text-[#94A3B8]'}`} />
                    <span className="text-sm font-bold text-white">UCP Registry</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    greenFlow ? 'bg-emerald-900/70 text-emerald-300' : 'bg-slate-800 text-[#94A3B8]'
                  }`}>
                    {greenFlow ? 'Live' : 'Empty'}
                  </span>
                </div>
                <div className={`text-xs font-mono p-2.5 rounded-xl border ${
                  greenFlow
                    ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300'
                    : 'bg-slate-900 border-slate-700 text-[#94A3B8]'
                }`}>
                  {greenFlow
                    ? '✓ parda.com/.well-known/ucp.json'
                    : '— No SMB catalog indexed'}
                </div>
              </div>

              {/* Bottom Source: Proprietary Deal Data */}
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

            {/* ── CONNECTOR: UCP REGISTRY ◀─── SMB STORE ── */}
            <div className="lg:w-[7%] flex-shrink-0 flex items-center justify-center py-3 lg:py-0 lg:mb-[136px]">
              <div className="relative w-full flex items-center">
                <ArrowLeft className={`w-4 h-4 flex-shrink-0 -mr-2 z-10 transition-colors duration-500 ${
                  greenFlow ? 'text-emerald-400' : 'text-[#94A3B8]'
                }`} />
                <div
                  className={`h-1 w-full transition-colors duration-500 ${
                    greenFlow ? 'bg-emerald-500 shadow-sm shadow-emerald-500/50' : 'bg-slate-600'
                  }`}
                />
                {activeStep === 2 && greenFlow && (
                  <div className="absolute right-0 w-3 h-3 rounded-full bg-emerald-300 shadow-lg shadow-emerald-400/60 animate-travel-dot-rtl" />
                )}
              </div>
            </div>

            {/* ── 4. FAR RIGHT: SMB STORE (ParDa) ── */}
            <div className="lg:w-[14%] flex-shrink-0 flex flex-col justify-center">
              <div className="lg:mb-[136px]">
                <div
                  className={`w-full p-4 rounded-2xl border-2 transition-all duration-500 text-center space-y-2 ${
                    greenFlow
                      ? 'bg-emerald-950/30 border-emerald-500 shadow-lg shadow-emerald-500/15'
                      : 'bg-slate-950/80 border-slate-700'
                  } ${activeStep === 2 && greenFlow ? 'ring-4 ring-emerald-500/30' : ''}`}
                >
                  <div className={`w-11 h-11 mx-auto rounded-xl flex items-center justify-center border ${
                    greenFlow
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400'
                      : 'bg-slate-800 border-slate-600 text-[#94A3B8]'
                  }`}>
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">SMB Store</div>
                    <div className="text-xs font-mono text-[#94A3B8]">ParDa</div>
                  </div>
                  <div className={`inline-flex items-center space-x-1 text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                    greenFlow
                      ? 'bg-emerald-900/70 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-800 text-[#94A3B8] border border-slate-600'
                  }`}>
                    {greenFlow ? (
                      <><CheckCircle2 className="w-3 h-3" /><span>Opted In</span></>
                    ) : (
                      <><XCircle className="w-3 h-3" /><span>Not Opted In</span></>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
