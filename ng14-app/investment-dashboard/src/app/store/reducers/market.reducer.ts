import { createReducer, on } from '@ngrx/store';
import * as MarketActions from '../actions/market.actions';
import { InstrumentWithPrice } from 'src/app/models';

// Market State
export interface MarketState {
  instruments: InstrumentWithPrice[];
  loading: boolean;
  error: string | null;
  pricingLoading: boolean;
  pricingError: string | null;
}

export const initialMarketState: MarketState = {
  instruments: [],
  loading: false,
  error: null,
  pricingLoading: false,
  pricingError: null,
};

export const marketReducer = createReducer(
  initialMarketState,

  // Load Instruments
  on(MarketActions.loadInstruments, (state: MarketState) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(
    MarketActions.loadInstrumentsSuccess,
    (state: MarketState, { instruments }) => ({
      ...state,
      instruments,
      loading: false,
      error: null,
    })
  ),

  on(MarketActions.loadInstrumentsFailure, (state: MarketState, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // Load Pricing
  on(MarketActions.loadPricing, (state: MarketState) => ({
    ...state,
    pricingLoading: true,
    pricingError: null,
  })),

  on(
    MarketActions.loadPricingSuccess,
    (state: MarketState, { instruments }) => ({
      ...state,
      instruments,
      pricingLoading: false,
      pricingError: null,
    })
  ),

  on(MarketActions.loadPricingFailure, (state: MarketState, { error }) => ({
    ...state,
    pricingLoading: false,
    pricingError: error,
  })),

  // Clear Errors
  on(MarketActions.clearMarketErrors, (state: MarketState) => ({
    ...state,
    error: null,
    pricingError: null,
  }))
);
