import { ActionReducerMap } from '@ngrx/store';
import { portfolioReducer, PortfolioState } from './portfolio.reducer';
import { marketReducer, MarketState } from './market.reducer';
import { appReducer, AppState } from './app.reducer';

export interface RootState {
  portfolio: PortfolioState;
  market: MarketState;
  app: AppState;
}

export const reducers: ActionReducerMap<RootState> = {
  portfolio: portfolioReducer,
  market: marketReducer,
  app: appReducer,
};

export * from './portfolio.reducer';
export * from './market.reducer';
export * from './app.reducer';
