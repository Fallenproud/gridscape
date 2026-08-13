import React from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  Clapperboard, 
  LayoutGrid, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Zap,
  CheckCircle2,
  HardDrive
} from 'lucide-react';
import { EngineTab } from '../types';
import { motion } from 'motion/react';

interface HubLauncherProps {
  onSelectTab: (tab: EngineTab) => void;
}

export const HubLauncher: React.FC<HubLauncherProps> = ({ onSelectTab }) => {
  const choices = [
    {
      id: 'tickr' as EngineTab,
      title: 'TICKR++',
      subtitle: 'Autonomous Financial Research Agent',
      badge: 'Antigravity SEC Agent',
      accent: 'border-blue-500 hover:border-blue-400 bg-gradient-to-br from-neutral-900 via-neutral-900 to-blue-950/40',
      iconBg: 'bg-blue-600',
      icon: TrendingUp,
      description: 'Gathers SEC 10-K & 10-Q filings, processes multi-step valuation reasoning timelines, and generates interactive stock research reports.',
      highlights: [
        'SEC Filings 10-K & 10-Q ingestion',
        'Step-by-step reasoning timeline',
        'Interactive financial & stock price charts',
        'Bull / Bear valuation synthesis'
      ],
      sampleAction: 'Explore AAPL, NVDA, TSLA'
    },
    {
      id: 'data-analyst' as EngineTab,
      title: 'AI Data Analyst',
      subtitle: 'Interactive CSV & SQL Analytics',
      badge: 'Gemini Managed Agent',
      accent: 'border-purple-500 hover:border-purple-400 bg-gradient-to-br from-neutral-900 via-neutral-900 to-purple-950/40',
      iconBg: 'bg-purple-600',
      icon: BarChart3,
      description: 'Upload CSV datasets, ask questions in plain English, and let autonomous Gemini agents clean data, execute SQL aggregations, and plot insights.',
      highlights: [
        'Instant CSV drag-and-drop & preset datasets',
        'Autonomous pandas data cleaning logs',
        'Interactive Recharts metric visualizations',
        'Exportable python data scripts'
      ],
      sampleAction: 'Analyze E-commerce Sales'
    },
    {
      id: 'omni-studio' as EngineTab,
      title: 'Omni Product Studio',
      subtitle: 'Cinematic Vibe Reels & Image Frames',
      badge: 'Omni Flash + Nano Banana',
      accent: 'border-rose-500 hover:border-rose-400 bg-gradient-to-br from-neutral-900 via-neutral-900 to-rose-950/40',
      iconBg: 'bg-rose-600',
      icon: Clapperboard,
      description: 'Turn product photos into cinematic promo reels with Gemini Omni Flash & Nano Banana Flash Lite aesthetics, soundtracks, and shot storyboards.',
      highlights: [
        'Product photo upload & AI enhancements',
        '5 Vibe Presets (Tokyo Neon, Luxury, Nordic)',
        'Shot-by-shot video storyboard preview',
        'Audio track mood alignment'
      ],
      sampleAction: 'Create Vibe Reel'
    },
    {
      id: 'gridscape' as EngineTab,
      title: 'Gridscape Canvas',
      subtitle: 'Infinite Spatial Knowledge Engine',
      badge: 'Concept Mapping',
      accent: 'border-amber-500 hover:border-amber-400 bg-gradient-to-br from-neutral-900 via-neutral-900 to-amber-950/40',
      iconBg: 'bg-amber-500',
      icon: LayoutGrid,
      description: 'An infinite spatial canvas for exploring interconnected concepts using AI-generated markdown text nodes and editorial black-and-white photography.',
      highlights: [
        'Infinite 2D pan & zoom spatial canvas',
        'Branching concept link exploration',
        'Black & white editorial AI image generation',
        'Interactive minimap & version history'
      ],
      sampleAction: 'Open Spatial Canvas'
    },
    {
      id: 'storage' as EngineTab,
      title: 'User Asset Storage',
      titleHighlight: 'Library',
      subtitle: 'Organized Docs, Reports & Code Scaffolds',
      badge: 'Persistent Storage',
      accent: 'border-emerald-500 hover:border-emerald-400 bg-gradient-to-br from-neutral-900 via-neutral-900 to-emerald-950/40',
      iconBg: 'bg-emerald-600',
      icon: HardDrive,
      description: 'Structured folder library holding generated SEC financial reports, CSV data analytics, vibe reels, spatial concept nodes, and custom markdown/code documents.',
      highlights: [
        'Structured folder organization & tags',
        'Built-in text, doc & code scaffold editor',
        'Export library (Markdown, JSON, TXT)',
        'Storage migration paths (IndexedDB / Firestore)'
      ],
      sampleAction: 'Open Asset Library'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 font-sans overflow-y-auto">
      <div className="max-w-7xl mx-auto pt-4 pb-16">
        
        {/* Header Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-blue-400 font-mono text-xs mb-4 shadow-lg">
            <Sparkles className="w-3.5 h-3.5" />
            <span>5 AUTONOMOUS WORKSPACE ENGINES AVAILABLE</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black font-tomorrow tracking-tight text-white mb-4">
            ANTIGRAVITY <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-amber-400">STUDIO HUB</span>
          </h1>

          <p className="text-neutral-400 text-base md:text-lg leading-relaxed font-sans">
            Choose your action workspace below to begin. Each engine operates autonomously with specialized AI models, interactive visualizers, and dedicated endpoints.
          </p>
        </div>

        {/* 4 Choices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {choices.map((choice, index) => {
            const Icon = choice.icon;

            return (
              <motion.div
                key={choice.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                onClick={() => onSelectTab(choice.id)}
                className={`group relative rounded-2xl border p-6 md:p-8 cursor-pointer transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 ${choice.accent}`}
              >
                {/* Top Badge & Icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3.5 rounded-2xl ${choice.iconBg} text-white shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-neutral-950/80 border border-neutral-800 text-neutral-300">
                    {choice.badge}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold font-tomorrow text-white mb-1 group-hover:text-blue-300 transition-colors">
                  {choice.title}
                </h3>
                <p className="text-xs font-mono text-neutral-400 mb-4">
                  {choice.subtitle}
                </p>

                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {choice.description}
                </p>

                {/* Highlights checklist */}
                <div className="space-y-2 mb-8 bg-black/40 p-4 rounded-xl border border-neutral-800/80">
                  {choice.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Action Trigger */}
                <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80 font-mono text-xs text-blue-400 group-hover:text-blue-300 font-semibold">
                  <span>{choice.sampleAction}</span>
                  <div className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg group-hover:bg-blue-500 transition-colors">
                    <span>Launch Engine</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Runtime Features Banner */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-blue-400">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">
                Unified Antigravity Agent Runtime
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                Sidepanel switching preserves active state across financial reports, CSV analytics, vibe reels, and spatial graphs.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-neutral-400">Status:</span>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>5/5 Engines Active</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
