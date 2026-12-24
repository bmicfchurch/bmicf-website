import type {Announcement, Event, EventGroups} from './types';

export const churchTimeZone = 'America/New_York';

export function formatChurchDate(value: string): string {
  return new Intl.DateTimeFormat('en-US', {timeZone: churchTimeZone, year: 'numeric', month: 'long', day: 'numeric'}).format(new Date(value));
}

export function groupEvents(events: Event[], now = new Date()): EventGroups {
  const annual = events.filter((event) => event.classification === 'annual');
  const upcoming = events.filter((event) => event.classification === 'upcoming' && event.startAt && new Date(event.endAt || event.startAt).getTime() >= now.getTime());
  return {upcoming, annual, featured: [...upcoming, ...annual].find((event) => event.featured && event.status !== 'cancelled') || null};
}

export function currentAnnouncement(announcements: Announcement[], now = new Date()): Announcement | null {
  const time = now.getTime();
  return announcements.find((item) => item.active && (!item.startsAt || new Date(item.startsAt).getTime() <= time) && (!item.expiresAt || new Date(item.expiresAt).getTime() > time)) || null;
}
