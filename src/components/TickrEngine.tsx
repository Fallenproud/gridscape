import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Search, 
  FileText, 
  Clock, 
  DollarSign, 
  PieChart, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldAlert, 
  RefreshCw,
  BarChart2
} from 'lucide-react';
import { TickrReport } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

import { saveAsset } from '../utils/storage';

export const TickrEngine: React.FC = () => {
  const [tickerInput, setTickerInput] = useState('AAPL');
  const [activeReport, setActiveReport] = useState<TickrReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [customFocusQuery, setCustomFocusQuery] = useState('');

  const quickTickers = ['AAPL', 'NVDA', 'TSLA', 'GOOGL', 'MSFT', 'AMZN'];

  const fetchReport = async (symbolToFetch: string, focusQuery?: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/tickr/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticker: symbolToFetch, query: focusQuery }),
      });
      const data = await res.json();
      if (!data.error) {
        setActiveReport(data);
        // Auto-persist into User Storage Engine
        saveAsset({
          title: `${data.symbol} - ${data.companyName} Financial Report`,
          engine: 'tickr',
          type: 'report',
          folder: 'TICKR++ Reports',
          tags: [data.symbol, 'SEC 10-K', 'Financial Research'],
          content: `# ${data.symbol} - ${data.companyName} Financial Research Report\nPrice: ${data.stockPrice} (${data.priceChange}) | Market Cap: ${data.marketCap}\nRecommendation: ${data.recommendation}\n\n## Executive Summary\n${data.summary}\n\n## Key SEC Filing Insights\n${data.secFilings.map(f => `- **${f.type} (${f.period})**: ${f.headline}\n  _${f.keyExtract}_`).join('\n')}\n\n## Bull Case\n${data.bullBearCase.bull.map(b => `- ${b}`).join('\n')}\n\n## Bear Case\n${data.bullBearCase.bear.map(b => `- ${b}`).join('\n')}\n`
        });
      }
    } catch (err) {
      console.error('Failed to fetch TICKR report', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport('AAPL');
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tickerInput.trim()) return;
    fetchReport(tickerInput, customFocusQuery);
  };

  const copyMarkdownReport = () => {
    if (!activeReport) return;
    const markdown = `# ${activeReport.symbol} - ${activeReport.companyName} Financial Research Report
Price: ${activeReport.stockPrice} (${activeReport.priceChange}) | Market Cap: ${activeReport.marketCap}
Recommendation: ${activeReport.recommendation}

## Executive Summary
${activeReport.summary}

## Key SEC Filing Insights
${activeReport.secFilings.map(f => `- **${f.type} (${f.period})**: ${f.headline}\n  _${f.keyExtract}_`).join('\n')}

## Bull Case
${activeReport.bullBearCase.bull.map(b => `- ${b}`).join('\n')}

## Bear Case
${activeReport.bullBearCase.bear.map(b => `- ${b}`).join('\n')}
`;
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-4 md:p-8 font-sans overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-6 pt-2 pb-16">
        
        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-blue-400 font-mono text-xs mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>ANTIGRAVITY AUTONOMOUS FINANCIAL RESEARCH AGENT</span>
            </div>
            <h1 className="text-3xl font-black font-tomorrow text-white">
              TICKR<span className="text-blue-500">++</span>
            </h1>
          </div>

          {/* Quick Tickers */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-neutral-400 mr-1">Quick Benchmarks:</span>
            {quickTickers.map(t => (
              <button
                key={t}
                onClick={() => {
                  setTickerInput(t);
                  fetchReport(t);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeReport?.symbol === t 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-700 hover:text-white'
                }`}
              >
                ${t}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Custom Query Control */}
        <form onSubmit={handleSearchSubmit} className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl flex flex-col md:flex-row gap-3">
          <div className="flex-1 flex items-center bg-black border border-neutral-800 rounded-xl px-4 py-2">
            <Search className="w-4 h-4 text-neutral-500 mr-2 shrink-0" />
            <input
              type="text"
              value={tickerInput}
              onChange={(e) => setTickerInput(e.target.value)}
              placeholder="Enter Stock Ticker or Company Name (e.g. AAPL, NVDA, TSLA)..."
              className="bg-transparent border-none text-white outline-none font-mono text-sm w-full"
            />
          </div>

          <div className="flex-1 flex items-center bg-black border border-neutral-800 rounded-xl px-4 py-2">
            <input
              type="text"
              value={customFocusQuery}
              onChange={(e) => setCustomFocusQuery(e.target.value)}
              placeholder="Optional focus: (e.g. AI chips margin, Services revenue)..."
              className="bg-transparent border-none text-neutral-300 outline-none text-xs w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 text-white font-mono font-bold text-xs px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Gathering SEC Filings...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Analyze Ticker</span>
              </>
            )}
          </button>
        </form>

        {/* Report Content */}
        {activeReport ? (
          <div className="space-y-6">
            
            {/* Overview Banner */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl font-black font-tomorrow text-white">
                    {activeReport.companyName}
                  </h2>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 bg-blue-950 text-blue-400 border border-blue-800 rounded-lg">
                    ${activeReport.symbol}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2 font-mono text-xs text-neutral-400">
                  <span>Market Cap: <strong className="text-neutral-200">{activeReport.marketCap}</strong></span>
                  <span>•</span>
                  <span>Recommendation: <strong className="text-emerald-400 font-bold">{activeReport.recommendation}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-3xl font-bold font-mono text-white">
                    {activeReport.stockPrice}
                  </div>
                  <div className={`flex items-center justify-end text-xs font-mono font-bold mt-0.5 ${
                    activeReport.priceChange.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {activeReport.priceChange.startsWith('+') ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                    <span>{activeReport.priceChange}</span>
                  </div>
                </div>

                <button
                  onClick={copyMarkdownReport}
                  className="p-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white rounded-xl border border-neutral-700 transition-colors cursor-pointer flex items-center gap-2 font-mono text-xs"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Report'}</span>
                </button>
              </div>
            </div>

            {/* Antigravity Reasoning Timeline */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>ANTIGRAVITY MULTI-STEP REASONING TIMELINE</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  Total Agent Execution: 1.6s
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {activeReport.reasoningTimeline.map((step) => (
                  <div key={step.step} className="bg-neutral-950 border border-neutral-800/80 p-3.5 rounded-xl text-xs space-y-1">
                    <div className="flex items-center justify-between text-neutral-400 font-mono text-[10px]">
                      <span>STEP 0{step.step}</span>
                      <span className="text-blue-400">{step.durationMs}ms</span>
                    </div>
                    <div className="font-bold text-white text-xs">{step.title}</div>
                    <p className="text-neutral-400 text-[11px] leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Executive Summary & Metrics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Summary & SEC Filings */}
              <div className="lg:col-span-2 space-y-6">
                
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
                  <h3 className="font-bold font-tomorrow text-lg text-white mb-3">
                    Executive Research Summary
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                    {activeReport.summary}
                  </p>
                </div>

                {/* SEC Filings Extract */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <h3 className="font-bold font-tomorrow text-lg text-white">
                      SEC Filing Key Extracts (10-K & 10-Q)
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {activeReport.secFilings.map((filing, idx) => (
                      <div key={idx} className="bg-neutral-950 border border-neutral-800 p-4 rounded-xl text-xs space-y-2">
                        <div className="flex items-center justify-between font-mono">
                          <span className="px-2 py-0.5 bg-blue-900/60 text-blue-300 rounded font-bold">
                            {filing.type}
                          </span>
                          <span className="text-neutral-400">{filing.period}</span>
                        </div>
                        <div className="font-bold text-white text-sm">
                          {filing.headline}
                        </div>
                        <p className="text-neutral-400 text-xs italic bg-neutral-900 p-2.5 rounded border border-neutral-800">
                          "{filing.keyExtract}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Financial Metrics & Financial Ratios */}
              <div className="space-y-6">
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold font-tomorrow text-lg text-white flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    Financial Ratios
                  </h3>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex justify-between items-center p-2.5 bg-neutral-950 rounded-lg border border-neutral-800">
                      <span className="text-neutral-400">P/E Ratio</span>
                      <span className="font-bold text-white">{activeReport.financialMetrics.peRatio}</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 bg-neutral-950 rounded-lg border border-neutral-800">
                      <span className="text-neutral-400">Revenue Growth YoY</span>
                      <span className="font-bold text-emerald-400">{activeReport.financialMetrics.revenueGrowth}</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 bg-neutral-950 rounded-lg border border-neutral-800">
                      <span className="text-neutral-400">Gross Margin</span>
                      <span className="font-bold text-white">{activeReport.financialMetrics.grossMargin}</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 bg-neutral-950 rounded-lg border border-neutral-800">
                      <span className="text-neutral-400">Free Cash Flow</span>
                      <span className="font-bold text-blue-400">{activeReport.financialMetrics.freeCashFlow}</span>
                    </div>
                    <div className="flex justify-between items-center p-2.5 bg-neutral-950 rounded-lg border border-neutral-800">
                      <span className="text-neutral-400">Debt to Equity</span>
                      <span className="font-bold text-white">{activeReport.financialMetrics.debtToEquity}</span>
                    </div>
                  </div>
                </div>

                {/* Bull vs Bear Case */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold font-tomorrow text-lg text-white">
                    Valuation Case
                  </h3>

                  <div className="space-y-3">
                    <div className="bg-emerald-950/40 border border-emerald-800/60 p-3 rounded-xl text-xs space-y-1">
                      <div className="font-bold text-emerald-400 font-mono">BULL CASE</div>
                      <ul className="list-disc list-inside text-neutral-300 space-y-1 mt-1">
                        {activeReport.bullBearCase.bull.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-rose-950/40 border border-rose-800/60 p-3 rounded-xl text-xs space-y-1">
                      <div className="font-bold text-rose-400 font-mono">BEAR CASE</div>
                      <ul className="list-disc list-inside text-neutral-300 space-y-1 mt-1">
                        {activeReport.bullBearCase.bear.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Historical Revenue Chart */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-white font-bold font-tomorrow text-lg">
                  <BarChart2 className="w-5 h-5 text-blue-400" />
                  <span>Quarterly Financial Growth Trend ($ Billions)</span>
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activeReport.historicalData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                    <XAxis dataKey="date" stroke="#737373" fontSize={12} />
                    <YAxis stroke="#737373" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#171717', borderColor: '#404040', borderRadius: '8px', color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        ) : null}

      </div>
    </div>
  );
};
