import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil, take } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as PortfolioActions from '../../store/actions/portfolio.actions';
import * as MarketActions from '../../store/actions/market.actions';
import * as UIActions from '../../store/actions/app.actions';
import {
  selectPortfolio,
  selectPortfolioLoading,
  selectInstruments,
  selectMarketLoading,
  selectSelectedTab,
  selectGlobalError,
  selectAnyLoading,
  selectHasErrors,
  selectLoadingObject,
  selectErrorObject,
} from '../../store/selectors';
import {
  DataService,
  NotificationService,
  UrlStateService,
} from '../../services';
import { TabType, PortfolioSummary, InstrumentWithPrice } from '../../models';
import { TAB_CONFIG, DEFAULT_TAB, isValidTab } from '../../constants';
import { RootState } from '../../store/reducers';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Observable properties for template - using NgRx selectors
  portfolio$: Observable<PortfolioSummary | null> =
    this.store.select(selectPortfolio);
  instruments$: Observable<InstrumentWithPrice[]> =
    this.store.select(selectInstruments);
  portfolioLoading$: Observable<boolean> = this.store.select(
    selectPortfolioLoading
  );
  marketLoading$: Observable<boolean> = this.store.select(selectMarketLoading);
  selectedTab$: Observable<TabType> = this.store.select(selectSelectedTab);
  globalError$: Observable<string | null> =
    this.store.select(selectGlobalError);
  isLoading$: Observable<boolean> = this.store.select(selectAnyLoading);

  // Create loading state for template compatibility
  loading$ = this.store.select(selectLoadingObject);

  // Error state for template compatibility
  error$ = this.store.select(selectErrorObject);

  // Combined error check for template - using centralized selector
  hasErrors$ = this.store.select(selectHasErrors);

  constructor(
    @Inject(Store) private store: Store<RootState>,
    private notificationService: NotificationService,
    private route: ActivatedRoute,
    private urlStateService: UrlStateService
  ) {}

  ngOnInit(): void {
    this.loadInitialData();
    this.subscribeToErrors();
    this.loadTabFromUrl();
    this.subscribeToUrlChanges();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onTabChange(event: any): void {
    const tabType: TabType =
      event.index === 0 ? TAB_CONFIG.PORTFOLIO : TAB_CONFIG.MARKET;
    this.store.dispatch(UIActions.setSelectedTab({ tab: tabType }));
    this.updateTabInUrl(tabType);
  }

  onRefreshData(): void {
    this.loadInitialData();
  }

  private loadInitialData(): void {
    // Dispatch NgRx actions to load data - effects will handle the actual loading
    this.store.dispatch(MarketActions.loadInstruments());
    this.store.dispatch(PortfolioActions.loadPortfolio());
  }

  private subscribeToErrors(): void {
    // Subscribe to global errors from NgRx store
    this.globalError$.pipe(takeUntil(this.destroy$)).subscribe((error) => {
      if (error) {
        this.notificationService.showError(error);
      }
    });
  }

  private loadTabFromUrl(): void {
    const params = this.route.snapshot.queryParams;
    const tabParam = params['tab'] as TabType;

    if (tabParam && isValidTab(tabParam)) {
      this.store.dispatch(UIActions.setSelectedTab({ tab: tabParam }));
    } else {
      // Default to portfolio tab if no valid tab in URL
      this.store.dispatch(UIActions.setSelectedTab({ tab: DEFAULT_TAB }));
    }
  }

  private subscribeToUrlChanges(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        const tabParam = params['tab'] as TabType;
        if (tabParam && isValidTab(tabParam)) {
          // Only update store if different from current to avoid loops
          this.selectedTab$.pipe(take(1)).subscribe((currentTab) => {
            if (currentTab !== tabParam) {
              this.store.dispatch(UIActions.setSelectedTab({ tab: tabParam }));
            }
          });
        }
      });
  }

  private updateTabInUrl(tab: TabType): void {
    // Clear all filters, search, and pagination when switching tabs
    this.urlStateService.setTabAndClearFilters(tab);
  }
}
