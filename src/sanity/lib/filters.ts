import type {Announcement, Event, EventGroups} from './types';

export const churchTimeZone = 'America/New_York';

export function formatChurchDate(value: string): string {
  return new Intl.DateTimeFormat('en-US', {timeZone: churchTimeZone, year: 'numeric', month: 'long', day: 'numeric'}).format(new Date(value));
}

export function formatChurchTime(value: string): string {
  return new Intl.DateTimeFormat('en-US', {timeZone: churchTimeZone, hour: 'numeric', minute: '2-digit'}).format(new Date(value));
}

export function formatChurchTimeRange(startAt: string, endAt?: string | null): string {
  if (!endAt) return formatChurchTime(startAt);
  const end = formatChurchDate(startAt) === formatChurchDate(endAt)
    ? formatChurchTime(endAt)
    : `${formatChurchDate(endAt)} · ${formatChurchTime(endAt)}`;
  return `${formatChurchTime(startAt)} – ${end}`;
}

export function groupEvents(events: Event[], now = new Date()): EventGroups {
  const annual = events.filter((event) => event.classification === 'annual');
  const upcoming = events
    .filter((event) => event.classification === 'upcoming' && event.startAt && new Date(event.endAt || event.startAt).getTime() >= now.getTime())
    .sort((a, b) => new Date(a.startAt!).getTime() - new Date(b.startAt!).getTime());
  const featured = [...upcoming, ...annual].find((event) =>
    event.featured && event.status !== 'cancelled' &&
    (!event.startAt || new Date(event.endAt || event.startAt).getTime() >= now.getTime()),
  ) || null;
  return {upcoming, annual, featured};
}

export function currentAnnouncement(announcements: Announcement[], now = new Date()): Announcement | null {
  const time = now.getTime();
  return announcements.find((item) => item.active && (!item.startsAt || new Date(item.startsAt).getTime() <= time) && (!item.expiresAt || new Date(item.expiresAt).getTime() > time)) || null;
}
