const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

const jalaliMonthYearFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Convert ASCII digits (0-9) into Persian digits (۰-۹) for prose, counts, and Jalali dates.
 */
export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

/**
 * Normalize a Date or date string to UTC ISO YYYY-MM-DD (for <time datetime> and JSON-LD).
 */
export function formatIsoDate(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }
  return new Date(trimmed).toISOString().slice(0, 10);
}

/**
 * Parse ISO date or Date safely in UTC so local timezones never shift the Jalali day/month.
 */
function toUtcDate(value: Date | string): Date {
  if (value instanceof Date) {
    return value;
  }
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return new Date(`${trimmed}T00:00:00Z`);
  }
  return new Date(trimmed);
}

/**
 * Format an ISO date or Date as natural Persian Jalali Month + Year in UTC (e.g. "2026-12-22" -> "دی ۱۴۰۵").
 * Uses formatToParts() so month always precedes year (never reversed "۱۴۰۵ دی").
 */
export function formatJalaliMonthYear(isoDate: Date | string): string {
  const date = toUtcDate(isoDate);
  if (Number.isNaN(date.getTime())) {
    return String(isoDate);
  }
  const parts = jalaliMonthYearFormatter.formatToParts(date);
  const month = parts.find((p) => p.type === 'month')?.value?.trim() ?? '';
  const year = parts.find((p) => p.type === 'year')?.value?.trim() ?? '';
  if (month && year) {
    return `${month} ${year}`;
  }
  return jalaliMonthYearFormatter.format(date);
}
