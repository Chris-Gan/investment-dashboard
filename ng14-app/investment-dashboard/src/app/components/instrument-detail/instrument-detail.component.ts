import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from '../../constants/app.constants';
import { InstrumentWithPrice } from '../../models';
import { NotificationService } from '../../services';
import * as PortfolioActions from '../../store/actions/portfolio.actions';
import { RootState } from '../../store/reducers';
import { CalculationUtils } from '../../utils';

interface DialogData {
  instrument: InstrumentWithPrice;
}

@Component({
  selector: 'app-instrument-detail',
  templateUrl: './instrument-detail.component.html',
  styleUrls: ['./instrument-detail.component.scss'],
})
export class InstrumentDetailComponent implements OnInit {
  purchaseForm: FormGroup;
  instrument: InstrumentWithPrice;

  constructor(
    private fb: FormBuilder,
    @Inject(Store) private store: Store<RootState>,
    private notificationService: NotificationService,
    public dialogRef: MatDialogRef<InstrumentDetailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.instrument = data.instrument;
    this.purchaseForm = this.createForm();
  }

  ngOnInit(): void {}

  get totalCost(): number {
    const quantity = this.purchaseForm.get('quantity')?.value || 0;
    return CalculationUtils.roundToCurrency(quantity * this.instrument.price);
  }

  get isFormValid(): boolean {
    return this.purchaseForm.valid && this.totalCost > 0;
  }

  formatCurrency = CalculationUtils.formatCurrency;

  getCategoryChipColor(category: string): string {
    const colorMap: { [key: string]: string } = {
      Equity: 'primary',
      'Bond Fund': 'accent',
      ETF: 'warn',
      'Sustainable Fund': 'primary',
      'Income Fund': 'accent',
      'Growth Fund': 'primary',
      'Index Fund': 'accent',
      REIT: 'warn',
      Commodity: 'primary',
    };
    return colorMap[category] || 'primary';
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onPurchase(): void {
    if (!this.isFormValid) {
      this.notificationService.showError(ERROR_MESSAGES.INVALID_QUANTITY);
      return;
    }

    const quantity = this.purchaseForm.get('quantity')?.value;

    try {
      // Dispatch add investment action
      this.store.dispatch(
        PortfolioActions.addInvestment({
          instrument: this.instrument,
          quantity: quantity,
        })
      );

      // Show success message
      this.notificationService.showSuccess(SUCCESS_MESSAGES.INVESTMENT_ADDED);

      // Close dialog with success result
      this.dialogRef.close({
        success: true,
        instrument: this.instrument,
        quantity: quantity,
        totalCost: this.totalCost,
      });
    } catch (error) {
      console.error('Purchase error:', error);
      this.notificationService.showError(ERROR_MESSAGES.GENERAL);
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      quantity: [
        1,
        [
          Validators.required,
          Validators.min(1),
          Validators.pattern(/^\d+$/), // Only positive integers
        ],
      ],
    });
  }
}
