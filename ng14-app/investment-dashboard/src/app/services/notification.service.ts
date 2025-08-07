import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly defaultConfig: MatSnackBarConfig = {
    duration: 5000,
    horizontalPosition: 'right',
    verticalPosition: 'top',
  };

  constructor(private snackBar: MatSnackBar) {}

  showSuccess(message: string, action?: string): void {
    this.show(message, action, 'success');
  }

  showError(message: string, action?: string): void {
    this.show(message, action, 'error');
  }

  showWarning(message: string, action?: string): void {
    this.show(message, action, 'warning');
  }

  showInfo(message: string, action?: string): void {
    this.show(message, action, 'info');
  }

  show(
    message: string,
    action?: string,
    type: NotificationType = 'info',
    config?: MatSnackBarConfig
  ): void {
    const mergedConfig = {
      ...this.defaultConfig,
      ...config,
      panelClass: [`snackbar-${type}`],
    };

    this.snackBar.open(message, action, mergedConfig);
  }

  dismiss(): void {
    this.snackBar.dismiss();
  }
}
