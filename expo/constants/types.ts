export type Classification = 'PAPER TRADE' | 'WATCHLIST' | 'NO-TRADE' | 'REVIEW';

export type MarketCategory = 'politics' | 'crypto' | 'sports' | 'policy' | 'tech' | 'economics';

export interface SparklinePoint {
  value: number;
}

export interface MarketOpportunity {
  id: string;
  title: string;
  category: MarketCategory;
  opportunityScore: number;
  edgeEstimate: number;
  classification: Classification;
  sparkline: SparklinePoint[];
  currentPrice: number;
  volume24h: string;
  lastUpdated: string;
  aiSummary: string;
  fairProbability: number;
  marketProbability: number;
}

export interface PortfolioStats {
  totalPnL: number;
  activePositions: number;
  brierScore: number;
  calibrationGrade: string;
  wins: number;
  losses: number;
  roi: number;
  todayPnL: number;
}

export interface PortfolioGrowthPoint {
  day: string;
  value: number;
}

export interface ActiveTrade {
  id: string;
  title: string;
  direction: 'YES' | 'NO';
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  size: number;
  enteredAt: string;
}

export interface RegimeInfo {
  label: string;
  confidence: 'high' | 'medium' | 'low';
}

export interface QuickStat {
  label: string;
  value: string;
}
