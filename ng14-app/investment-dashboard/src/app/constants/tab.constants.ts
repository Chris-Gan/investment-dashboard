// Tab constants
export const TAB_CONFIG = {
  PORTFOLIO: 'portfolio',
  MARKET: 'market',
} as const;

export const TAB_LABELS = {
  [TAB_CONFIG.PORTFOLIO]: 'Portfolio',
  [TAB_CONFIG.MARKET]: 'Market',
} as const;

export const TAB_ROUTES = {
  [TAB_CONFIG.PORTFOLIO]: '/dashboard?tab=portfolio',
  [TAB_CONFIG.MARKET]: '/dashboard?tab=market',
} as const;

// Default tab
export const DEFAULT_TAB = TAB_CONFIG.PORTFOLIO;

export const VALID_TABS = [TAB_CONFIG.PORTFOLIO, TAB_CONFIG.MARKET] as const;

export const isValidTab = (
  tab: string
): tab is (typeof TAB_CONFIG)[keyof typeof TAB_CONFIG] => {
  return VALID_TABS.includes(tab as any);
};
