import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PortfolioState } from '../reducers/portfolio.reducer';
import { PortfolioItem, PortfolioSummary } from 'src/app/models';

// Feature selector
export const selectPortfolioState =
  createFeatureSelector<PortfolioState>('portfolio');

// Basic selectors
export const selectPortfolio = createSelector(
  selectPortfolioState,
  (state: PortfolioState) => state.portfolio
);

export const selectPortfolioLoading = createSelector(
  selectPortfolioState,
  (state: PortfolioState) => state.loading
);

export const selectPortfolioError = createSelector(
  selectPortfolioState,
  (state: PortfolioState) => state.error
);

// Computed selectors
export const selectPortfolioItems = createSelector(
  selectPortfolio,
  (portfolio: PortfolioSummary | null) => portfolio?.items || []
);

export const selectTotalValue = createSelector(
  selectPortfolio,
  (portfolio: PortfolioSummary | null) => portfolio?.totalValue || 0
);

export const selectTotalInvested = createSelector(
  selectPortfolio,
  (portfolio: PortfolioSummary | null) => portfolio?.totalInvested || 0
);

export const selectTotalReturn = createSelector(
  selectPortfolio,
  (portfolio: PortfolioSummary | null) => portfolio?.totalReturn || 0
);

export const selectTotalReturnPercentage = createSelector(
  selectPortfolio,
  (portfolio: PortfolioSummary | null) => portfolio?.totalReturnPercentage || 0
);

export const selectIsPositiveReturn = createSelector(
  selectTotalReturn,
  (totalReturn: number) => totalReturn >= 0
);

export const selectPortfolioSummary = createSelector(
  selectTotalValue,
  selectTotalInvested,
  selectTotalReturn,
  selectTotalReturnPercentage,
  selectIsPositiveReturn,
  (
    totalValue: number,
    totalInvested: number,
    totalReturn: number,
    totalReturnPercentage: number,
    isPositiveReturn: boolean
  ) => ({
    totalValue,
    totalInvested,
    totalReturn,
    totalReturnPercentage,
    isPositiveReturn,
  })
);

export const selectPortfolioCategories = createSelector(
  selectPortfolioItems,
  (items: PortfolioItem[]) => {
    const categories = items.map((item) => item.category);
    return [...new Set(categories)].sort();
  }
);

export const selectHasPortfolioData = createSelector(
  selectPortfolioItems,
  (items: PortfolioItem[]) => items.length > 0
);
