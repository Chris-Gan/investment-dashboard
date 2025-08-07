import { createAction, props } from '@ngrx/store';
import { TabType } from '../../models';

// Tab Navigation Actions
export const setSelectedTab = createAction(
  '[App] Set Selected Tab',
  props<{ tab: TabType }>()
);

// Global Loading Actions
export const setGlobalLoading = createAction(
  '[App] Set Global Loading',
  props<{ loading: boolean }>()
);

// Global Error Actions
export const setGlobalError = createAction(
  '[App] Set Global Error',
  props<{ error: string | null }>()
);

export const clearAllErrors = createAction('[App] Clear All Errors');
