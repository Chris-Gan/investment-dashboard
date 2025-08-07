import { createAction, props } from '@ngrx/store';
import { InstrumentWithPrice } from '../../models';

// Load Instruments Actions
export const loadInstruments = createAction('[Market] Load Instruments');

export const loadInstrumentsSuccess = createAction(
  '[Market] Load Instruments Success',
  props<{ instruments: InstrumentWithPrice[] }>()
);

export const loadInstrumentsFailure = createAction(
  '[Market] Load Instruments Failure',
  props<{ error: string }>()
);

// Load Pricing Actions
export const loadPricing = createAction('[Market] Load Pricing');

export const loadPricingSuccess = createAction(
  '[Market] Load Pricing Success',
  props<{ instruments: InstrumentWithPrice[] }>()
);

export const loadPricingFailure = createAction(
  '[Market] Load Pricing Failure',
  props<{ error: string }>()
);

// Clear Market Actions
export const clearMarketErrors = createAction('[Market] Clear Market Errors');
