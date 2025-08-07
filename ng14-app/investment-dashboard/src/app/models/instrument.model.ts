export interface Instrument {
  id: string;
  name: string;
  symbol: string;
  description: string;
  category: InstrumentCategory;
}

export interface InstrumentWithPrice extends Instrument {
  price: number;
}

export type InstrumentCategory =
  | 'Equity'
  | 'Income Fund'
  | 'Bond Fund'
  | 'ETF'
  | 'Sustainable Fund'
  | 'Growth Fund'
  | 'Index Fund'
  | 'REIT'
  | 'Commodity';
