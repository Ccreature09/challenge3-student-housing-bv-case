import { parseISODate, toISODate } from "@/lib/dates";

// How a cleaning schedule turns into dated assignments. Pure, so the "New
// cleaning task" preview (browser) and createCleaningTasks (server) always
// produce the same dates.

export const REPEATS = ["none", "weekly", "biweekly", "monthly"] as const;
export type Repeat = (typeof REPEATS)[number];

/** A repeating schedule creates this many assignments at once. */
export const ASSIGNMENTS_PER_SCHEDULE = 4;

/** The due dates (YYYY-MM-DD) of the assignments a schedule creates. */
export function scheduleDueDates(firstDue: string, repeat: Repeat): string[] {
  const start = parseISODate(firstDue);
  const count = repeat === "none" ? 1 : ASSIGNMENTS_PER_SCHEDULE;
  return Array.from({ length: count }, (_, occurrence) => {
    const date = new Date(start);
    if (repeat === "weekly") date.setDate(start.getDate() + 7 * occurrence);
    if (repeat === "biweekly") date.setDate(start.getDate() + 14 * occurrence);
    if (repeat === "monthly") {
      // Clamp to the month's last day, so 31 Jan is followed by 28/29 Feb.
      date.setDate(1);
      date.setMonth(start.getMonth() + occurrence);
      date.setDate(
        Math.min(
          start.getDate(),
          new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(),
        ),
      );
    }
    return toISODate(date);
  });
}
