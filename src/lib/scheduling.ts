export const TIMEZONE = "Europe/London";
export const SLOT_MINUTES = 30;
export const DAY_START_HOUR = 9;
export const DAY_END_HOUR = 17;

/** Offset of Europe/London from UTC, in minutes, at a given instant. */
function londonOffsetMinutes(utcMs: number): number {
  const dtf = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts = Object.fromEntries(
    dtf.formatToParts(new Date(utcMs)).map((p) => [p.type, p.value]),
  ) as Record<string, string>;
  const asUtc = Date.UTC(
    Number(parts['year']),
    Number(parts['month']) - 1,
    Number(parts['day']),
    Number(parts['hour'] === "24" ? "0" : parts['hour']),
    Number(parts['minute']),
    Number(parts['second']),
  );
  return (asUtc - utcMs) / 60000;
}

/** Convert a London wall-clock time on `isoDate` (YYYY-MM-DD) to a UTC Date. */
export function londonWallClockToUtc(isoDate: string, hour: number, minute: number): Date {
  const [y = 1970, m = 1, d = 1] = isoDate.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d, hour, minute);
  const offset = londonOffsetMinutes(guess);
  return new Date(guess - offset * 60000);
}

export function formatInLondon(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function londonTimeLabel(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function londonDateKey(date: Date): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  ) as Record<string, string>;
  return `${parts['year']}-${parts['month']}-${parts['day']}`;
}

export function isWeekend(isoDate: string): boolean {
  const noon = londonWallClockToUtc(isoDate, 12, 0);
  const weekday = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    weekday: "short",
  }).format(noon);
  return weekday === "Sat" || weekday === "Sun";
}

/** All candidate slot start instants for a London business day. */
export function slotsForDate(isoDate: string): Date[] {
  if (isWeekend(isoDate)) return [];
  const slots: Date[] = [];
  for (let hour = DAY_START_HOUR; hour < DAY_END_HOUR; hour++) {
    for (let minute = 0; minute < 60; minute += SLOT_MINUTES) {
      slots.push(londonWallClockToUtc(isoDate, hour, minute));
    }
  }
  return slots;
}

/** Next `count` weekday dates (London), starting today. */
export function upcomingWeekdays(count: number, from = new Date()): string[] {
  const dates: string[] = [];
  const cursor = new Date(from);
  while (dates.length < count) {
    const key = londonDateKey(cursor);
    if (!isWeekend(key)) dates.push(key);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return dates;
}

export function weekdayLabel(isoDate: string): string {
  const noon = londonWallClockToUtc(isoDate, 12, 0);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(noon);
}
