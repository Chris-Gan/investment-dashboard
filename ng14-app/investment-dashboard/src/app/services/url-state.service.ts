import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { DEFAULT_TAB } from '../constants';

export interface FilterState {
  search?: string;
  category?: string;
  page?: number;
  pageSize?: number;
  tab?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UrlStateService {
  private filterState$ = new BehaviorSubject<FilterState>({});

  constructor(private router: Router, private route: ActivatedRoute) {}

  // Get current filter state as observable
  getFilterState(): Observable<FilterState> {
    return this.filterState$.asObservable();
  }

  // Load state from URL
  loadStateFromUrl(): FilterState {
    const params = this.route.snapshot.queryParams;

    const state: FilterState = {
      search: params['search'] || '',
      category: params['category'] || 'all',
      page: parseInt(params['page']) || 0,
      pageSize: parseInt(params['pageSize']) || 10,
      tab: params['tab'] || DEFAULT_TAB,
    };

    this.filterState$.next(state);

    return state;
  }

  // Update URL with new state
  updateUrl(updates: Partial<FilterState>, replaceUrl: boolean = true): void {
    const currentState = this.filterState$.value;
    const newState = { ...currentState, ...updates };

    // Build query params, removing default values
    const queryParams: any = { ...this.route.snapshot.queryParams };

    // Search
    if (newState.search && newState.search.trim()) {
      queryParams.search = newState.search.trim();
    } else {
      delete queryParams.search;
    }

    // Category
    if (newState.category && newState.category !== 'all') {
      queryParams.category = newState.category;
    } else {
      delete queryParams.category;
    }

    // Pagination
    if (newState.page && newState.page > 0) {
      queryParams.page = newState.page;
    } else {
      delete queryParams.page;
    }

    if (newState.pageSize && newState.pageSize !== 10) {
      queryParams.pageSize = newState.pageSize;
    } else {
      delete queryParams.pageSize;
    }

    // Tab - always set the tab if specified
    if (newState.tab) {
      queryParams.tab = newState.tab;
    }

    // Update internal state
    this.filterState$.next(newState);

    // Update URL
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      replaceUrl,
    });
  }

  // Update pagination
  updatePagination(page: number, pageSize?: number): void {
    // Always preserve the current tab when updating pagination
    const currentTab = this.route.snapshot.queryParams['tab'] || DEFAULT_TAB;
    const updates: Partial<FilterState> = { page, tab: currentTab };
    if (pageSize !== undefined) {
      updates.pageSize = pageSize;
    }
    this.updateUrl(updates);
  }

  // Update filters
  updateFilters(search?: string, category?: string): void {
    // Always preserve the current tab when updating filters
    const currentTab = this.route.snapshot.queryParams['tab'] || DEFAULT_TAB;
    this.updateUrl({
      search,
      category,
      page: 0, // Reset to first page when filters change
      tab: currentTab, // Explicitly preserve current tab
    });
  }

  // Clear all filters
  clearFilters(): void {
    const currentTab = this.filterState$.value.tab;
    this.updateUrl({
      search: '',
      category: 'all',
      page: 0,
      pageSize: 10,
      tab: currentTab, // Preserve current tab
    });
  }

  // Check if there are active filters
  private hasActiveFilters(state: FilterState): boolean {
    return !!(
      (state.search && state.search.trim()) ||
      (state.category && state.category !== 'all') ||
      (state.page && state.page > 0) ||
      (state.pageSize && state.pageSize !== 10)
    );
  }

  // Get current state snapshot
  getCurrentState(): FilterState {
    return this.filterState$.value;
  }

  // Set tab
  setTab(tab: string): void {
    this.updateUrl({ tab });
  }

  // Set tab and clear all filters
  setTabAndClearFilters(tab: string): void {
    // Reset all filter state to defaults
    const cleanState: FilterState = {
      search: '',
      category: 'all',
      page: 0,
      pageSize: 10,
      tab: tab,
    };
    this.updateUrl(cleanState);
  }
}
