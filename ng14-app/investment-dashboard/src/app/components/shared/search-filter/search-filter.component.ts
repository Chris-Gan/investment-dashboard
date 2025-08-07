import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

export interface FilterOption {
  value: string;
  label: string;
}

export interface SearchFilterConfig {
  searchPlaceholder?: string;
  showCategoryFilter?: boolean;
  categoryLabel?: string;
  allCategoriesLabel?: string;
}

@Component({
  selector: 'app-search-filter',
  templateUrl: './search-filter.component.html',
  styleUrls: ['./search-filter.component.scss'],
})
export class SearchFilterComponent implements OnInit {
  @Input() searchTerm: string = '';
  @Input() selectedCategory: string = 'all';
  @Input() categories: FilterOption[] = [];
  @Input() config: SearchFilterConfig = {};
  @Input() loading: boolean = false;

  @Output() searchChange = new EventEmitter<string>();
  @Output() categoryChange = new EventEmitter<string>();
  @Output() clearFilters = new EventEmitter<void>();

  defaultConfig: SearchFilterConfig = {
    searchPlaceholder: 'Search',
    showCategoryFilter: true,
    categoryLabel: 'Category',
    allCategoriesLabel: 'All Categories',
  };

  mergedConfig: SearchFilterConfig = {};

  ngOnInit(): void {
    this.mergedConfig = { ...this.defaultConfig, ...this.config };
  }

  onSearchInput(value: string): void {
    this.searchChange.emit(value);
  }

  onCategorySelect(value: string): void {
    this.categoryChange.emit(value);
  }

  onClear(): void {
    this.clearFilters.emit();
  }

  get hasActiveFilters(): boolean {
    return !!(
      this.searchTerm?.trim() ||
      (this.selectedCategory && this.selectedCategory !== 'all')
    );
  }

  get filteredCategoriesCount(): number {
    return this.categories.length - 1; // Exclude 'all' option
  }
}
