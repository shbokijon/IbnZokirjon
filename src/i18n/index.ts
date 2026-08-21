import { useCallback, useMemo } from 'react';

import { usePreferences } from '@/store/preferences';

import { en } from './en';
import { ru } from './ru';
import { uz, type Dictionary } from './uz';

export type Locale = 'uz' | 'ru' | 'en';

export const LOCALES: { code: Locale; label: string; native: string }[] = [
  { code: 'uz', label: 'Uzbek', native: "O'zbekcha" },
  { code: 'ru', label: 'Russian', native: 'Русский' },
  { code: 'en', label: 'English', native: 'English' },
];

const dictionaries: Record<Locale, Dictionary> = { uz, ru, en };

/** A piece of seed data that carries its own translations. */
export type LocalizedText = Record<Locale, string>;

/** Replaces `{name}` placeholders in a translated string. */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

export function useI18n() {
  const locale = usePreferences((s) => s.locale);
  const setLocale = usePreferences((s) => s.setLocale);

  const localize = useCallback((text: LocalizedText) => text[locale] ?? text.uz, [locale]);

  return useMemo(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
      format,
      localize,
    }),
    [locale, setLocale, localize],
  );
}

export { uz, ru, en };
export type { Dictionary };
