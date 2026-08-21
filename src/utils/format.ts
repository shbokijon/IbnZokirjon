import type { Locale } from '@/i18n';

/** `120000` -> `120 000` with a non-breaking thin space between groups. */
export function groupDigits(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatMoney(value: number, locale: Locale): string {
  const unit = locale === 'ru' ? 'сум' : locale === 'en' ? 'UZS' : "so'm";
  return `${groupDigits(value)} ${unit}`;
}

/** `4300` -> `4.3k` so stat tiles stay one line. */
export function compactCount(value: number): string {
  if (value < 1000) return String(value);
  const thousands = value / 1000;
  return `${thousands >= 10 ? Math.round(thousands) : thousands.toFixed(1).replace(/\.0$/, '')}k`;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part.charAt(0).toUpperCase()).join('');
}

/** Deterministic index into a palette, so an avatar keeps its colour. */
export function hashIndex(seed: string, buckets: number): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100_000;
  }
  return hash % buckets;
}

/** `901234567` -> `90 123 45 67` (Uzbek mobile grouping). */
export function formatPhoneDigits(digits: string): string {
  const d = digits.replace(/\D/g, '').slice(0, 9);
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)];
  return parts.filter(Boolean).join(' ');
}

export function fullPhone(digits: string): string {
  return `+998 ${formatPhoneDigits(digits)}`;
}
