// Call booking slots, shared by the popup (components/BookCall) and the server
// (app/api/book). Everything is in India time: Mon–Sat, 10 AM–7 PM IST, 30-minute
// calls, the last one starting at 6:30 PM, at least two hours' notice, two weeks ahead.

export const CALL_MINUTES = 30;
const IST_OFFSET_MIN = 330; // UTC+5:30
const FIRST = 10 * 60; // 10:00
const LAST = 18 * 60 + 30; // 18:30
const NOTICE_MIN = 120;
const DAYS_AHEAD = 14;

const pad = (n: number) => String(n).padStart(2, "0");

/** "HH:MM" for minutes after midnight. */
const hhmm = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

/** All slot times of a day, as "HH:MM". */
export const ALL_TIMES: string[] = Array.from({ length: (LAST - FIRST) / CALL_MINUTES + 1 }, (_, i) => hhmm(FIRST + i * CALL_MINUTES));

/** The current date and minute-of-day in IST. */
function istNow(now: Date) {
  const t = new Date(now.getTime() + IST_OFFSET_MIN * 60_000);
  return { date: t.toISOString().slice(0, 10), minute: t.getUTCHours() * 60 + t.getUTCMinutes() };
}

/** Date ("YYYY-MM-DD") plus n days. */
function addDays(date: string, n: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const isSunday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay() === 0;

/** Bookable days with their free times, from today (IST) for two weeks. */
export function bookableDays(now = new Date()): { date: string; times: string[] }[] {
  const { date: today, minute } = istNow(now);
  const out: { date: string; times: string[] }[] = [];
  for (let i = 0; i <= DAYS_AHEAD; i++) {
    const date = addDays(today, i);
    if (isSunday(date)) continue;
    const times = i === 0 ? ALL_TIMES.filter((t) => toMinutes(t) >= minute + NOTICE_MIN) : ALL_TIMES;
    if (times.length) out.push({ date, times });
  }
  return out;
}

const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

/** True when date + time is a slot someone could book right now. */
export function isBookable(date: string, time: string, now = new Date()): boolean {
  return bookableDays(now).some((d) => d.date === date && d.times.includes(time));
}

/** The slot's start as a real instant. */
export const slotStart = (date: string, time: string) => new Date(`${date}T${time}:00+05:30`);

/** "Tue 30 Dec" */
export function dayLabel(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

/** "11:30 AM" */
export function timeLabel(time: string): string {
  const m = toMinutes(time);
  const h = Math.floor(m / 60);
  return `${((h + 11) % 12) + 1}:${pad(m % 60)} ${h < 12 ? "AM" : "PM"}`;
}

/** "Tuesday, 30 December 2026 at 11:30 AM IST" */
export function slotLabel(date: string, time: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  const day = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return `${day} at ${timeLabel(time)} IST`;
}

/** Google Calendar "add event" link for the call. */
export function googleCalendarLink(date: string, time: string, title: string, details: string): string {
  const s = slotStart(date, time);
  const e = new Date(s.getTime() + CALL_MINUTES * 60_000);
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${f(s)}/${f(e)}&details=${encodeURIComponent(details)}`;
}

/** An .ics calendar file for the call. */
export function icsFile(o: { date: string; time: string; title: string; description: string; uid: string }): string {
  const s = slotStart(o.date, o.time);
  const e = new Date(s.getTime() + CALL_MINUTES * 60_000);
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const text = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Diziket//Call booking//EN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${o.uid}@diziket.com`,
    `DTSTAMP:${f(new Date())}`,
    `DTSTART:${f(s)}`,
    `DTEND:${f(e)}`,
    `SUMMARY:${text(o.title)}`,
    `DESCRIPTION:${text(o.description)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Call with Diziket in 15 minutes",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
