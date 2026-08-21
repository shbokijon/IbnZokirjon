import type { Locale } from '@/i18n';

/**
 * Dates move through the app as `YYYY-MM-DD` strings so they can be compared
 * and stored without timezone drift; only formatting touches `Date`.
 */
export type ISODate = string;

const MONTHS: Record<Locale, string[]> = {
  uz: [
    'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
    'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr',
  ],
  ru: [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ],
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
};

const MONTHS_SHORT: Record<Locale, string[]> = {
  uz: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'],
  ru: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

/** Index 0 is Sunday, matching `Date.prototype.getDay()`. */
const WEEKDAYS: Record<Locale, string[]> = {
  uz: ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'],
  ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

const WEEKDAYS_SHORT: Record<Locale, string[]> = {
  uz: ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'],
  ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

function pad(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export function toISODate(date: Date): ISODate {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Parses `YYYY-MM-DD` into a local-midnight Date (no UTC shift). */
export function fromISODate(iso: ISODate): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

export function todayISO(): ISODate {
  return toISODate(new Date());
}

export function addDays(iso: ISODate, days: number): ISODate {
  const date = fromISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

/** Whole days from today; negative for past dates. */
export function daysFromToday(iso: ISODate): number {
  const start = fromISODate(todayISO()).getTime();
  const target = fromISODate(iso).getTime();
  return Math.round((target - start) / 86_400_000);
}

export function isPast(iso: ISODate, time?: string): boolean {
  const date = fromISODate(iso);
  if (time) {
    const [hours, minutes] = time.split(':').map(Number);
    date.setHours(hours ?? 0, minutes ?? 0, 0, 0);
  } else {
    date.setHours(23, 59, 59, 999);
  }
  return date.getTime() < Date.now();
}

export function monthName(iso: ISODate, locale: Locale): string {
  return MONTHS[locale][fromISODate(iso).getMonth()];
}

export function weekdayShort(iso: ISODate, locale: Locale): string {
  return WEEKDAYS_SHORT[locale][fromISODate(iso).getDay()];
}

export function weekdayLong(iso: ISODate, locale: Locale): string {
  return WEEKDAYS[locale][fromISODate(iso).getDay()];
}

export function dayOfMonth(iso: ISODate): number {
  return fromISODate(iso).getDate();
}

/** `12 avgust` / `12 августа` / `12 August` */
export function formatDate(iso: ISODate, locale: Locale): string {
  const date = fromISODate(iso);
  return `${date.getDate()} ${MONTHS[locale][date.getMonth()]}`;
}

/** `12 avg` / `12 авг` / `12 Aug` */
export function formatDateShort(iso: ISODate, locale: Locale): string {
  const date = fromISODate(iso);
  return `${date.getDate()} ${MONTHS_SHORT[locale][date.getMonth()]}`;
}

/** `12 avgust, seshanba` */
export function formatDateLong(iso: ISODate, locale: Locale): string {
  const weekday = weekdayLong(iso, locale).toLowerCase();
  return locale === 'en'
    ? `${weekdayLong(iso, locale)}, ${formatDate(iso, locale)}`
    : `${formatDate(iso, locale)}, ${weekday}`;
}

/** Minutes until the given date+time; negative once it has passed. */
export function minutesUntil(iso: ISODate, time: string): number {
  const date = fromISODate(iso);
  const [hours, minutes] = time.split(':').map(Number);
  date.setHours(hours ?? 0, minutes ?? 0, 0, 0);
  return Math.round((date.getTime() - Date.now()) / 60_000);
}

/** Hour part of an `HH:mm` string. */
export function hourOf(time: string): number {
  return Number(time.split(':')[0]);
}
