// US-audience defaults. Override with env if you ever localize elsewhere.
export const SITE_LOCALE = process.env.SITE_LOCALE || "en-US";
export const SITE_TIMEZONE = process.env.SITE_TIMEZONE || "America/New_York";

/** Kickoff time in the site timezone, e.g. "1:00 PM EDT". */
export function formatKickoff(iso: string): string {
  return new Date(iso).toLocaleTimeString(SITE_LOCALE, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: SITE_TIMEZONE,
    timeZoneName: "short",
  });
}

/** Full date in the site timezone, e.g. "July 3, 2026". */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString(SITE_LOCALE, {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: SITE_TIMEZONE,
  });
}

/** Weekday + date header, e.g. "Friday, July 3". */
export function formatDayHeading(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString(SITE_LOCALE, {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: SITE_TIMEZONE,
  });
}

/** Today's calendar date (YYYY-MM-DD) in the site timezone, for API queries. */
export function todayInSiteTz(): string {
  // en-CA yields ISO-style YYYY-MM-DD.
  return new Date().toLocaleDateString("en-CA", { timeZone: SITE_TIMEZONE });
}
