import type { Dictionary } from '@/content/types';

export const locales = ['en', 'pt'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export async function getDictionary(lang: Locale): Promise<Dictionary> {
  return lang === 'pt'
    ? (await import('@/content/pt')).default
    : (await import('@/content/en')).default;
}
