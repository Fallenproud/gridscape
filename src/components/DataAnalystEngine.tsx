import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Upload, 
  Database, 
  Sparkles, 
  FileSpreadsheet, 
  Code2, 
  Check, 
  Copy, 
  TrendingUp, 
  Search,
  Terminal,
  RefreshCw
} from 'lucide-react';
import { DataAnalystResult } from '../types';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { saveAsset } from '../utils/storage';

export const DataAnalystEngine: React.FC = () => {
  const [activeDataset, setActiveDataset] = useState<string>('E-commerce Sales & Conversion');
  const [userQuery, setUserQuery] = useState('What are the key revenue drivers, monthly user trends, and CAC efficiency?');
  const [csvContent, setCsvContent] = useState<string>('');
  const [result, setResult] = useState<DataAnalystResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const presetDatasets = [
    { name: 'E-commerce Sales & Conversion', desc: '1,250 order transactions, traffic attribution & CAC' },
    { name: 'SaaS Churn & Cohort Retention', desc: 'Monthly recurring revenue, churn rate & user retention' },
    { name: 'Marketing Attribution & ROI', desc: 'Ad spend across Google, Meta, TikTok & organic conversion' }
  ];

  const runAnalysis = async (datasetName: string, queryStr: string, csvText?: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/analyst/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          datasetName,
          query: queryStr,
          csvData: csvText
        }),
      });
      const data = await res.json();
      if (!data.error) {
        setResult(data);
        saveAsset({
          title: `${datasetName} - Analytics Report`,
          engine: 'data-analyst',
          type: 'analytics',
          folder: 'Data Analytics',
          tags: [datasetName, 'Pandas SQL', 'Data Insights'],
          content: `# ${datasetName} - Analytics Report\nQuery: ${queryStr}\n\n## Executive Summary\n${data.summary}\n\n## Agent Execution Logs\n${data.executionLogs.map((l: string) => `- ${l}`).join('\n')}\n\n## Generated Python Code\n\`\`\`python\n${data.pythonCodeSnippet}\n\`\`\`\n`
        });
      }
    } catch (err) {
      console.error('Data analyst error', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis(activeDataset, userQuery);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setCsvContent(text);
      setActiveDataset(file.name);
      runAnalysis(file.name, userQuery, text);
    };
    reader.readAsText(file);
  };

  const copyCode = () => {
    if (!result?.pythonCodeSnippet) return;
    navigator.clipboard.writeText(result.pythonCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-4 md:p-8 font-sans overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-6 pt-2 pb-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-purple-400 font-mono text-xs mb-1">
              <BarChart3 className="w-4 h-4" />
              <span>GEMINI MANAGED DATA ANALYST ENGINE</span>
            </div>
            <h1 className="text-3xl font-black font-tomorrow text-white">
              AI Data <span className="text-purple-500">Analyst</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 bg-neutral-900 border border-neutral-800 p-2 rounded-xl">
            <Database className="w-4 h-4 text-purple-400" />
            <span>Active Dataset: <strong className="text-white">{activeDataset}</strong></span>
          </div>
        </div>

        {/* Datasets Selection & File Upload */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {presetDatasets.map((ds) => (
              <button
                key={ds.name}
                onClick={() => {
                  setActiveDataset(ds.name);
                  setCsvContent('');
                  runAnalysis(ds.name, userQuery);
                }}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  activeDataset === ds.name 
                    ? 'border-purple-500 bg-neutral-900 shadow-lg' 
                    : 'border-neutral-800 bg-neutral-950/60 hover:bg-neutral-900/60 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold font-tomorrow text-white mb-1">
                  <FileSpreadsheet className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="truncate">{ds.name}</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-tight">
                  {ds.desc}
                </p>
              </button>
            ))}
          </div>

          {/* Upload Button */}
          <label className="border-2 border-dashed border-neutral-800 hover:border-purple-500 bg-neutral-900/40 p-3.5 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors text-center group">
            <Upload className="w-5 h-5 text-neutral-400 group-hover:text-purple-400 mb-1 transition-colors" />
            <span className="text-xs font-mono font-bold text-neutral-300">Upload CSV</span>
            <span className="text-[10px] text-neutral-500">Drag & drop or browse</span>
            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        {/* Question Search Form */}
        <form onSubmit={(e) => { e.preventDefault(); runAnalysis(activeDataset, userQuery, csvContent); }} className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl flex flex-col md:flex-row gap-3">
          <div className="flex-1 flex items-center bg-black border border-neutral-800 rounded-xl px-4 py-2">
            <Search className="w-4 h-4 text-neutral-500 mr-2 shrink-0" />
            <input
              type="text"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder="Ask any natural language analytics question about this dataset..."
              className="bg-transparent border-none text-white outline-none font-sans text-sm w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-500 disabled:bg-neutral-800 text-white font-mono font-bold text-xs px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Autonomous Agent Running...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Run Analytics Agent</span>
              </>
            )}
          </button>
        </form>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            
            {/* Autonomous Execution Logs */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 mb-3">
                <Terminal className="w-4 h-4" />
                <span>AUTONOMOUS GEMINI MANAGED AGENT EXECUTION LOGS</span>
              </div>
              <div className="bg-black p-3.5 rounded-xl border border-neutral-800 font-mono text-xs space-y-1.5 text-neutral-300 max-h-36 overflow-y-auto">
                {result.autonomousLogs.map((log, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {result.kpis.map((kpi, idx) => (
                <div key={idx} className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-1">
                  <div className="text-xs font-mono text-neutral-400">
                    {kpi.label}
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold font-mono text-white">
                      {kpi.value}
                    </span>
                    {kpi.change && (
                      <span className={`text-xs font-mono font-bold ${
                        kpi.change.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {kpi.change}
                      </span>
                    )}
                  </div>
                  {kpi.description && (
                    <p className="text-[11px] text-neutral-500 pt-1 border-t border-neutral-800/80">
                      {kpi.description}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Chart Visualization */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold font-tomorrow text-lg text-white">
                  {result.chartSpec.title}
                </h3>
                <span className="font-mono text-xs px-2.5 py-1 bg-purple-950 text-purple-300 border border-purple-800 rounded-lg">
                  {result.chartSpec.type.toUpperCase()} CHART
                </span>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  {result.chartSpec.type === 'line' ? (
                    <LineChart data={result.chartSpec.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                      <XAxis dataKey={result.chartSpec.xAxisKey} stroke="#737373" fontSize={12} />
                      <YAxis stroke="#737373" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: '#171717', borderColor: '#404040', color: '#fff' }} />
                      <Legend />
                      <Line type="monotone" dataKey={result.chartSpec.dataKeys[0]} stroke="#a855f7" strokeWidth={2} />
                      {result.chartSpec.dataKeys[1] && (
                        <Line type="monotone" dataKey={result.chartSpec.dataKeys[1]} stroke="#3b82f6" strokeWidth={2} />
                      )}
                    </LineChart>
                  ) : (
                    <BarChart data={result.chartSpec.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                      <XAxis dataKey={result.chartSpec.xAxisKey} stroke="#737373" fontSize={12} />
                      <YAxis stroke="#737373" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: '#171717', borderColor: '#404040', color: '#fff' }} />
                      <Legend />
                      <Bar dataKey={result.chartSpec.dataKeys[0]} fill="#a855f7" radius={[4, 4, 0, 0]} />
                      {result.chartSpec.dataKeys[1] && (
                        <Bar dataKey={result.chartSpec.dataKeys[1]} fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      )}
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>

            {/* Key Insights & Code Snippet */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Strategic Insights */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold font-tomorrow text-lg text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Key Analytics Discoveries
                </h3>
                <div className="space-y-3">
                  {result.insights.map((insight, idx) => (
                    <div key={idx} className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-800 text-xs text-neutral-300 leading-relaxed flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Snippet */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold font-tomorrow text-lg text-white flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-purple-400" />
                    Python / Pandas Execution Script
                  </h3>
                  <button
                    onClick={copyCode}
                    className="p-1.5 text-xs text-neutral-400 hover:text-white bg-neutral-800 rounded border border-neutral-700 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <pre className="bg-black p-4 rounded-xl border border-neutral-800 font-mono text-xs text-purple-300 overflow-x-auto leading-relaxed">
                  {result.pythonCodeSnippet}
                </pre>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
