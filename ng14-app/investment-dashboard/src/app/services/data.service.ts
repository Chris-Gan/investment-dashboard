import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError, forkJoin } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import {
  Instrument,
  PortfolioItem,
  Pricing,
  PricingMap,
  InstrumentWithPrice,
} from '../models';
import { API_ENDPOINTS, ERROR_MESSAGES } from '../constants/app.constants';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private http: HttpClient) {}

  getInstruments(): Observable<Instrument[]> {
    return this.http
      .get<Instrument[]>(API_ENDPOINTS.INSTRUMENTS)
      .pipe(
        retry(2),
        catchError(this.handleError(ERROR_MESSAGES.INSTRUMENTS_LOAD))
      );
  }

  getPortfolio(): Observable<PortfolioItem[]> {
    return this.http
      .get<PortfolioItem[]>(API_ENDPOINTS.PORTFOLIO)
      .pipe(
        retry(2),
        catchError(this.handleError(ERROR_MESSAGES.PORTFOLIO_LOAD))
      );
  }

  getPricing(): Observable<Pricing[]> {
    return this.http
      .get<Pricing[]>(API_ENDPOINTS.PRICING)
      .pipe(
        retry(2),
        catchError(this.handleError(ERROR_MESSAGES.PRICING_LOAD))
      );
  }

  getInstrumentsWithPricing(): Observable<InstrumentWithPrice[]> {
    return forkJoin({
      instruments: this.getInstruments(),
      pricing: this.getPricing(),
    }).pipe(
      map(({ instruments, pricing }) => {
        const pricingMap = this.createPricingMap(pricing);
        return this.mergeInstrumentsWithPricing(instruments, pricingMap);
      }),
      catchError(this.handleError(ERROR_MESSAGES.GENERAL))
    );
  }

  getPortfolioWithPricing(): Observable<{
    portfolio: PortfolioItem[];
    pricingMap: PricingMap;
  }> {
    return forkJoin({
      portfolio: this.getPortfolio(),
      pricing: this.getPricing(),
    }).pipe(
      map(({ portfolio, pricing }) => ({
        portfolio,
        pricingMap: this.createPricingMap(pricing),
      })),
      catchError(this.handleError(ERROR_MESSAGES.GENERAL))
    );
  }

  loadAllData(): Observable<{
    instruments: InstrumentWithPrice[];
    portfolio: PortfolioItem[];
    pricingMap: PricingMap;
  }> {
    return forkJoin({
      instruments: this.getInstruments(),
      portfolio: this.getPortfolio(),
      pricing: this.getPricing(),
    }).pipe(
      map(({ instruments, portfolio, pricing }) => {
        const pricingMap = this.createPricingMap(pricing);
        const instrumentsWithPricing = this.mergeInstrumentsWithPricing(
          instruments,
          pricingMap
        );

        return {
          instruments: instrumentsWithPricing,
          portfolio,
          pricingMap,
        };
      }),
      catchError(this.handleError(ERROR_MESSAGES.GENERAL))
    );
  }

  private createPricingMap(pricing: Pricing[]): PricingMap {
    return pricing.reduce((map, item) => {
      map[item.symbol] = item.price;
      return map;
    }, {} as PricingMap);
  }

  private mergeInstrumentsWithPricing(
    instruments: Instrument[],
    pricingMap: PricingMap
  ): InstrumentWithPrice[] {
    return instruments
      .map((instrument) => ({
        ...instrument,
        price: pricingMap[instrument.symbol] || 0,
      }))
      .filter((instrument) => instrument.price > 0); // Only include instruments with valid pricing
  }

  private handleError(defaultMessage: string) {
    return (error: any): Observable<never> => {
      console.error('DataService error:', error);

      let errorMessage = defaultMessage;

      if (error.status === 0) {
        errorMessage = ERROR_MESSAGES.NETWORK;
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      }

      return throwError(() => new Error(errorMessage));
    };
  }
}
