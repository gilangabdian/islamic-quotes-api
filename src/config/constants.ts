export const APP_NAME = 'Islamic Quotes API';
export const APP_VERSION = '1.0.0';
export const DATASET_VERSION = '1.0.0';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 50;

export const SUPPORTED_LANGS = ['id', 'en'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];
