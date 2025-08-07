import { TableConfig } from '../components/shared/data-table/data-table.component';
import { SearchFilterConfig } from '../components/shared/search-filter/search-filter.component';

// Portfolio constants
export const PORTFOLIO_CONFIG = {
  // Search and filter configuration
  SEARCH_FILTER: {
    searchPlaceholder: 'Search your holdings...',
    showCategoryFilter: true,
    categoryLabel: 'Category',
    allCategoriesLabel: 'All Categories',
  } as SearchFilterConfig,

  // Table configuration
  TABLE: {
    showPagination: true,
    showHeader: true,
    stickyHeader: true,
    pageSizeOptions: [5, 10, 25, 50],
    defaultPageSize: 10,
    emptyMessage: 'No holdings found',
    loadingMessage: 'Loading...',
  } as TableConfig,

  // Default pagination settings
  PAGINATION: {
    DEFAULT_PAGE: 0 as number,
    DEFAULT_PAGE_SIZE: 10 as number,
  },

  // Debounce timing
  SEARCH_DEBOUNCE_TIME: 300,
} as const;

// Portfolio specific labels and messages
export const PORTFOLIO_LABELS = {
  PAGE_TITLE: 'Portfolio',
  PAGE_SUBTITLE: 'Your investment holdings and performance',
  TOTAL_VALUE: 'Total Value',
  TOTAL_RETURN: 'Total Return',
  HOLDINGS_COUNT: 'Holdings',
  FILTERED_RESULTS: 'Filtered Results',
  SECTION_HEADERS: {
    OVERVIEW: 'Portfolio Overview',
    HOLDINGS: 'Holdings',
    PERFORMANCE: 'Performance',
  },
} as const;

// Portfolio performance thresholds
export const PORTFOLIO_PERFORMANCE = {
  POSITIVE_THRESHOLD: 0,
  HIGH_RETURN_THRESHOLD: 0.1, // 10%
  LOSS_THRESHOLD: -0.05, // -5%
} as const;
