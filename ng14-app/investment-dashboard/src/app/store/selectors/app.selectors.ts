import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from '../reducers/app.reducer';
import {
  selectPortfolioError,
  selectPortfolioLoading,
} from './portfolio.selectors';
import {
  selectMarketError,
  selectPricingError,
  selectMarketLoading,
  selectPricingLoading,
} from './market.selectors';
import { ErrorState, LoadingState, TabType } from 'src/app/models';
import { TAB_CONFIG } from 'src/app/constants';

// Feature selector for UI/App state
export const selectAppState = createFeatureSelector<AppState>('app');

// Tab selectors
export const selectSelectedTab = createSelector(
  selectAppState,
  (state: AppState) => state.selectedTab
);

export const selectIsPortfolioTab = createSelector(
  selectSelectedTab,
  (tab: TabType) => tab === TAB_CONFIG.PORTFOLIO
);

export const selectIsMarketTab = createSelector(
  selectSelectedTab,
  (tab: TabType) => tab === TAB_CONFIG.MARKET
);

// Global loading and error selectors
export const selectGlobalLoading = createSelector(
  selectAppState,
  (state: AppState) => state.globalLoading
);

export const selectGlobalError = createSelector(
  selectAppState,
  (state: AppState) => state.globalError
);

// Centralized error selector - combines all error states
export const selectHasErrors = createSelector(
  selectPortfolioError,
  selectMarketError,
  selectPricingError,
  selectGlobalError,
  (
    portfolioError: string | null,
    marketError: string | null,
    pricingError: string | null,
    globalError: string | null
  ) => !!(portfolioError || marketError || pricingError || globalError)
);

export const selectErrorObject = createSelector(
  selectPortfolioError,
  selectMarketError,
  selectPricingError,
  selectGlobalError,
  (
    portfolioError: string | null,
    marketError: string | null,
    pricingError: string | null,
    globalError: string | null
  ) =>
    ({
      portfolio: portfolioError,
      market: marketError,
      pricing: pricingError,
      global: globalError,
    } as ErrorState)
);

export const selectLoadingObject = createSelector(
  selectPortfolioLoading,
  selectMarketLoading,
  selectPricingLoading,
  (
    portfolioLoading: boolean,
    marketLoading: boolean,
    pricingLoading: boolean
  ) =>
    ({
      portfolio: portfolioLoading,
      market: marketLoading,
      pricing: pricingLoading,
    } as LoadingState)
);

// Combined loading selector - checks if any part of the app is loading
export const selectAnyLoading = createSelector(
  selectPortfolioLoading,
  selectMarketLoading,
  selectPricingLoading,
  selectGlobalLoading,
  (
    portfolioLoading: boolean,
    marketLoading: boolean,
    pricingLoading: boolean,
    globalLoading: boolean
  ) => portfolioLoading || marketLoading || pricingLoading || globalLoading
);
