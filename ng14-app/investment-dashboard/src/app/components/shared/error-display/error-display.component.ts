import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ErrorState } from '../../../models';

@Component({
  selector: 'app-error-display',
  templateUrl: './error-display.component.html',
  styleUrls: ['./error-display.component.scss'],
})
export class ErrorDisplayComponent {
  @Input() errors: ErrorState | null = null;
  @Output() retry = new EventEmitter<void>();

  get errorMessages(): string[] {
    if (!this.errors) return [];

    return Object.values(this.errors).filter(
      (error) => error !== null
    ) as string[];
  }

  onRetry(): void {
    this.retry.emit();
  }
}
