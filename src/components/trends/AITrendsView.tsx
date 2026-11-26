import React, { useState } from 'react';
import { useSimulator } from '../../context/SimulatorContext';
import {
  Sparkles,
  ChevronDown,
  Calendar,
  ShoppingBag,
  Layers,
  Bot,
  Filter,
  TrendingUp,
  Globe,
  X
} from 'lucide-react';

// Extended trend data for a richer table
const EXTENDED_TRENDS = [
  {
    id: 'trend-1',
    query: "Women's Handcrafted Leather Bags",
    volume: '25K+',
    growth: '+85%',
    started: 'yesterday',
    isActive: true,
    sparklinePoints: [30, 32, 35, 40, 48, 75, 95],
    categoryBreakdown: [
      { category: 'Tote & Shopper Bags', percentage: 46, queryCount: '11.5K' },
      { category: 'Crossbody & Flap Bags', percentage: 31, queryCount: '7.7K' },
      { category: 'Shoulder & Hobo Bags', percentage: 15, queryCount: '3.7K' },
      { category: 'Small Leather Clutches', percentage: 8, queryCount: '2.0K' }
    ],
    agentSummary: "AI shoppers actively specify genuine full-grain leather under $200 with artisan craftsmanship. High conversion alignment with ParDa Italian Leather Tote."
  },
  {
    id: 'trend-2',
    query: 'Minimalist Crossbody Bag under $200',
    volume: '18K+',
    growth: '+120%',
    started: '2 days ago',
    isActive: true,
    sparklinePoints: [20, 25, 28, 45, 60, 85, 100],
    categoryBreakdown: [
      { category: 'Pebble Leather Crossbody', percentage: 52, queryCount: '9.3K' },
      { category: 'Compact Phone & Card Bags', percentage: 28, queryCount: '5.0K' },
      { category: 'Convertible Strap Bags', percentage: 20, queryCount: '3.6K' }
    ],
    agentSummary: "Queries surge for water-resistant, durable everyday carry bags. Direct match with ParDa Minimalist City Crossbody."
  },
  {
    id: 'trend-3',
    query: 'Full-Grain Tuscan Leather Totes',
    volume: '12K+',
    growth: '+65%',
    started: '3 days ago',
    isActive: true,
    sparklinePoints: [40, 42, 45, 50, 62, 78, 88],
    categoryBreakdown: [
      { category: 'Vegetable-Tanned Totes', percentage: 58, queryCount: '7.0K' },
      { category: 'Unlined Work Totes', percentage: 27, queryCount: '3.2K' },
      { category: 'Zippered Travel Handbags', percentage: 15, queryCount: '1.8K' }
    ],
    agentSummary: "Shoppers asking LLMs for European artisan heritage brands without retail markups."
  },
  {
    id: 'trend-4',
    query: 'Slim RFID Leather Wallets',
    volume: '8K+',
    growth: '+40%',
    started: '4 days ago',
    isActive: true,
    sparklinePoints: [50, 48, 52, 55, 60, 68, 72],
    categoryBreakdown: [
      { category: 'Bifold Wallets', percentage: 60, queryCount: '4.8K' },
      { category: 'Card Holders', percentage: 30, queryCount: '2.4K' },
      { category: 'Coin & Key Wallets', percentage: 10, queryCount: '800' }
    ],
    agentSummary: "Gifting and accessory queries seeking slim profile and genuine chestnut leather."
  },
  {
    id: 'trend-5',
    query: 'Vegan Leather Shoulder Bag Gift',
    volume: '6K+',
    growth: '+55%',
    started: '5 days ago',
    isActive: true,
    sparklinePoints: [15, 18, 20, 30, 42, 55, 60],
    categoryBreakdown: [
      { category: 'Gift-Wrapped Sets', percentage: 44, queryCount: '2.6K' },
      { category: 'Vegan Pebble Leather', percentage: 36, queryCount: '2.2K' },
      { category: 'Under $100 Gift Bags', percentage: 20, queryCount: '1.2K' }
    ],
    agentSummary: "Holiday gifting surge for eco-friendly leather alternatives. Price sensitivity under $150 is dominant."
  },
  {
    id: 'trend-6',
    query: 'Artisan Leather Belt & Accessories',
    volume: '5K+',
    growth: '+33%',
    started: '6 days ago',
    isActive: false,
    sparklinePoints: [38, 40, 38, 42, 44, 46, 48],
    categoryBreakdown: [
      { category: 'Full-Grain Belts', percentage: 50, queryCount: '2.5K' },
      { category: 'Keyholders & Cardholders', percentage: 30, queryCount: '1.5K' },
      { category: 'Leather Bracelets', percentage: 20, queryCount: '1.0K' }
    ],
    agentSummary: "Accessory bundles are rising. Agents querying for matching belt + wallet sets from independent brands."
  },
];

type TrendItem = typeof EXTENDED_TRENDS[0];

export const AITrendsView: React.FC = () => {
  const { aiTrends } = useSimulator();
  const [selectedTrend, setSelectedTrend] = useState<TrendItem>(EXTENDED_TRENDS[0]);
  const [panelOpen, setPanelOpen] = useState(true);

  // Mini sparkline for table rows
  const renderSparkline = (points: number[], isSelected: boolean = false) => {
    const max = Math.max(...points);
    const min = Math.min(...points);
    const range = max - min || 1;
    const width = 100;
    const height = 32;

    const svgPoints = points
      .map((p, i) => {
        const x = (i / (points.length - 1)) * width;
        const y = height - ((p - min) / range) * (height - 8) - 4;
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <svg className="w-24 h-8 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={isSelected ? '#059669' : '#10B981'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={svgPoints}
        />
      </svg>
    );
  };

  // Large chart for the detail panel
  const renderLargeSparkline = (points: number[]) => {
    const max = Math.max(...points);
    const min = Math.min(...points);
    const range = max - min || 1;
    const width = 340;
    const height = 120;

    const linePoints = points.map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / range) * (height - 28) - 14;
      return { x, y };
    });

    const polylineStr = linePoints.map(pt => `${pt.x},${pt.y}`).join(' ');
    const areaStr = `0,${height} ` + polylineStr + ` ${width},${height}`;

    return (
      <div className="relative w-full h-32 my-2 bg-white rounded-xl p-2 border border-gray-100 overflow-hidden">
        <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          {[30, 70].map(y => (
            <line key={y} x1="0" y1={y} x2={width} y2={y} stroke="#E5E7EB" strokeDasharray="3 3" />
          ))}
          <polygon fill="url(#trendGrad)" points={areaStr} />
          <polyline fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={polylineStr} />
          {linePoints.length > 0 && (
            <circle cx={linePoints[linePoints.length - 1].x} cy={linePoints[linePoints.length - 1].y} r="4.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          )}
        </svg>
        <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1 px-1">
          <span>7 days ago</span><span>now</span>
        </div>
      </div>
    );
  };

  const handleRowClick = (trend: TrendItem) => {
    setSelectedTrend(trend);
    setPanelOpen(true);
  };

  return (
    <div className="flex h-full w-full bg-white text-gray-900 font-sans select-none overflow-hidden">
      {/* Left main panel */}
      <div className={`flex flex-col overflow-hidden transition-all duration-300 ${panelOpen ? 'flex-1' : 'w-full'}`}>
        {/* Header */}
        <div className="px-8 pt-7 pb-5 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
          <div>
            <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-cf-orange mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Shopping Intelligence</span>
            </div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">AI Shopping Trends</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Aggregated query demand from AI shopping agents — ChatGPT, Claude, Perplexity
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs flex-shrink-0">
            {[
              { icon: Globe, label: 'United States' },
              { icon: Calendar, label: 'Past 7 days' },
              { icon: ShoppingBag, label: 'Shopping' },
              { icon: Filter, label: 'By volume' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full text-gray-700 font-medium cursor-pointer hover:bg-gray-100 transition shadow-sm">
                <Icon className="w-3.5 h-3.5 text-gray-400" />
                <span>{label}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-left text-sm font-sans">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="border-b border-gray-200 text-gray-500 text-xs font-semibold">
                <th className="py-3 pl-8 pr-3 w-8"></th>
                <th className="py-3 px-3">AI Search Query</th>
                <th className="py-3 px-3">Search Volume</th>
                <th className="py-3 px-3">Started</th>
                <th className="py-3 pl-3 pr-8 text-right">Past 7 days</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {EXTENDED_TRENDS.map((trend, idx) => {
                const isSelected = selectedTrend.id === trend.id;
                return (
                  <tr
                    key={trend.id}
                    onClick={() => handleRowClick(trend)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-emerald-50 border-l-4 border-emerald-600'
                        : 'hover:bg-gray-50 border-l-4 border-transparent'
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="py-4 pl-7 pr-3">
                      <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-2 h-2 bg-white rounded-sm" />}
                      </div>
                    </td>

                    {/* Query */}
                    <td className="py-4 px-3">
                      <span className="text-sm font-semibold text-gray-900">{trend.query}</span>
                    </td>

                    {/* Volume */}
                    <td className="py-4 px-3 font-mono">
                      <div className="text-sm font-bold text-gray-900">{trend.volume}</div>
                      <div className="text-xs text-emerald-600 font-bold">{trend.growth}</div>
                    </td>

                    {/* Started */}
                    <td className="py-4 px-3">
                      <div className="text-xs text-gray-600 font-medium">{trend.started}</div>
                      <div className={`text-[11px] font-bold flex items-center space-x-1 mt-0.5 ${trend.isActive ? 'text-emerald-600' : 'text-gray-400'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${trend.isActive ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                        <span>{trend.isActive ? 'Active' : 'Cooling'}</span>
                      </div>
                    </td>

                    {/* Sparkline */}
                    <td className="py-4 pl-3 pr-7 text-right">
                      <div className="flex justify-end">
                        {renderSparkline(trend.sparklinePoints, isSelected)}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Pagination bar */}
          <div className="px-8 py-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-2">
              <span>Rows per page:</span>
              <select className="border border-gray-300 rounded px-2 py-1 text-xs text-gray-700 bg-white">
                <option>25</option>
              </select>
            </div>
            <span>1–{EXTENDED_TRENDS.length} of {EXTENDED_TRENDS.length}</span>
          </div>
        </div>
      </div>

      {/* Right detail panel */}
      {panelOpen && (
        <div className="w-80 xl:w-96 border-l border-gray-200 bg-gray-50 flex flex-col overflow-hidden flex-shrink-0">
          {/* Panel header */}
          <div className="px-6 pt-6 pb-4 border-b border-gray-200 flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-extrabold text-gray-900 leading-tight truncate">
                {selectedTrend.query}
              </h2>
              <span className="text-xs bg-white border border-gray-200 text-gray-700 px-2.5 py-0.5 rounded-full font-mono font-bold shadow-sm mt-1.5 inline-block">
                {selectedTrend.volume} queries
              </span>
            </div>
            <button onClick={() => setPanelOpen(false)} className="ml-3 p-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition flex-shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {/* Large Chart */}
            <div>
              <div className="text-xs font-semibold text-gray-500 mb-1">Query Volume · 7 day trend</div>
              {renderLargeSparkline(selectedTrend.sparklinePoints)}
            </div>

            {/* Category Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-gray-700">
                <Layers className="w-4 h-4 text-cf-orange" />
                <span>Category Breakdown</span>
              </div>
              {selectedTrend.categoryBreakdown.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-gray-700">{item.category}</span>
                    <span className="font-mono text-gray-900 font-bold">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-gray-400 font-mono">{item.queryCount} queries</div>
                </div>
              ))}
            </div>

            {/* AI Pattern Summary */}
            <div className="p-4 bg-white border border-gray-200 rounded-xl text-xs text-gray-700 space-y-2 shadow-sm">
              <div className="font-bold text-gray-900 flex items-center space-x-1.5">
                <Bot className="w-4 h-4 text-cf-blue" />
                <span>AI Shopper Pattern</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{selectedTrend.agentSummary}</p>
            </div>

            {/* Growth badge */}
            <div className="flex items-center space-x-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
              <TrendingUp className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-emerald-700">{selectedTrend.growth} </span>
                <span className="text-emerald-600">growth since last week</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
