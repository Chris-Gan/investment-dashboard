export interface LoadingState {
  portfolio: boolean;
  market: boolean;
  pricing: boolean;
}

export interface ErrorState {
  portfolio: string | null;
  market: string | null;
  pricing: string | null;
  global: string | null;
}

export type TabType = 'portfolio' | 'market';
