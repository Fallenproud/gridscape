export type EngineTab = 'hub' | 'gridscape' | 'tickr' | 'data-analyst' | 'omni-studio' | 'storage';

export interface StoredAsset {
  id: string;
  title: string;
  engine: 'tickr' | 'data-analyst' | 'omni-studio' | 'gridscape' | 'custom';
  type: 'report' | 'analytics' | 'reel' | 'node' | 'document' | 'code';
  folder: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  content: string;
  metadata?: Record<string, any>;
}

export interface GridNodeData {
  id: string;
  x: number;
  y: number;
  width: number;
  prompt: string;
  asciiArt: string;
  imageUrl?: string;
  imageLoading?: boolean;
  text: string;
  prompts: string[];
  status: 'generating' | 'ready' | 'error';
  versionIndex: number;
  versions: NodeVersion[];
  parentId?: string;
}

export interface NodeVersion {
  prompt: string;
  asciiArt: string;
  imageUrl?: string;
  imageLoading?: boolean;
  text: string;
  prompts: string[];
}

export interface TickrReport {
  symbol: string;
  companyName: string;
  stockPrice: string;
  priceChange: string;
  marketCap: string;
  summary: string;
  reasoningTimeline: Array<{
    step: number;
    title: string;
    description: string;
    durationMs: number;
  }>;
  secFilings: Array<{
    type: string;
    period: string;
    headline: string;
    keyExtract: string;
  }>;
  financialMetrics: {
    peRatio: string;
    revenueGrowth: string;
    grossMargin: string;
    freeCashFlow: string;
    debtToEquity: string;
  };
  historicalData: Array<{
    date: string;
    revenue: number;
    price: number;
    netIncome: number;
  }>;
  bullBearCase: {
    bull: string[];
    bear: string[];
  };
  recommendation: string;
}

export interface DataAnalystResult {
  datasetSummary: string;
  autonomousLogs: string[];
  kpis: Array<{
    label: string;
    value: string;
    change?: string;
    description?: string;
  }>;
  insights: string[];
  chartSpec: {
    title: string;
    type: 'bar' | 'line' | 'area' | 'pie';
    xAxisKey: string;
    dataKeys: string[];
    data: Array<Record<string, any>>;
  };
  pythonCodeSnippet: string;
}

export interface OmniReelFrame {
  frameNumber: number;
  shotType: string;
  cameraMotion: string;
  description: string;
  promptForImage: string;
}

export interface OmniReelResult {
  reelTitle: string;
  modelEngine: string;
  audioMood: string;
  moodScript: string;
  frames: OmniReelFrame[];
  heroImageUrl?: string;
}

declare global {
  interface Window {
    aistudio?: {
      openSelectKey?: () => Promise<boolean | void>;
    };
  }
}
