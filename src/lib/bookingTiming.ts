// Owner rule (2026-11-25): bookings for a date within the next 7 days need a phone call to confirm
// availability; bookings 1-2+ weeks out follow the normal "request received, we'll confirm" flow.
export const SOON_DAYS = 7;

export function isWithinWeek(date: string | Date | null | undefined): boolean {
  if (!date) return false;
  const d = typeof date === 'string'
    ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(date) ? date + 'T12:00:00' : date.replace(/(\d+)(st|nd|rd|th)/i, '$1'))
    : date;
  if (isNaN(d.getTime())) return false;
  const days = (d.getTime() - Date.now()) / 86400000;
  return days < SOON_DAYS;
}

export const SOON_NOTE = 'Your preferred date is within the next 7 days. Please call us at (647) 801-9311 so we can confirm availability.';

// Owner rule 2026-12-17: bookings are confirmed for the requested date; we only call if we cannot make it.
export const BOOKED_NOTE = "We have your booking for the date you picked and you'll get a confirmation email. If we can't make that date, we'll call you to arrange the nearest available one. If you don't hear from us, your appointment is confirmed.";
