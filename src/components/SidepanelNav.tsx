import React, { useState } from 'react';
import { 
  LayoutGrid, 
  TrendingUp, 
  BarChart3, 
  Clapperboard, 
  Compass, 
  ChevronRight, 
  Sparkles,
  Zap,
  Sliders,
  Cpu,
  HardDrive
} from 'lucide-react';
import { EngineTab } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface SidepanelNavProps {
  activeTab: EngineTab;
  onSelectTab: (tab: EngineTab) => void;
}

export const SidepanelNav: React.FC<SidepanelNavProps> = ({ activeTab, onSelectTab }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showTunnelModal, setShowTunnelModal] = useState(false);

  const navItems = [
    {
      id: 'hub' as EngineTab,
      label: 'Hub Launcher',
      tag: 'Choices Hub',
      icon: Compass,
      color: 'bg-emerald-500',
      badge: '4 Engines',
      path: '/'
    },
    {
      id: 'tickr' as EngineTab,
      label: 'TICKR++',
      tag: 'Financial Research',
      icon: TrendingUp,
      color: 'bg-blue-600',
      badge: 'Antigravity SEC Agent',
      path: '/tickr'
    },
    {
      id: 'data-analyst' as EngineTab,
      label: 'AI Data Analyst',
      tag: 'CSV & SQL Analytics',
      icon: BarChart3,
      color: 'bg-purple-600',
      badge: 'Gemini Managed Agent',
      path: '/data-analyst'
    },
    {
      id: 'omni-studio' as EngineTab,
      label: 'Omni Product Studio',
      tag: 'Cinematic Vibe Reels',
      icon: Clapperboard,
      color: 'bg-rose-600',
      badge: 'Omni Flash & Nano',
      path: '/omni-studio'
    },
    {
      id: 'storage' as EngineTab,
      label: 'User Asset Storage',
      tag: 'Organized Docs & Library',
      icon: HardDrive,
      color: 'bg-emerald-600',
      badge: 'IndexedDB & Cloud',
      path: '/storage'
    },
    {
      id: 'gridscape' as EngineTab,
      label: 'Gridscape Canvas',
      tag: 'Infinite Spatial Engine',
      icon: LayoutGrid,
      color: 'bg-amber-500',
      badge: 'Concept Graph',
      path: '/gridscape'
    }
  ];

  return (
    <>
      {/* Fixed Sidepanel Dock */}
      <aside 
        className={`fixed left-0 top-0 bottom-0 z-40 bg-black text-white flex flex-col justify-between border-r border-neutral-800 transition-all duration-300 shadow-2xl ${
          isCollapsed ? 'w-16 md:w-16' : 'w-64 md:w-72'
        }`}
      >
        {/* Header Branding */}
        <div>
          <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
            {!isCollapsed ? (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-black font-tomorrow rounded-lg text-sm shadow-[2px_2px_0px_#3b82f6]">
                  A
                </div>
                <div>
                  <h1 className="font-tomorrow font-bold text-sm tracking-wide text-white leading-tight">
                    ANTIGRAVITY
                  </h1>
                  <p className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase">
                    Multi-Runtime Hub
                  </p>
                </div>
              </div>
            ) : (
              <div className="w-8 h-8 mx-auto bg-white text-black flex items-center justify-center font-black font-tomorrow rounded-lg text-sm">
                A
              </div>
            )}

            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
              title={isCollapsed ? "Expand panel" : "Collapse panel"}
            >
              <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isCollapsed ? '' : 'rotate-180'}`} />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-2 space-y-1 mt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer relative group ${
                    isActive 
                      ? 'bg-neutral-800 text-white font-medium shadow-inner' 
                      : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                  }`}
                  title={item.label}
                >
                  {/* Left Active Pillar indicator */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeTabPillar" 
                      className="absolute left-0 top-2 bottom-2 w-1 bg-blue-500 rounded-r-full" 
                    />
                  )}

                  <div className={`p-2 rounded-lg shrink-0 ${isActive ? item.color : 'bg-neutral-900 group-hover:bg-neutral-800'}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>

                  {!isCollapsed && (
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wide truncate">
                          {item.label}
                        </span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="text-[10px] text-neutral-500 font-mono truncate">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Switcher & Runtime Status */}
        <div className="p-3 border-t border-neutral-800">
          {!isCollapsed ? (
            <div className="space-y-2">
              <button
                onClick={() => setShowTunnelModal(true)}
                className="w-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 hover:text-white px-3 py-2.5 rounded-xl font-mono text-[11px] flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Sliders className="w-3.5 h-3.5 text-blue-400" />
                  <span>Tunnel Controls</span>
                </div>
                <Zap className="w-3 h-3 text-amber-400" />
              </button>

              <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-900 font-mono text-[9px] text-neutral-400 space-y-1">
                <div className="flex items-center justify-between text-neutral-300">
                  <span className="flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-emerald-400" /> Engine Status
                  </span>
                  <span className="text-emerald-400 font-bold">ONLINE</span>
                </div>
                <div className="text-[9px] text-neutral-500 truncate">
                  Model: Gemini 3.1 Flash / Lite
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowTunnelModal(true)}
              className="w-10 h-10 mx-auto bg-neutral-900 hover:bg-neutral-800 text-blue-400 flex items-center justify-center rounded-xl transition-colors cursor-pointer"
              title="Tunnel Controls"
            >
              <Sliders className="w-4 h-4" />
            </button>
          )}
        </div>
      </aside>

      {/* Switcher & Runtime Tunnel Modal */}
      <AnimatePresence>
        {showTunnelModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-900 border border-neutral-700 text-white w-full max-w-2xl rounded-2xl p-6 shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setShowTunnelModal(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-lg bg-neutral-800 transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="flex items-center gap-2 text-blue-400 font-mono text-xs mb-1">
                <Sparkles className="w-4 h-4" />
                <span>MULTIPLE ACTION CHOICES & TUNNEL ENGINE CONTROLS</span>
              </div>
              <h2 className="text-2xl font-bold font-tomorrow mb-2">
                Select Active Action Engine & Runtime
              </h2>
              <p className="text-neutral-400 text-sm mb-6">
                Switch instantly between specialized AI execution modules without interrupting state.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {navItems.filter(i => i.id !== 'hub').map((item) => {
                  const Icon = item.icon;
                  const isSelected = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectTab(item.id);
                        setShowTunnelModal(false);
                      }}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected 
                          ? 'border-blue-500 bg-neutral-800 shadow-lg' 
                          : 'border-neutral-800 bg-neutral-950/60 hover:border-neutral-600 hover:bg-neutral-800/80'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={`p-2 rounded-lg ${item.color}`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 border border-neutral-800">
                          {item.badge}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-white text-base">
                          {item.label}
                        </h3>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          {item.tag}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between bg-neutral-950 p-4 rounded-xl border border-neutral-800 text-xs font-mono">
                <div className="text-neutral-400">
                  Active Runtime: <span className="text-white font-bold">{activeTab.toUpperCase()}</span>
                </div>
                <button
                  onClick={() => {
                    onSelectTab('hub');
                    setShowTunnelModal(false);
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-sans font-semibold transition-colors cursor-pointer"
                >
                  Return to Hub Matrix
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
