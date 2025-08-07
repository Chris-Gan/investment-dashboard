import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MarketState } from '../reducers/market.reducer';
import { InstrumentWithPrice } from 'src/app/models';

// Feature selector
export const selectMarketState = createFeatureSelector<MarketState>('market');

// Basic selectors
export const selectInstruments = createSelector(
  selectMarketState,
  (state: MarketState) => state.instruments
);

export const selectMarketLoading = createSelector(
  selectMarketState,
  (state: MarketState) => state.loading
);

export const selectMarketError = createSelector(
  selectMarketState,
  (state: MarketState) => state.error
);

export const selectPricingLoading = createSelector(
  selectMarketState,
  (state: MarketState) => state.pricingLoading
);

export const selectPricingError = createSelector(
  selectMarketState,
  (state: MarketState) => state.pricingError
);

// Computed selectors
export const selectInstrumentCategories = createSelector(
  selectInstruments,
  (instruments: InstrumentWithPrice[]) => {
    const categories = instruments.map((instrument) => instrument.category);
    return [...new Set(categories)].sort();
  }
);

export const selectInstrumentsByCategory = createSelector(
  selectInstruments,
  (instruments: InstrumentWithPrice[]) => {
    const byCategory: { [category: string]: typeof instruments } = {};
    instruments.forEach((instrument) => {
      if (!byCategory[instrument.category]) {
        byCategory[instrument.category] = [];
      }
      byCategory[instrument.category].push(instrument);
    });
    return byCategory;
  }
);

export const selectInstrumentBySymbol = (symbol: string) =>
  createSelector(selectInstruments, (instruments: InstrumentWithPrice[]) =>
    instruments.find((instrument) => instrument.symbol === symbol)
  );

export const selectTotalInstrumentsCount = createSelector(
  selectInstruments,
  (instruments: InstrumentWithPrice[]) => instruments.length
);

export const selectAnyMarketLoading = createSelector(
  selectMarketLoading,
  selectPricingLoading,
  (marketLoading: boolean, pricingLoading: boolean) =>
    marketLoading || pricingLoading
);

export const selectAnyMarketError = createSelector(
  selectMarketError,
  selectPricingError,
  (marketError: string | null, pricingError: string | null) =>
    marketError || pricingError
);
