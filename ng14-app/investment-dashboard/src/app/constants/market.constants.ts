import { TableConfig } from '../components/shared/data-table/data-table.component';
import { SearchFilterConfig } from '../components/shared/search-filter/search-filter.component';

// Market constants
export const MARKET_CONFIG = {
  // Search and filter configuration
  SEARCH_FILTER: {
    searchPlaceholder: 'Search stocks and funds...',
    showCategoryFilter: true,
    categoryLabel: 'Category',
    allCategoriesLabel: 'All Categories',
  } as SearchFilterConfig,

  // Table configuration
  TABLE: {
    showPagination: true,
    showHeader: true,
    stickyHeader: true,
    pageSizeOptions: [10, 25, 50, 100],
    defaultPageSize: 25,
    emptyMessage: 'No results found',
    loadingMessage: 'Loading...',
  } as TableConfig,

  // Default pagination settings
  PAGINATION: {
    DEFAULT_PAGE: 0 as number,
    DEFAULT_PAGE_SIZE: 25 as number,
  },

  // Debounce timing
  SEARCH_DEBOUNCE_TIME: 300,
} as const;

// Market specific labels and messages
export const MARKET_LABELS = {
  PAGE_TITLE: 'Market',
  PAGE_SUBTITLE: 'Browse and invest in stocks',
  AVAILABLE_SECURITIES: 'Available Stocks',
  FILTERED_RESULTS: 'Filtered Results',
  SECTION_HEADERS: {
    OVERVIEW: 'Market Overview',
    SECURITIES: 'Securities',
    FILTERS: 'Search and Filters',
  },
  FILTER_SUMMARY: 'results',
} as const;

// Category color mapping for market securities
export const MARKET_CATEGORY_COLORS = {
  Equity: 'primary',
  'Bond Fund': 'accent',
  ETF: 'warn',
  'Sustainable Fund': 'primary',
  'Income Fund': 'accent',
  'Growth Fund': 'primary',
  'Index Fund': 'accent',
  REIT: 'warn',
  Commodity: 'primary',
} as const;

// Market action button configurations
export const MARKET_ACTIONS = {
  VIEW_DETAILS: {
    label: 'View Details',
    icon: 'info',
    color: 'primary' as const,
  },
  ADD_TO_PORTFOLIO: {
    label: 'Add to Portfolio',
    icon: 'add_shopping_cart',
    color: 'accent' as const,
  },
} as const;
