const FORMAT = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" });
const JOUR_ISO = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Douala",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

/** « 2026-12-31 » → « 31 déc. 2026 ». */
export function formaterDate(iso: string): string {
  return FORMAT.format(new Date(iso));
}

/** Jour courant des utilisateurs, « 2026-12-31 », comme dans le backend. */
export function aujourdhui(): string {
  return JOUR_ISO.format(new Date());
}
