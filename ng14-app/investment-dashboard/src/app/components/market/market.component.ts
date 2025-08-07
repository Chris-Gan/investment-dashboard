import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { MARKET_CATEGORY_COLORS, MARKET_CONFIG } from '../../constants';
import { InstrumentWithPrice } from '../../models';
import { UrlStateService } from '../../services';
import { CalculationUtils } from '../../utils';
import { InstrumentDetailComponent } from '../instrument-detail/instrument-detail.component';
import {
  TableColumn,
  TableConfig,
} from '../shared/data-table/data-table.component';
import {
  FilterOption,
  SearchFilterConfig,
} from '../shared/search-filter/search-filter.component';

@Component({
  selector: 'app-market',
  templateUrl: './market.component.html',
  styleUrls: ['./market.component.scss'],
})
export class MarketComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() instruments: InstrumentWithPrice[] = [];
  @Input() loading: boolean = false;

  // Templates
  @ViewChild('nameTemplate', { static: true }) nameTemplate!: TemplateRef<any>;
  @ViewChild('categoryTemplate', { static: true })
  categoryTemplate!: TemplateRef<any>;
  @ViewChild('priceTemplate', { static: true })
  priceTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  // Filter and pagination state
  searchTerm: string = '';
  selectedCategory: string = 'all';
  categories: FilterOption[] = [];
  filteredData: InstrumentWithPrice[] = [];
  currentPage = MARKET_CONFIG.PAGINATION.DEFAULT_PAGE;
  pageSize = MARKET_CONFIG.PAGINATION.DEFAULT_PAGE_SIZE;
  totalItems = 0;

  // URL state management
  private destroy$ = new Subject<void>();
  private searchSubject$ = new Subject<string>();
  private isInitialized = false;

  // Config
  searchFilterConfig: SearchFilterConfig = MARKET_CONFIG.SEARCH_FILTER;

  tableConfig: TableConfig = MARKET_CONFIG.TABLE;

  tableColumns: TableColumn[] = [];

  formatCurrency = CalculationUtils.formatCurrency;

  constructor(
    private dialog: MatDialog,
    private urlStateService: UrlStateService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Debounce search input
    this.searchSubject$
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(MARKET_CONFIG.SEARCH_DEBOUNCE_TIME),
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

  onRowClick(instrument: InstrumentWithPrice): void {
    this.onViewDetails(instrument);
  }

  onActionClick(event: { action: string; item: InstrumentWithPrice }): void {
    if (event.action === 'view-details') {
      this.onViewDetails(event.item);
    }
  }

  onViewDetails(instrument: InstrumentWithPrice): void {
    const dialogRef = this.dialog.open(InstrumentDetailComponent, {
      width: '600px',
      maxWidth: '90vw',
      data: { instrument },
    });

    dialogRef.afterClosed().subscribe((result) => {
      // Handle dialog result
    });
  }

  getCategoryChipColor(category: string): string {
    return (
      MARKET_CATEGORY_COLORS[category as keyof typeof MARKET_CATEGORY_COLORS] ||
      'primary'
    );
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
        width: '40%',
        align: 'left',
        template: this.nameTemplate,
      },
      {
        key: 'category',
        label: 'Category',
        width: '20%',
        align: 'right',
        template: this.categoryTemplate,
      },
      {
        key: 'price',
        label: 'Price',
        width: '20%',
        align: 'right',
        template: this.priceTemplate,
      },
      {
        key: 'actions',
        label: 'Actions',
        width: '20%',
        align: 'right',
        template: this.actionsTemplate,
      },
    ];
  }

  private updateCategories(): void {
    const uniqueCategories = [
      ...new Set(this.instruments.map((instrument) => instrument.category)),
    ];

    this.categories = [
      { value: 'all', label: 'All Categories' },
      ...uniqueCategories.sort().map((cat) => ({ value: cat, label: cat })),
    ];
  }

  private updateFilteredData(): void {
    let filtered = [...this.instruments];

    // Filter by search term
    if (this.searchTerm?.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(
        (instrument) =>
          instrument.name.toLowerCase().includes(term) ||
          instrument.symbol.toLowerCase().includes(term) ||
          instrument.description.toLowerCase().includes(term)
      );
    }

    // Filter by category
    if (this.selectedCategory && this.selectedCategory !== 'all') {
      filtered = filtered.filter(
        (instrument) => instrument.category === this.selectedCategory
      );
    }

    // Default sort by name
    filtered.sort((a, b) => a.name.localeCompare(b.name));

    this.filteredData = filtered;
    this.totalItems = filtered.length;
  }

  private loadStateFromUrl(): void {
    const state = this.urlStateService.loadStateFromUrl();

    this.searchTerm = state.search || '';
    this.selectedCategory = state.category || 'all';
    this.currentPage = state.page || 0;
    this.pageSize = state.pageSize || 25;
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
          this.pageSize = state.pageSize || 25;
          this.updateFilteredData();
        }
      });
  }

  private updateFiltersAndUrl(): void {
    this.currentPage = 0; // Reset to first page when filters change
    this.urlStateService.updateFilters(this.searchTerm, this.selectedCategory);
    this.updateFilteredData();
  }
}
