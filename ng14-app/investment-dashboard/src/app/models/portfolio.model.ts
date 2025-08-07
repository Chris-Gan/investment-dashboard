export interface PortfolioItem {
  id: string;
  symbol: string;
  name: string;
  category: string;
  quantity: number;
  avgBuyPrice: number;
}

export interface PortfolioItemWithValue extends PortfolioItem {
  currentPrice: number;
  currentValue: number;
  totalReturn: number;
  totalReturnPercentage: number;
  portfolioPercentage: number;
}

export interface PortfolioSummary {
  totalValue: number;
  totalInvested: number;
  totalReturn: number;
  totalReturnPercentage: number;
  items: PortfolioItemWithValue[];
}
