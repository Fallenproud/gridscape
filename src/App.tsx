import React, { useState, useEffect } from 'react';
import { EngineTab } from './types';
import { SidepanelNav } from './components/SidepanelNav';
import { HubLauncher } from './components/HubLauncher';
import { TickrEngine } from './components/TickrEngine';
import { DataAnalystEngine } from './components/DataAnalystEngine';
import { OmniStudioEngine } from './components/OmniStudioEngine';
import { GridscapeEngine } from './components/GridscapeEngine';
import { UserStorageEngine } from './components/UserStorageEngine';
import { SkeletonLoader } from './components/SkeletonLoader';

export default function App() {
  const [activeTab, setActiveTab] = useState<EngineTab>('hub');
  const [isLoadingTab, setIsLoadingTab] = useState<boolean>(false);

  // Synchronize route paths on load and popstate
  useEffect(() => {
    const getTabFromPath = (): EngineTab => {
      const path = window.location.pathname.toLowerCase();
      if (path.includes('tickr')) return 'tickr';
      if (path.includes('data-analyst') || path.includes('analyst')) return 'data-analyst';
      if (path.includes('omni-studio') || path.includes('omni')) return 'omni-studio';
      if (path.includes('storage') || path.includes('assets')) return 'storage';
      if (path.includes('gridscape')) return 'gridscape';
      return 'hub';
    };

    const initialTab = getTabFromPath();
    setActiveTab(initialTab);

    const handlePopState = () => {
      const newTab = getTabFromPath();
      setActiveTab(newTab);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectTab = (tab: EngineTab) => {
    if (tab === activeTab) return;

    setIsLoadingTab(true);
    setActiveTab(tab);
    
    let path = '/';
    if (tab === 'tickr') path = '/tickr';
    else if (tab === 'data-analyst') path = '/data-analyst';
    else if (tab === 'omni-studio') path = '/omni-studio';
    else if (tab === 'storage') path = '/storage';
    else if (tab === 'gridscape') path = '/gridscape';

    if (window.location.pathname !== path) {
      window.history.pushState({ tab }, '', path);
    }

    // Brief skeleton screen transition for smooth visual feedback during engine mounting
    setTimeout(() => {
      setIsLoadingTab(false);
    }, 400);
  };

  return (
    <div className="relative min-h-screen bg-black text-white flex overflow-hidden">
      {/* Sidepanel Nav Dock */}
      <SidepanelNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* Main Engine View Workspace with proper scrolling */}
      <main className="flex-1 ml-16 md:ml-72 h-screen overflow-y-auto scroll-smooth transition-all duration-300 relative">
        {isLoadingTab ? (
          <div className="p-6 md:p-12">
            <SkeletonLoader engine={activeTab} />
          </div>
        ) : (
          <>
            {activeTab === 'hub' && (
              <HubLauncher onSelectTab={handleSelectTab} />
            )}

            {activeTab === 'tickr' && (
              <TickrEngine />
            )}

            {activeTab === 'data-analyst' && (
              <DataAnalystEngine />
            )}

            {activeTab === 'omni-studio' && (
              <OmniStudioEngine />
            )}

            {activeTab === 'storage' && (
              <UserStorageEngine />
            )}

            {activeTab === 'gridscape' && (
              <GridscapeEngine />
            )}
          </>
        )}
      </main>
    </div>
  );
}
