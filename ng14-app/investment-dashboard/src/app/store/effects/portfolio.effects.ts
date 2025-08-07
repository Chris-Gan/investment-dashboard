import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import {
  map,
  mergeMap,
  catchError,
  withLatestFrom,
  take,
} from 'rxjs/operators';
import { Store } from '@ngrx/store';

import { DataService } from '../../services';
import { CalculationUtils } from '../../utils';
import { selectInstruments } from '../selectors/market.selectors';
import * as PortfolioActions from '../actions/portfolio.actions';
import * as MarketActions from '../actions/market.actions';
import * as UIActions from '../actions/app.actions';
import { PortfolioItem, PortfolioSummary } from '../../models';
import { RootState } from '../reducers';

@Injectable()
export class PortfolioEffects {
  constructor(
    private actions$: Actions,
    private dataService: DataService,
    @Inject(Store) private store: Store<RootState>
  ) {}

  // Load Portfolio Effect - waits for pricing to be available
  loadPortfolio$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PortfolioActions.loadPortfolio),
      mergeMap(() =>
        this.dataService.getPortfolio().pipe(
          withLatestFrom(this.store.select(selectInstruments)),
          map(([portfolioItems, instruments]) => {
            // Check if instruments have pricing data (price > 0 for at least some instruments)
            const hasPricingData = instruments.some((inst) => inst.price > 0);

            if (!hasPricingData) {
              // If no pricing data yet, return empty portfolio and let recompute effect handle it
              return PortfolioActions.loadPortfolioSuccess({
                portfolio: {
                  totalValue: 0,
                  totalInvested: 0,
                  totalReturn: 0,
                  totalReturnPercentage: 0,
                  items: [],
                },
              });
            }

            // Calculate portfolio with current pricing
            const pricingMap: { [symbol: string]: number } = {};
            instruments.forEach((inst) => {
              pricingMap[inst.symbol] = inst.price;
            });

            const portfolio = this.calculatePortfolioValues(
              portfolioItems,
              pricingMap
            );
            return PortfolioActions.loadPortfolioSuccess({ portfolio });
          }),
          catchError((error) =>
            of(
              PortfolioActions.loadPortfolioFailure({
                error: error.message || 'Failed to load portfolio',
              })
            )
          )
        )
      )
    )
  );

  // Recompute Portfolio when pricing data becomes available
  recomputePortfolioAfterPricing$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MarketActions.loadPricingSuccess),
      mergeMap(() =>
        this.dataService.getPortfolio().pipe(
          withLatestFrom(this.store.select(selectInstruments)),
          map(([portfolioItems, instruments]) => {
            // Calculate portfolio with updated pricing
            const pricingMap: { [symbol: string]: number } = {};
            instruments.forEach((inst) => {
              pricingMap[inst.symbol] = inst.price;
            });

            const portfolio = this.calculatePortfolioValues(
              portfolioItems,
              pricingMap
            );
            return PortfolioActions.loadPortfolioSuccess({ portfolio });
          }),
          catchError((error) =>
            of(
              PortfolioActions.loadPortfolioFailure({
                error: error.message || 'Failed to recompute portfolio',
              })
            )
          )
        )
      )
    )
  );

  // Add Investment Effect
  addInvestment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PortfolioActions.addInvestment),
      withLatestFrom(this.store.select(selectInstruments)),
      mergeMap(([action, instruments]) => {
        return of(null).pipe(
          map(() => {
            try {
              // Get current portfolio from store
              let currentPortfolioItems: PortfolioItem[] = [];
              this.store
                .select((state) => state.portfolio.portfolio?.items || [])
                .pipe(take(1))
                .subscribe(
                  (items) =>
                    (currentPortfolioItems = items.map((item) => ({
                      id: item.id,
                      symbol: item.symbol,
                      name: item.name,
                      category: item.category,
                      quantity: item.quantity,
                      avgBuyPrice: item.avgBuyPrice,
                    })))
                );

              const { instrument, quantity } = action;

              // Find existing item or create new one
              const existingItemIndex = currentPortfolioItems.findIndex(
                (item) => item.symbol === instrument.symbol
              );

              let updatedItems: PortfolioItem[];

              if (existingItemIndex >= 0) {
                // Update existing item
                const existingItem = currentPortfolioItems[existingItemIndex];
                const totalQuantity = existingItem.quantity + quantity;
                const totalInvested =
                  existingItem.quantity * existingItem.avgBuyPrice +
                  quantity * instrument.price;
                const newAvgPrice = totalInvested / totalQuantity;

                updatedItems = [...currentPortfolioItems];
                updatedItems[existingItemIndex] = {
                  ...existingItem,
                  quantity: totalQuantity,
                  avgBuyPrice: CalculationUtils.roundToCurrency(newAvgPrice),
                };
              } else {
                // Add new item
                const newItem: PortfolioItem = {
                  id: instrument.id,
                  symbol: instrument.symbol,
                  name: instrument.name,
                  category: instrument.category,
                  quantity: quantity,
                  avgBuyPrice: instrument.price,
                };
                updatedItems = [...currentPortfolioItems, newItem];
              }

              // Calculate portfolio with updated items
              const pricingMap: { [symbol: string]: number } = {};
              instruments.forEach((inst) => {
                pricingMap[inst.symbol] = inst.price;
              });

              const updatedPortfolio = this.calculatePortfolioValues(
                updatedItems,
                pricingMap
              );

              return PortfolioActions.addInvestmentSuccess({
                portfolio: updatedPortfolio,
              });
            } catch (error: any) {
              return PortfolioActions.addInvestmentFailure({
                error: error.message || 'Failed to add investment',
              });
            }
          }),
          catchError((error: any) =>
            of(
              PortfolioActions.addInvestmentFailure({
                error: error.message || 'Failed to add investment',
              })
            )
          )
        );
      })
    )
  );

  // Show success notification effect
  addInvestmentSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PortfolioActions.addInvestmentSuccess),
      map(() => UIActions.setGlobalError({ error: null })) // Clear any previous errors
    )
  );

  // Show error notification effect
  portfolioError$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        PortfolioActions.loadPortfolioFailure,
        PortfolioActions.addInvestmentFailure
      ),
      map((action) => UIActions.setGlobalError({ error: action.error }))
    )
  );

  private calculatePortfolioValues(
    portfolioItems: PortfolioItem[],
    pricingMap: { [symbol: string]: number }
  ): PortfolioSummary {
    const itemsWithValues = portfolioItems.map((item) => {
      const currentPrice = pricingMap[item.symbol] || item.avgBuyPrice;
      const currentValue = CalculationUtils.roundToCurrency(
        item.quantity * currentPrice
      );
      const totalInvested = CalculationUtils.roundToCurrency(
        item.quantity * item.avgBuyPrice
      );
      const totalReturn = CalculationUtils.roundToCurrency(
        currentValue - totalInvested
      );
      const totalReturnPercentage =
        totalInvested > 0
          ? CalculationUtils.roundToPercentage(
              (totalReturn / totalInvested) * 100
            )
          : 0;

      return {
        ...item,
        currentPrice,
        currentValue,
        totalReturn,
        totalReturnPercentage,
        portfolioPercentage: 0, // Will be calculated below
      };
    });

    // Calculate totals
    const totalValue = CalculationUtils.roundToCurrency(
      itemsWithValues.reduce((sum, item) => sum + item.currentValue, 0)
    );

    const totalInvested = CalculationUtils.roundToCurrency(
      itemsWithValues.reduce(
        (sum, item) => sum + item.quantity * item.avgBuyPrice,
        0
      )
    );

    const totalReturn = CalculationUtils.roundToCurrency(
      totalValue - totalInvested
    );

    const totalReturnPercentage =
      totalInvested > 0
        ? CalculationUtils.roundToPercentage(
            (totalReturn / totalInvested) * 100
          )
        : 0;

    // Calculate portfolio percentages
    const itemsWithPortfolioPercentages = itemsWithValues.map((item) => ({
      ...item,
      portfolioPercentage:
        totalValue > 0
          ? CalculationUtils.roundToPercentage(
              (item.currentValue / totalValue) * 100
            )
          : 0,
    }));

    return {
      totalValue,
      totalInvested,
      totalReturn,
      totalReturnPercentage,
      items: itemsWithPortfolioPercentages,
    };
  }
}
