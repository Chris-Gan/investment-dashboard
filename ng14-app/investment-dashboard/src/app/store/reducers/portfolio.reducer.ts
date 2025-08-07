import { createReducer, on } from '@ngrx/store';
import * as PortfolioActions from '../actions/portfolio.actions';
import { PortfolioSummary } from 'src/app/models';

// Portfolio State
export interface PortfolioState {
  portfolio: PortfolioSummary | null;
  loading: boolean;
  error: string | null;
}

export const initialPortfolioState: PortfolioState = {
  portfolio: null,
  loading: false,
  error: null,
};

export const portfolioReducer = createReducer(
  initialPortfolioState,

  // Load Portfolio
  on(PortfolioActions.loadPortfolio, (state: PortfolioState) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(
    PortfolioActions.loadPortfolioSuccess,
    (state: PortfolioState, { portfolio }) => ({
      ...state,
      portfolio,
      loading: false,
      error: null,
    })
  ),

  on(
    PortfolioActions.loadPortfolioFailure,
    (state: PortfolioState, { error }) => ({
      ...state,
      loading: false,
      error,
    })
  ),

  // Add Investment
  on(PortfolioActions.addInvestment, (state: PortfolioState) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(
    PortfolioActions.addInvestmentSuccess,
    (state: PortfolioState, { portfolio }) => ({
      ...state,
      portfolio,
      loading: false,
      error: null,
    })
  ),

  on(
    PortfolioActions.addInvestmentFailure,
    (state: PortfolioState, { error }) => ({
      ...state,
      loading: false,
      error,
    })
  ),

  // Clear Portfolio
  on(PortfolioActions.clearPortfolio, (state: PortfolioState) => ({
    ...state,
    portfolio: null,
    error: null,
  })),

  // Clear Errors
  on(PortfolioActions.clearPortfolioErrors, (state: PortfolioState) => ({
    ...state,
    error: null,
  }))
);
