import { StoredAsset } from '../types';

const STORAGE_KEY = 'antigravity_user_assets_v1';

// Initial sample seed assets if empty
const INITIAL_ASSETS: StoredAsset[] = [
  {
    id: 'asset-seed-1',
    title: 'AAPL - FY2025 SEC Research Report',
    engine: 'tickr',
    type: 'report',
    folder: 'TICKR++ Reports',
    tags: ['SEC 10-K', 'AAPL', 'Financial Research'],
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    content: `# AAPL - Apple Inc. Financial Research Report
**Stock Price:** $224.50 (+2.4%) | **Market Cap:** $3.45 Trillion | **Recommendation:** Outperform

## Executive Research Summary
Apple Inc. exhibits strong free cash flow conversion ($108.5B) driven by high-margin Services growth (+14% YoY) and steady iPhone upgrade cycles. Gross margins expanded to 46.2% due to operational efficiencies and disciplined supply chain management.

## SEC Filing Key Extracts
- **10-K (FY 2025 Annual Report)**: Net sales grew across core divisions driven by subscriptions and device refresh cycles.
- **10-Q (Q3 Report)**: Operating cash flow reached $28.4B with disciplined operational expenditure.

## Financial Ratios
- **P/E Ratio:** 28.5
- **Gross Margin:** 46.2%
- **Revenue Growth:** +12.4% YoY
- **Free Cash Flow:** $108.5 Billion
- **Debt to Equity:** 0.82

## Bull Case
1. Expanding high-margin recurring services ecosystem.
2. AI hardware integrations driving multi-year upgrade supercycle.
3. Robust capital allocation with massive share repurchases.

## Bear Case
1. Regulatory headwinds in antitrust and app store monetization.
2. Supply chain concentrations in specialized manufacturing regions.
3. Valuation trading at high multiple relative to historical median.`
  },
  {
    id: 'asset-seed-2',
    title: 'E-commerce Revenue & CAC Cohort Analysis',
    engine: 'data-analyst',
    type: 'analytics',
    folder: 'Data Analytics',
    tags: ['E-commerce', 'Pandas SQL', 'Conversion Rate'],
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    content: `# E-commerce Sales & Customer CAC Analysis

## Executive Summary
Analyzed 1,250 order transactions across mobile web and desktop channels. Customer Acquisition Cost (CAC) improved by 6.5% to $42.10 while Average Order Value (AOV) increased to $118.40.

## Key Performance Indicators
- **Total Gross Revenue:** $1,482,900 (+18.2%)
- **Active Monthly Users:** 142,500 (+11.4%)
- **Avg CAC:** $42.10 (-6.5%)
- **Customer LTV:** $840.00 (20x LTV/CAC ratio)

## Python Pandas Script Execution
\`\`\`python
import pandas as pd
import numpy as np

# Load dataset
df = pd.read_csv('ecommerce_orders.csv')

# Compute Monthly Aggregations
monthly_summary = df.groupby('Month').agg({
    'Revenue': 'sum',
    'ActiveUsers': 'nunique',
    'CAC': 'mean'
})

print(monthly_summary.describe())
\`\`\``
  },
  {
    id: 'asset-seed-3',
    title: 'Lumina Sound Pod - Cyberpunk Tokyo Reel',
    engine: 'omni-studio',
    type: 'reel',
    folder: 'Omni Vibe Reels',
    tags: ['Reel', 'Cyberpunk', 'Product Video'],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    content: `# Lumina Sound Pod - Cyberpunk Tokyo Neon Vibe Reel

**Model Engine:** Gemini Omni Flash + Nano Banana Flash Lite
**Audio Mood:** Lo-Fi Synthwave & Sub-bass Ambient
**Voiceover Script:** "Illuminating the dark night with precision engineering. Experience pure sound in physical motion."

## Storyboard Shot List
1. **Extreme Close-Up (Frame 1):** Macro view highlighting tactile controls under moody neon refraction.
2. **Medium HERO Shot (Frame 2):** Product floating elegantly above glowing reflective acrylic surface.
3. **Atmospheric Environment (Frame 3):** In-situ placement showing seamless lifestyle integration.`
  }
];

export const getStoredAssets = (): StoredAsset[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ASSETS));
      return INITIAL_ASSETS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading assets from localStorage', err);
    return INITIAL_ASSETS;
  }
};

export const saveAsset = (asset: Omit<StoredAsset, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): StoredAsset => {
  const assets = getStoredAssets();
  const now = new Date().toISOString();

  if (asset.id) {
    const existingIndex = assets.findIndex(a => a.id === asset.id);
    if (existingIndex >= 0) {
      const updatedItem: StoredAsset = {
        ...assets[existingIndex],
        ...asset,
        updatedAt: now
      };
      assets[existingIndex] = updatedItem;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
      return updatedItem;
    }
  }

  const newItem: StoredAsset = {
    ...asset,
    id: `asset-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    createdAt: now,
    updatedAt: now
  };

  assets.unshift(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
  return newItem;
};

export const deleteAsset = (id: string): void => {
  const assets = getStoredAssets().filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
};

export const exportAssetAsFile = (asset: StoredAsset, format: 'markdown' | 'json' | 'txt' = 'markdown') => {
  let blob: Blob;
  let filename = `${asset.title.toLowerCase().replace(/[^a-z0-9]/gi, '_')}`;

  if (format === 'json') {
    blob = new Blob([JSON.stringify(asset, null, 2)], { type: 'application/json' });
    filename += '.json';
  } else if (format === 'txt') {
    blob = new Blob([asset.content], { type: 'text/plain' });
    filename += '.txt';
  } else {
    blob = new Blob([asset.content], { type: 'text/markdown' });
    filename += '.md';
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const exportFolderAsZipJson = (folderName: string, assets: StoredAsset[]) => {
  const folderAssets = assets.filter(a => a.folder === folderName || folderName === 'All Assets');
  const blob = new Blob([JSON.stringify(folderAssets, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${folderName.toLowerCase().replace(/[^a-z0-9]/gi, '_')}_export.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
