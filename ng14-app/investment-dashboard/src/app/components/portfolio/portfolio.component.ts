import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { PORTFOLIO_CONFIG } from '../../constants';
import { PortfolioItemWithValue, PortfolioSummary } from '../../models';
import { UrlStateService } from '../../services';
import { CalculationUtils } from '../../utils';
import {
  TableColumn,
  TableConfig,
} from '../shared/data-table/data-table.component';
import {
  FilterOption,
  SearchFilterConfig,
} from '../shared/search-filter/search-filter.component';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss'],
})
export class PortfolioComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() portfolio: PortfolioSummary | null = null;
  @Input() loading: boolean = false;

  // Templates
  @ViewChild('nameTemplate', { static: true }) nameTemplate!: TemplateRef<any>;
  @ViewChild('quantityTemplate', { static: true })
  quantityTemplate!: TemplateRef<any>;
  @ViewChild('priceTemplate', { static: true })
  priceTemplate!: TemplateRef<any>;
  @ViewChild('valueTemplate', { static: true })
  valueTemplate!: TemplateRef<any>;
  @ViewChild('returnTemplate', { static: true })
  returnTemplate!: TemplateRef<any>;

  // Filter and pagination state
  searchTerm: string = '';
  selectedCategory: string = 'all';
  categories: FilterOption[] = [];
  currentPage: number = PORTFOLIO_CONFIG.PAGINATION.DEFAULT_PAGE;
  pageSize: number = PORTFOLIO_CONFIG.PAGINATION.DEFAULT_PAGE_SIZE;
  totalItems: number = 0;

  // Filtered data for display in the data table
  filteredData: PortfolioItemWithValue[] = [];

  // State management
  private destroy$ = new Subject<void>();
  private searchSubject$ = new Subject<string>();
  private isInitialized = false;

  // Config
  searchFilterConfig: SearchFilterConfig = PORTFOLIO_CONFIG.SEARCH_FILTER;

  // Table configuration
  tableConfig: TableConfig = PORTFOLIO_CONFIG.TABLE;

  tableColumns: TableColumn[] = [];

  formatCurrency = CalculationUtils.formatCurrency;
  formatPercentage = CalculationUtils.formatPercentage;

  constructor(
    private urlStateService: UrlStateService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Debounce search input
    this.searchSubject$
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(PORTFOLIO_CONFIG.SEARCH_DEBOUNCE_TIME),
        distinctUntilChanged()
      )
      .subscribe((searchTerm) => {
        this.searchTerm = searchTerm;
        this.updateFiltersAndUrl();
      });
  }

  ngOnInit(): void {
    this.setupTableColumns();
    this.updateCategories();
    this.loadStateFromUrl();
    this.subscribeToUrlChanges();
    this.isInitialized = true;
    // Initialize filtered data
    this.updateFilteredData();
  }

  ngAfterViewInit(): void {
    this.updateFilteredData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngOnChanges(): void {
    if (this.isInitialized) {
      this.updateFilteredData();
    }
    this.updateCategories();
  }

  // Search Filter Events
  onSearchChange(searchTerm: string): void {
    this.searchSubject$.next(searchTerm);
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.updateFiltersAndUrl();
  }

  onClearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'all';
    this.currentPage = 0;
    this.urlStateService.clearFilters();
    this.updateFilteredData();
  }

  // Table Events
  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.urlStateService.updatePagination(this.currentPage, this.pageSize);
  }

  // Getters
  get portfolioItems(): PortfolioItemWithValue[] {
    return this.portfolio?.items || [];
  }

  get totalValue(): number {
    return this.portfolio?.totalValue || 0;
  }

  get totalInvested(): number {
    return this.portfolio?.totalInvested || 0;
  }

  get totalReturn(): number {
    return this.portfolio?.totalReturn || 0;
  }

  get totalReturnPercentage(): number {
    return this.portfolio?.totalReturnPercentage || 0;
  }

  get isPositiveReturn(): boolean {
    return this.totalReturn >= 0;
  }

  get hasActiveFilters(): boolean {
    return !!(
      this.searchTerm?.trim() ||
      (this.selectedCategory && this.selectedCategory !== 'all')
    );
  }

  private setupTableColumns(): void {
    this.tableColumns = [
      {
        key: 'name',
        label: 'Security',
        width: '35%',
        align: 'left',
        template: this.nameTemplate,
      },
      {
        key: 'quantity',
        label: 'Shares',
        width: '12%',
        align: 'right',
        template: this.quantityTemplate,
      },
      {
        key: 'avgBuyPrice',
        label: 'Avg Cost',
        width: '15%',
        align: 'right',
        template: this.priceTemplate,
      },
      {
        key: 'currentValue',
        label: 'Market Value',
        width: '18%',
        align: 'right',
        template: this.valueTemplate,
      },
      {
        key: 'totalReturn',
        label: 'Total Return',
        width: '20%',
        align: 'right',
        template: this.returnTemplate,
      },
    ];
  }

  private updateCategories(): void {
    const uniqueCategories = [
      ...new Set(this.portfolioItems.map((item) => item.category)),
    ];

    this.categories = [
      { value: 'all', label: 'All Categories' },
      ...uniqueCategories.sort().map((cat) => ({ value: cat, label: cat })),
    ];
  }

  private loadStateFromUrl(): void {
    const state = this.urlStateService.loadStateFromUrl();

    this.searchTerm = state.search || '';
    this.selectedCategory = state.category || 'all';
    this.currentPage = state.page || 0;
    this.pageSize = state.pageSize || 10;
  }

  private subscribeToUrlChanges(): void {
    this.urlStateService
      .getFilterState()
      .pipe(takeUntil(this.destroy$))
      .subscribe((state) => {
        if (this.isInitialized) {
          this.searchTerm = state.search || '';
          this.selectedCategory = state.category || 'all';
          this.currentPage = state.page || 0;
          this.pageSize = state.pageSize || 10;
          this.updateFilteredData();
        }
      });
  }

  private updateFilteredData(): void {
    let filtered = [...this.portfolioItems];

    // Filter by search term
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.symbol.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term)
      );
    }

    // Filter by category
    if (this.selectedCategory && this.selectedCategory !== 'all') {
      filtered = filtered.filter(
        (item) => item.category === this.selectedCategory
      );
    }

    // Default sort by name
    filtered.sort((a, b) => a.name.localeCompare(b.name));

    this.filteredData = filtered;
    this.totalItems = filtered.length;
  }

  private updateFiltersAndUrl(): void {
    this.currentPage = 0; // Reset to first page when filters change
    this.urlStateService.updateFilters(this.searchTerm, this.selectedCategory);
    this.updateFilteredData();
  }
}
