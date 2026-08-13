import React from 'react';
import { EngineTab } from '../types';

interface SkeletonLoaderProps {
  engine: EngineTab;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ engine }) => {
  if (engine === 'tickr') {
    return (
      <div className="w-full space-y-6 animate-pulse">
        {/* Top Banner Skeleton */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex items-center justify-between">
          <div className="space-y-3 flex-1">
            <div className="h-8 bg-neutral-800 rounded-lg w-1/3" />
            <div className="h-4 bg-neutral-800/60 rounded w-1/4" />
          </div>
          <div className="h-12 bg-neutral-800 rounded-xl w-32" />
        </div>

        {/* Timeline Skeleton */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-3">
          <div className="h-4 bg-neutral-800 rounded w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-neutral-950 border border-neutral-800 rounded-xl p-3 space-y-2">
                <div className="h-3 bg-neutral-800 rounded w-12" />
                <div className="h-4 bg-neutral-800/80 rounded w-3/4" />
                <div className="h-3 bg-neutral-800/40 rounded w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 h-48 space-y-3">
              <div className="h-5 bg-neutral-800 rounded w-1/3" />
              <div className="h-3 bg-neutral-800/60 rounded w-full" />
              <div className="h-3 bg-neutral-800/60 rounded w-5/6" />
              <div className="h-3 bg-neutral-800/60 rounded w-4/6" />
            </div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 h-48 space-y-3">
            <div className="h-5 bg-neutral-800 rounded w-1/2" />
            <div className="h-3 bg-neutral-800/60 rounded w-full" />
            <div className="h-3 bg-neutral-800/60 rounded w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (engine === 'data-analyst') {
    return (
      <div className="w-full space-y-6 animate-pulse">
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-3">
          <div className="h-4 bg-neutral-800 rounded w-64" />
          <div className="h-16 bg-black rounded-xl border border-neutral-800" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-2 h-24">
              <div className="h-3 bg-neutral-800 rounded w-1/2" />
              <div className="h-6 bg-neutral-800/80 rounded w-3/4" />
            </div>
          ))}
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 h-64 flex items-center justify-center">
          <div className="text-xs font-mono text-neutral-500">Initializing Recharts Analytics Engine...</div>
        </div>
      </div>
    );
  }

  if (engine === 'omni-studio') {
    return (
      <div className="w-full space-y-6 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 h-64 space-y-3">
              <div className="h-5 bg-neutral-800 rounded w-1/2" />
              <div className="h-8 bg-neutral-800/60 rounded w-full" />
              <div className="h-8 bg-neutral-800/60 rounded w-full" />
            </div>
          ))}
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 h-64 flex items-center justify-center">
          <div className="text-xs font-mono text-neutral-500">Synthesizing Cinematic Vibe Frames...</div>
        </div>
      </div>
    );
  }

  // Default Skeleton
  return (
    <div className="w-full space-y-4 animate-pulse p-6">
      <div className="h-8 bg-neutral-800 rounded-lg w-1/3" />
      <div className="h-4 bg-neutral-800/60 rounded w-1/2" />
      <div className="h-64 bg-neutral-900 border border-neutral-800 rounded-2xl mt-4" />
    </div>
  );
};
