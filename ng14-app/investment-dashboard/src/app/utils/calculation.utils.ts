import {
  CURRENCY_PRECISION,
  PERCENTAGE_PRECISION,
  CURRENCY_FORMAT_OPTIONS,
  NUMBER_FORMAT_OPTIONS,
} from '../constants/app.constants';

export class CalculationUtils {
  static calculateTotalReturn(currentValue: number, invested: number): number {
    return this.roundToCurrency(currentValue - invested);
  }

  static calculateReturnPercentage(
    currentValue: number,
    invested: number
  ): number {
    if (invested === 0) return 0;
    return this.roundToPercentage(((currentValue - invested) / invested) * 100);
  }

  static calculatePortfolioPercentage(
    itemValue: number,
    totalValue: number
  ): number {
    if (totalValue === 0) return 0;
    return this.roundToPercentage((itemValue / totalValue) * 100);
  }

  static roundToCurrency(value: number): number {
    return (
      Math.round(value * Math.pow(10, CURRENCY_PRECISION)) /
      Math.pow(10, CURRENCY_PRECISION)
    );
  }

  static roundToPercentage(value: number): number {
    return (
      Math.round(value * Math.pow(10, PERCENTAGE_PRECISION)) /
      Math.pow(10, PERCENTAGE_PRECISION)
    );
  }

  static formatCurrency(value: number, useSymbol: boolean = true): string {
    if (useSymbol) {
      return new Intl.NumberFormat('en-US', CURRENCY_FORMAT_OPTIONS).format(
        value
      );
    } else {
      return value.toLocaleString('en-US', NUMBER_FORMAT_OPTIONS);
    }
  }

  static formatPercentage(value: number): string {
    return `${value.toFixed(PERCENTAGE_PRECISION)}%`;
  }

  static formatCurrencyValue(value: number): string {
    return this.formatCurrency(value, false);
  }

  static formatCurrencyWithSign(value: number): string {
    const formatted = this.formatCurrency(Math.abs(value), true);
    if (value < 0) {
      return `-${formatted}`;
    } else if (value > 0) {
      return `+${formatted}`;
    }
    return formatted;
  }

  static formatReturn(
    value: number,
    showSign: boolean = true
  ): {
    formatted: string;
    isPositive: boolean;
    isNegative: boolean;
    isZero: boolean;
  } {
    const isPositive = value > 0;
    const isNegative = value < 0;
    const isZero = value === 0;

    let formatted: string;
    if (showSign && !isZero) {
      formatted = this.formatCurrencyWithSign(value);
    } else {
      formatted = this.formatCurrency(value, true);
    }

    return {
      formatted,
      isPositive,
      isNegative,
      isZero,
    };
  }
}
