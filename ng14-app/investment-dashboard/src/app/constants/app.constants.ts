export const API_ENDPOINTS = {
  INSTRUMENTS: 'assets/mock-data/instrument-list.json',
  PORTFOLIO: 'assets/mock-data/portfolio.json',
  PRICING: 'assets/mock-data/pricing.json',
} as const;

export const ERROR_MESSAGES = {
  GENERAL: 'Something went wrong. Please try again.',
  NETWORK: 'Connection failed. Check your internet.',
  PORTFOLIO_LOAD: "Couldn't load your portfolio.",
  INSTRUMENTS_LOAD: "Couldn't load market data.",
  PRICING_LOAD: "Couldn't load current prices.",
  INVALID_QUANTITY: 'Enter a valid quantity.',
  INSUFFICIENT_FUNDS: 'Not enough funds for this purchase.',
} as const;

export const SUCCESS_MESSAGES = {
  INVESTMENT_ADDED: 'Added to your portfolio!',
  DATA_REFRESHED: 'Data updated.',
} as const;

export const CURRENCY_SYMBOL = '$';

export const PERCENTAGE_PRECISION = 2;
export const CURRENCY_PRECISION = 2;

// Currency formatting options
export const CURRENCY_FORMAT_OPTIONS = {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: CURRENCY_PRECISION,
  maximumFractionDigits: CURRENCY_PRECISION,
} as const;

// Alternative formatting options
export const CURRENCY_FORMAT_COMPACT = {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
} as const;

// Number formatting without currency symbol
export const NUMBER_FORMAT_OPTIONS = {
  minimumFractionDigits: CURRENCY_PRECISION,
  maximumFractionDigits: CURRENCY_PRECISION,
} as const;
