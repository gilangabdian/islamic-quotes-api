export const APP_NAME = 'Islamic Quotes API';
export const APP_VERSION = '1.0.0';
export const DATASET_VERSION = '1.0.0';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 50;

export const SUPPORTED_LANGS = ['id', 'en'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

export const CACHE_CONTROL = {
  NO_STORE: 'no-store',
  DAILY: 'public, max-age=300, s-maxage=3600',
  COLLECTION: 'public, max-age=600, s-maxage=3600',
  STABLE: 'public, max-age=3600, s-maxage=86400',
} as const;
