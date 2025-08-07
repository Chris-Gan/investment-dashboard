import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError, switchMap } from 'rxjs/operators';

import { DataService } from '../../services';
import * as MarketActions from '../actions/market.actions';
import * as UIActions from '../actions/app.actions';

@Injectable()
export class MarketEffects {
  constructor(private actions$: Actions, private dataService: DataService) {}

  // Load Instruments Effect
  loadInstruments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MarketActions.loadInstruments),
      switchMap(() =>
        this.dataService.getInstruments().pipe(
          map((instruments) => {
            // Convert Instrument[] to InstrumentWithPrice[] by adding default price
            const instrumentsWithPrice = instruments.map((instrument) => ({
              ...instrument,
              price: 0, // Default price, will be updated by pricing effect
            }));
            return MarketActions.loadInstrumentsSuccess({
              instruments: instrumentsWithPrice,
            });
          }),
          catchError((error) =>
            of(
              MarketActions.loadInstrumentsFailure({
                error: error.message || 'Failed to load instruments',
              })
            )
          )
        )
      )
    )
  );

  // Load Pricing Effect
  loadPricing$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MarketActions.loadPricing),
      switchMap(() =>
        this.dataService.getPricing().pipe(
          map((pricingArray) => {
            // Convert Pricing[] to PricingMap
            const pricing: { [symbol: string]: number } = {};
            pricingArray.forEach((p) => {
              pricing[p.symbol] = p.price;
            });

            // Combine instruments with pricing data
            return this.dataService.getInstruments().pipe(
              map((instruments) => {
                const instrumentsWithPricing = instruments.map(
                  (instrument) => ({
                    ...instrument,
                    price: pricing[instrument.symbol] || 0,
                  })
                );
                return MarketActions.loadPricingSuccess({
                  instruments: instrumentsWithPricing,
                });
              })
            );
          }),
          mergeMap((action$) => action$),
          catchError((error) =>
            of(
              MarketActions.loadPricingFailure({
                error: error.message || 'Failed to load pricing data',
              })
            )
          )
        )
      )
    )
  );

  // Auto-load pricing after instruments are loaded
  autoLoadPricing$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MarketActions.loadInstrumentsSuccess),
      map(() => MarketActions.loadPricing())
    )
  );

  // Show error notification effect
  marketError$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        MarketActions.loadInstrumentsFailure,
        MarketActions.loadPricingFailure
      ),
      map((action) => UIActions.setGlobalError({ error: action.error }))
    )
  );

  // Clear error on successful load
  marketSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        MarketActions.loadInstrumentsSuccess,
        MarketActions.loadPricingSuccess
      ),
      map(() => UIActions.setGlobalError({ error: null }))
    )
  );
}
