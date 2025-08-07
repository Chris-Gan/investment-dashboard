import { createAction, props } from '@ngrx/store';
import { PortfolioSummary, InstrumentWithPrice } from '../../models';

// Load Portfolio Actions
export const loadPortfolio = createAction('[Portfolio] Load Portfolio');

export const loadPortfolioSuccess = createAction(
  '[Portfolio] Load Portfolio Success',
  props<{ portfolio: PortfolioSummary }>()
);

export const loadPortfolioFailure = createAction(
  '[Portfolio] Load Portfolio Failure',
  props<{ error: string }>()
);

// Add Investment Actions
export const addInvestment = createAction(
  '[Portfolio] Add Investment',
  props<{ instrument: InstrumentWithPrice; quantity: number }>()
);

export const addInvestmentSuccess = createAction(
  '[Portfolio] Add Investment Success',
  props<{ portfolio: PortfolioSummary }>()
);

export const addInvestmentFailure = createAction(
  '[Portfolio] Add Investment Failure',
  props<{ error: string }>()
);

// Clear Portfolio Actions
export const clearPortfolio = createAction('[Portfolio] Clear Portfolio');

export const clearPortfolioErrors = createAction(
  '[Portfolio] Clear Portfolio Errors'
);
