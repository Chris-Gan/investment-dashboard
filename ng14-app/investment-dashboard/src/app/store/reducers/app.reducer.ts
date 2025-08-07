import { createReducer, on } from '@ngrx/store';
import * as AppActions from '../actions/app.actions';
import { TabType } from 'src/app/models';
import { DEFAULT_TAB } from 'src/app/constants';

// UI State
export interface AppState {
  selectedTab: TabType;
  globalLoading: boolean;
  globalError: string | null;
}

export const initialAppState: AppState = {
  selectedTab: DEFAULT_TAB,
  globalLoading: false,
  globalError: null,
};

export const appReducer = createReducer(
  initialAppState,

  // Tab Navigation
  on(
    AppActions.setSelectedTab,
    (state: AppState, { tab }: { tab: TabType }) => ({
      ...state,
      selectedTab: tab,
    })
  ),

  // Global Loading
  on(
    AppActions.setGlobalLoading,
    (state: AppState, { loading }: { loading: boolean }) => ({
      ...state,
      globalLoading: loading,
    })
  ),

  // Global Error
  on(
    AppActions.setGlobalError,
    (state: AppState, { error }: { error: string | null }) => ({
      ...state,
      globalError: error,
    })
  ),

  // Clear All Errors
  on(AppActions.clearAllErrors, (state: AppState) => ({
    ...state,
    globalError: null,
  }))
);
