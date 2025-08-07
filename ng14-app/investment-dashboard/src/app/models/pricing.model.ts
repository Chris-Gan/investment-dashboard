export interface Pricing {
  id: string;
  symbol: string;
  price: number;
}

export interface PricingMap {
  [symbol: string]: number;
}