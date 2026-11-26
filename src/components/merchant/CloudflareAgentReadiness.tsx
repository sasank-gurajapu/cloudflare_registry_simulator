import React, { useState } from 'react';
import { useSimulator } from '../../context/SimulatorContext';
import {
  Bot,
  Sparkles,
  TrendingUp,
  ArrowRight,
  Radio,
  AlertCircle,
  CheckCircle2,
  Wrench,
  BarChart3
} from 'lucide-react';

export const CloudflareAgentReadiness: React.FC = () => {
  const {
    isOptedIn,
    toggleOptIn,
    catalogFixed,
    fixCatalogProducts,
    metrics,
    setActiveTab
  } = useSimulator();

  const [showFixDetails, setShowFixDetails] = useState(false);

  // Dummy 7-day visits/queries trend points
  const chartPoints = [42, 58, 51, 74, 89, 112, 146];
  const width = 420;
  const height = 110;
  const max = Math.max(...chartPoints);
  const min = Math.min(...chartPoints);
  const range = max - min || 1;
  const pts = chartPoints.map((v, i) => ({
    x: (i / (chartPoints.length - 1)) * width,
    y: height - ((v - min) / range) * (height - 24) - 12
  }));
  const polylineStr = pts.map(p => `${p.x},${p.y}`).join(' ');
  const areaStr = `0,${height} ${polylineStr} ${width},${height}`;

  return (
    <div className="flex-1 overflow-y-auto p-8 lg:p-10 bg-white font-sans text-gray-800 select-none">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Header & Main Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <div className="flex items-center space-x-2 text-xs text-gray-500 font-semibold mb-1">
              <span>Agent Readiness & Optimization</span>
              <span>/</span>
              <span className="text-cf-orange font-bold">UCP Registry</span>
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              AI Agent Discovery & Registry
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Opt-in to be actively discovered by AI agents.
            </p>
          </div>

          {/* Global Opt-In Switch */}
          <div className="flex items-center space-x-3.5 bg-gray-50 border border-gray-200 px-5 py-3 rounded-2xl shadow-xs self-start sm:self-auto">
            <div className="text-right">
              <div className="text-sm font-bold text-gray-900">
                {isOptedIn ? 'AI Discovery: ACTIVE' : 'AI Discovery: OFF'}
              </div>
              <div className="text-xs text-gray-500">
                {isOptedIn ? 'ParDa listed in UCP format' : 'Store not indexed by AI agents'}
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isOptedIn}
              onClick={() => toggleOptIn()}
              className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                isOptedIn ? 'bg-cf-orange' : 'bg-gray-300'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  isOptedIn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* STATE 1: WHEN TOGGLED OFF */}
        {!isOptedIn ? (
          <div className="flex flex-col items-center justify-center py-20 text-center max-w-xl mx-auto space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-orange-50 border border-orange-200 text-cf-orange flex items-center justify-center shadow-xs">
              <Bot className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">
                AI Agent Discovery is currently OFF
              </h2>
              <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                Opt-in to convert your product catalog into Universal Commerce Protocol (UCP) format and get actively discovered by AI shopping assistants.
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleOptIn(true)}
              className="px-6 py-3 bg-cf-orange hover:bg-cf-darkOrange text-white text-sm font-bold rounded-xl shadow-md transition transform active:scale-95 cursor-pointer flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Opt-in to be Discovered by AI Agents</span>
            </button>
          </div>
        ) : (
          /* STATE 2: WHEN TOGGLED ON */
          <div className="space-y-6 animate-fade-in">
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* KPI 1: AI Referral Visits */}
              <div className="p-5 bg-white border border-gray-200 rounded-2xl shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">AI Referral Visits</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center">
                    <TrendingUp className="w-3 h-3 mr-0.5" /> +18%
                  </span>
                </div>
                <div className="text-3xl font-extrabold text-gray-900">
                  {metrics.uniqueVisitors}
                </div>
                <div className="text-xs text-gray-400">
                  Direct shoppers referred via AI agents
                </div>
              </div>

              {/* KPI 2: Agent Queries Today */}
              <div className="p-5 bg-white border border-gray-200 rounded-2xl shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Agent Queries Today</span>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full flex items-center">
                    <Radio className="w-3 h-3 mr-0.5 animate-pulse" /> Live
                  </span>
                </div>
                <div className="text-3xl font-extrabold text-cf-blue font-mono">
                  {metrics.agentQueriesToday + 12}
                </div>
                <div className="text-xs text-gray-400">
                  ChatGPT, Claude & Perplexity lookups
                </div>
              </div>

              {/* KPI 3: Catalog Online (3/5 -> Click to reveal fix -> 5/5) */}
              <div
                onClick={() => !catalogFixed && setShowFixDetails(prev => !prev)}
                className={`p-5 bg-white rounded-2xl shadow-xs space-y-2 border transition relative ${
                  !catalogFixed
                    ? 'border-amber-300 hover:border-cf-orange cursor-pointer ring-1 ring-amber-200/70'
                    : 'border-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Catalog Online
                  </span>

                  {!catalogFixed ? (
                    <span className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      <span className="w-4 h-4 rounded-full bg-cf-orange text-white text-[10px] font-extrabold flex items-center justify-center">
                        1
                      </span>
                      <span>Fix Needed</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Fixed 5/5</span>
                    </span>
                  )}
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-extrabold text-gray-900">
                    {catalogFixed ? '5 / 5' : '3 / 5'}
                  </span>
                  <span className="text-sm font-medium text-gray-500">Products</span>
                </div>

                <div className="text-xs text-gray-500">
                  {catalogFixed ? (
                    <span className="text-emerald-600 font-medium">All 5 products synced to UCP Registry</span>
                  ) : (
                    <span className="text-amber-700 font-medium underline decoration-amber-300">
                      Click to inspect 2 product pages needing AI fix
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Expandable One-Click Fix Action Panel */}
            {!catalogFixed && showFixDetails && (
              <div className="p-6 bg-amber-50/70 border border-amber-200 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in">
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2 text-sm font-bold text-gray-900">
                    <AlertCircle className="w-4 h-4 text-cf-orange" />
                    <span>2 of 5 product pages need a schema fix to be AI-friendly</span>
                  </div>
                  <p className="text-xs text-gray-600 max-w-2xl leading-relaxed">
                    Pages <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200 text-gray-800">/products/florentine-satchel</code> and{' '}
                    <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200 text-gray-800">/products/weekender-duffel</code> are missing structured UCP pricing & stock tags. Apply the one-click edge fix to list your full 5/5 catalog.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    fixCatalogProducts();
                    setShowFixDetails(false);
                  }}
                  className="px-5 py-2.5 bg-cf-orange hover:bg-cf-darkOrange text-white rounded-xl text-xs font-bold shadow-sm transition cursor-pointer flex items-center space-x-2 whitespace-nowrap self-start md:self-auto"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Implement Fix to Sync More Products</span>
                </button>
              </div>
            )}

            {/* Traffic Distribution + Dummy Visits Graph */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left (6 cols): Traffic Distribution by AI Assistant */}
              <div className="lg:col-span-6 p-6 bg-white border border-gray-200 rounded-2xl shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-cf-blue" />
                    <span>Traffic Distribution by AI Assistant</span>
                  </h3>
                  <span className="text-xs text-gray-400 font-mono">Last 7 days</span>
                </div>

                <div className="space-y-4 pt-1">
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-gray-700">ChatGPT (OpenAI)</span>
                      <span className="text-gray-900 font-bold">65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-gray-700">Claude (Anthropic)</span>
                      <span className="text-gray-900 font-bold">22%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-cf-orange h-2 rounded-full" style={{ width: '22%' }}></div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-gray-700">Perplexity AI</span>
                      <span className="text-gray-900 font-bold">13%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-cf-blue h-2 rounded-full" style={{ width: '13%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right (6 cols): Dummy AI Referral Visits Graph */}
              <div className="lg:col-span-6 p-6 bg-white border border-gray-200 rounded-2xl shadow-xs flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-gray-900 flex items-center space-x-2">
                      <BarChart3 className="w-4 h-4 text-cf-orange" />
                      <span>AI Discovery Traffic</span>
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">Daily shopper referrals from UCP lookups</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                    +34% vs last week
                  </span>
                </div>

                <div className="relative w-full h-36 bg-gray-50/70 rounded-xl p-3 border border-gray-100">
                  <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="cfOrangeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F38020" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#F38020" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="30" x2={width} y2="30" stroke="#E5E7EB" strokeDasharray="3 3" />
                    <line x1="0" y1="70" x2={width} y2="70" stroke="#E5E7EB" strokeDasharray="3 3" />
                    <polygon fill="url(#cfOrangeGrad)" points={areaStr} />
                    <polyline
                      fill="none"
                      stroke="#F38020"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={polylineStr}
                    />
                    {pts.map((pt, i) => (
                      <circle key={i} cx={pt.x} cy={pt.y} r="3.5" fill="#F38020" stroke="#FFFFFF" strokeWidth="1.5" />
                    ))}
                  </svg>
                </div>

                <div className="flex justify-between text-[11px] font-mono text-gray-400 px-1">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Today</span>
                </div>
              </div>
            </div>

            {/* Dedicated Explore AI Trends Callout */}
            <div className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-cf-orange">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Pro Plan Insights</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  Explore AI Shopping Trends
                </h3>
                <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                  Understand what customers are searching on AI these days and improve your business. Subscribe to the Pro plan to unlock full category insights.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('trends')}
                className="px-5 py-2.5 bg-cf-orange hover:bg-cf-darkOrange text-white rounded-xl text-xs font-bold shadow transition cursor-pointer flex items-center space-x-2 whitespace-nowrap self-start sm:self-auto"
              >
                <span>Explore AI Trends</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
