import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

export interface TableColumn {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  template?: TemplateRef<any>;
}

export interface TableConfig {
  showPagination?: boolean;
  showHeader?: boolean;
  stickyHeader?: boolean;
  pageSizeOptions?: number[];
  defaultPageSize?: number;
  emptyMessage?: string;
  loadingMessage?: string;
}

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
})
export class DataTableComponent<T = any>
  implements OnInit, AfterViewInit, OnChanges
{
  @Input() data: T[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() config: TableConfig = {};
  @Input() loading: boolean = false;
  @Input() totalItems: number = 0;
  @Input() currentPage: number = 0;
  @Input() pageSize: number = 10;
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() rowClick = new EventEmitter<T>();
  @Output() actionClick = new EventEmitter<{ action: string; item: T }>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  dataSource = new MatTableDataSource<T>([]);
  displayedColumns: string[] = [];

  defaultConfig: TableConfig = {
    showPagination: true,
    showHeader: true,
    stickyHeader: false,
    pageSizeOptions: [5, 10, 25, 50],
    defaultPageSize: 10,
    emptyMessage: 'No data found',
    loadingMessage: 'Loading data...',
  };

  mergedConfig: TableConfig = {};

  ngOnInit(): void {
    this.mergedConfig = { ...this.defaultConfig, ...this.config };
    this.updateDisplayedColumns();
    this.updateDataSource();
  }

  ngAfterViewInit(): void {
    if (this.mergedConfig.showPagination) {
      this.dataSource.paginator = this.paginator;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.updateDataSource();
    }
    if (changes['columns']) {
      this.updateDisplayedColumns();
    }
    if (changes['currentPage'] && this.paginator) {
      this.paginator.pageIndex = this.currentPage;
    }
    if (changes['pageSize'] && this.paginator) {
      this.paginator.pageSize = this.pageSize;
    }
  }

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }

  onRowClick(item: T): void {
    this.rowClick.emit(item);
  }

  onActionClick(action: string, item: T): void {
    this.actionClick.emit({ action, item });
  }

  getColumnValue(item: T, column: TableColumn): any {
    return this.getNestedProperty(item, column.key);
  }

  private updateDisplayedColumns(): void {
    this.displayedColumns = this.columns.map((col) => col.key);
  }

  private updateDataSource(): void {
    this.dataSource.data = this.data;
    this.dataSource._updateChangeSubscription();
  }

  private getNestedProperty(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  }

  getColumnClass(column: TableColumn): string {
    const classes = ['table-column'];
    if (column.align) {
      classes.push(`text-${column.align}`);
    }
    return classes.join(' ');
  }

  getColumnStyle(column: TableColumn): any {
    const style: any = {};
    if (column.width) {
      style.width = column.width;
      style.minWidth = column.width;
    }
    return style;
  }
}
